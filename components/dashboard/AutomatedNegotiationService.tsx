import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Phone,
  MessageSquare,
  Mail,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingDown,
  ArrowRight,
  Calendar,
  Target,
  Zap,
  AlertCircle,
  Copy,
  Play
} from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';
import { checkNegotiationAchievements } from '@/components/achievements/achievementChecker';
import { motion } from 'framer-motion';

interface AutomatedNegotiationServiceProps {
  bill: any;
  comparison: any;
  onComplete?: () => void;
}

export default function AutomatedNegotiationService({ bill, comparison, onComplete }: AutomatedNegotiationServiceProps) {
  const [step, setStep] = useState(1);
  const [negotiationRequest, setNegotiationRequest] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    request_type: 'rate_reduction',
    contact_method: 'phone',
    provider_contact: '',
    target_amount: comparison?.area_median || 0,
    automation_enabled: true
  });
  const [outcomeData, setOutcomeData] = useState({
    success: false,
    new_rate: '',
    savings: '',
    notes: '',
    offer_details: ''
  });

  const steps = [
    { number: 1, title: 'Review', description: 'Review negotiation details' },
    { number: 2, title: 'Prepare', description: 'Get your negotiation script' },
    { number: 3, title: 'Execute', description: 'Contact your provider' },
    { number: 4, title: 'Record', description: 'Record the outcome' }
  ];

  const contactMethods = [
    { value: 'phone', label: 'Phone Call', icon: Phone, tip: 'Most effective - 70% success rate' },
    { value: 'chat', label: 'Live Chat', icon: MessageSquare, tip: 'Good for documentation' },
    { value: 'email', label: 'Email', icon: Mail, tip: 'Slowest but creates paper trail' }
  ];

  const requestTypes = [
    { value: 'rate_reduction', label: 'Rate Reduction', description: 'Ask for a lower monthly rate' },
    { value: 'plan_change', label: 'Plan Optimization', description: 'Switch to a better plan' },
    { value: 'competitor_match', label: 'Competitor Match', description: 'Match competitor pricing' },
    { value: 'retention_offer', label: 'Retention Offer', description: 'Request loyalty discount' }
  ];

  const potentialSavings = comparison?.potential_savings || 0;
  const targetSavings = bill.amount - formData.target_amount;

  const generateNegotiationScript = () => {
    const scripts: Record<string, string> = {
      rate_reduction: `Hello, I'm calling about my ${bill.category} service account. I've been a loyal customer and I'm currently paying $${bill.amount}/month. I've done some research and found that the typical rate in my area is around $${formData.target_amount}. I'd like to discuss lowering my monthly rate to match the market average. Can you help me with this?`,
      plan_change: `Hi, I'm reviewing my ${bill.category} service plan. I'm currently on a plan that costs $${bill.amount}/month, but I believe there might be a more suitable plan for my needs. Based on my research, similar services in my area cost around $${formData.target_amount}. Can you review my account and recommend a better plan?`,
      competitor_match: `Hello, I'm calling about my account. I've received offers from your competitors for the same service at $${formData.target_amount}/month, which is $${targetSavings.toFixed(2)} less than what I'm currently paying. I'd prefer to stay with you, but I need you to match this rate. Can you do that?`,
      retention_offer: `Hi, I'm considering canceling my service because the cost has become too high at $${bill.amount}/month. I've been a customer for a while and I've seen that typical rates in my area are around $${formData.target_amount}. Before I cancel, I wanted to see if there are any retention offers or loyalty discounts available?`
    };
    return scripts[formData.request_type];
  };

  const handleStartNegotiation = async () => {
    setLoading(true);
    try {
      const request = await base44.entities.NegotiationRequest.create({
        bill_id: bill.id,
        comparison_id: comparison.id,
        request_type: formData.request_type,
        contact_method: formData.contact_method,
        provider_contact: formData.provider_contact,
        target_amount: formData.target_amount,
        current_amount: bill.amount,
        negotiation_script: generateNegotiationScript(),
        automation_enabled: formData.automation_enabled,
        status: 'in_progress',
        attempts: 1,
        last_attempt_date: new Date().toISOString().split('T')[0]
      });
      setNegotiationRequest(request);
      setStep(2);
      toast.success('Negotiation initiated!');
    } catch (error) {
      toast.error('Failed to start negotiation');
    } finally {
      setLoading(false);
    }
  };

  const handleRecordOutcome = async () => {
    setLoading(true);
    try {
      const success = outcomeData.success;
      const newRate = parseFloat(outcomeData.new_rate) || bill.amount;
      const savings = bill.amount - newRate;

      await base44.entities.NegotiationRequest.update(negotiationRequest.id, {
        status: success ? 'completed' : 'failed',
        outcome: {
          success,
          new_rate: newRate,
          savings: savings,
          notes: outcomeData.notes,
          offer_details: outcomeData.offer_details
        }
      });

      if (success && newRate < bill.amount) {
        await base44.entities.Bill.update(bill.id, {
          amount: newRate,
          notes: `Negotiated from $${bill.amount} to $${newRate} on ${new Date().toLocaleDateString()}. Original notes: ${bill.notes || ''}`
        });
      }

      toast.success(success ? 'Success! Bill updated with new rate' : 'Outcome recorded');
      const allNegotiations = await base44.entities.NegotiationRequest.list();
      await checkNegotiationAchievements(allNegotiations.length, success);
      onComplete?.();
    } catch (error) {
      toast.error('Failed to record outcome');
    } finally {
      setLoading(false);
    }
  };

  const copyScript = () => {
    navigator.clipboard.writeText(generateNegotiationScript());
    toast.success('Script copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          {steps.map((s) => (
            <div key={s.number} className="flex items-center">
              <div className={`flex items-center gap-2 ${step >= s.number ? 'text-teal-600' : 'text-slate-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                  step >= s.number ? 'border-teal-600 bg-teal-50' : 'border-slate-300'
                }`}>
                  {step > s.number ? <CheckCircle2 className="w-5 h-5" /> : s.number}
                </div>
                <div className="hidden sm:block">
                  <div className="font-medium text-sm">{s.title}</div>
                  <div className="text-xs text-slate-500">{s.description}</div>
                </div>
              </div>
              {s.number < steps.length && (
                <ArrowRight className="w-4 h-4 mx-2 text-slate-300" />
              )}
            </div>
          ))}
        </div>
        <Progress value={(step / steps.length) * 100} className="h-2" />
      </div>

      {/* Step 1: Review */}
      {step === 1 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-teal-600" />
                Negotiation Setup
              </CardTitle>
              <CardDescription>Configure your automated negotiation request</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Current vs Target */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
                <div>
                  <div className="text-sm text-slate-500">Current Rate</div>
                  <div className="text-2xl font-bold text-slate-900">${bill.amount}/mo</div>
                </div>
                <div>
                  <div className="text-sm text-slate-500">Target Rate</div>
                  <div className="text-2xl font-bold text-teal-600">${formData.target_amount}/mo</div>
                </div>
                <div className="col-span-2 pt-2 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Potential Monthly Savings</span>
                    <span className="text-lg font-semibold text-green-600">
                      ${(bill.amount - formData.target_amount).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-slate-500">Annual Savings</span>
                    <span className="text-sm font-medium text-green-600">
                      ${((bill.amount - formData.target_amount) * 12).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Request Type */}
              <div className="space-y-2">
                <Label>Negotiation Strategy</Label>
                <Select value={formData.request_type} onValueChange={(value) => setFormData({ ...formData, request_type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {requestTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div>
                          <div className="font-medium">{type.label}</div>
                          <div className="text-xs text-slate-500">{type.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Contact Method */}
              <div className="space-y-2">
                <Label>Contact Method</Label>
                <div className="grid grid-cols-3 gap-3">
                  {contactMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.value}
                        onClick={() => setFormData({ ...formData, contact_method: method.value })}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          formData.contact_method === method.value
                            ? 'border-teal-600 bg-teal-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <Icon className={`w-5 h-5 mx-auto mb-1 ${
                          formData.contact_method === method.value ? 'text-teal-600' : 'text-slate-600'
                        }`} />
                        <div className="text-xs font-medium">{method.label}</div>
                        <div className="text-xs text-slate-500 mt-1">{method.tip}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Target Amount */}
              <div className="space-y-2">
                <Label>Target Monthly Amount</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                  <Input
                    type="number"
                    step="0.01"
                    value={formData.target_amount}
                    onChange={(e) => setFormData({ ...formData, target_amount: parseFloat(e.target.value) })}
                    className="pl-7"
                  />
                </div>
                <p className="text-xs text-slate-500">
                  Area median: ${comparison?.area_median} • Area minimum: ${comparison?.area_min}
                </p>
              </div>

              {/* Provider Contact */}
              <div className="space-y-2">
                <Label>Provider Contact Info (Optional)</Label>
                <Input
                  placeholder="Customer service number or email"
                  value={formData.provider_contact}
                  onChange={(e) => setFormData({ ...formData, provider_contact: e.target.value })}
                />
              </div>

              <Button onClick={handleStartNegotiation} disabled={loading} className="w-full bg-teal-600 hover:bg-teal-700">
                <Play className="w-4 h-4 mr-2" />
                Start Negotiation
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Step 2: Prepare */}
      {step === 2 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-teal-600" />
                Your Negotiation Script
              </CardTitle>
              <CardDescription>Use this proven script when contacting {bill.vendor}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-teal-600">
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                  {generateNegotiationScript()}
                </p>
              </div>

              <Button onClick={copyScript} variant="outline" className="w-full">
                <Copy className="w-4 h-4 mr-2" />
                Copy Script to Clipboard
              </Button>

              <div className="space-y-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="space-y-2">
                    <h4 className="font-medium text-blue-900">Pro Tips for Success</h4>
                    <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                      <li>Be polite but firm - you&apos;re a valued customer</li>
                      <li>Ask to speak with retention department if possible</li>
                      <li>Mention you&apos;ve received competitive offers</li>
                      <li>Be prepared to escalate to a supervisor if needed</li>
                      <li>Don&apos;t accept the first &quot;no&quot; - ask what they CAN do</li>
                      <li>Get any offers in writing before accepting</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={() => setStep(1)} variant="outline" className="flex-1">
                  Back
                </Button>
                <Button onClick={() => setStep(3)} className="flex-1 bg-teal-600 hover:bg-teal-700">
                  Ready to Call
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Step 3: Execute */}
      {step === 3 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-teal-600" />
                Contact Your Provider
              </CardTitle>
              <CardDescription>Make the call and negotiate your rate</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-6 bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg text-center space-y-4">
                <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Call {bill.vendor} Now</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {formData.provider_contact || 'Check your bill for customer service number'}
                  </p>
                </div>
                {formData.provider_contact && (
                  <a href={`tel:${formData.provider_contact}`} className="text-2xl font-bold text-teal-600">
                    {formData.provider_contact}
                  </a>
                )}
              </div>

              <div className="space-y-2 p-4 bg-slate-50 rounded-lg">
                <h4 className="font-medium text-slate-900">During the Call:</h4>
                <ul className="text-sm text-slate-600 space-y-1 list-disc list-inside">
                  <li>Reference your script (copied to clipboard earlier)</li>
                  <li>Take notes on any offers or information provided</li>
                  <li>Ask for confirmation numbers for any changes</li>
                  <li>Request email confirmation of new rates</li>
                </ul>
              </div>

              <div className="flex gap-3">
                <Button onClick={() => setStep(2)} variant="outline" className="flex-1">
                  Back to Script
                </Button>
                <Button onClick={() => setStep(4)} className="flex-1 bg-teal-600 hover:bg-teal-700">
                  Call Complete
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Step 4: Record Outcome */}
      {step === 4 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                Record Negotiation Outcome
              </CardTitle>
              <CardDescription>Let us know how it went</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Negotiation Result</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setOutcomeData({ ...outcomeData, success: true })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      outcomeData.success
                        ? 'border-green-600 bg-green-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <CheckCircle2 className={`w-6 h-6 mx-auto mb-2 ${
                      outcomeData.success ? 'text-green-600' : 'text-slate-400'
                    }`} />
                    <div className="font-medium">Success!</div>
                    <div className="text-xs text-slate-500">Got a better rate</div>
                  </button>
                  <button
                    onClick={() => setOutcomeData({ ...outcomeData, success: false })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      outcomeData.success === false
                        ? 'border-red-600 bg-red-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <XCircle className={`w-6 h-6 mx-auto mb-2 ${
                      outcomeData.success === false ? 'text-red-600' : 'text-slate-400'
                    }`} />
                    <div className="font-medium">No Deal</div>
                    <div className="text-xs text-slate-500">Need to try again</div>
                  </button>
                </div>
              </div>

              {outcomeData.success && (
                <>
                  <div className="space-y-2">
                    <Label>New Monthly Rate</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                      <Input
                        type="number"
                        step="0.01"
                        value={outcomeData.new_rate}
                        onChange={(e) => setOutcomeData({ ...outcomeData, new_rate: e.target.value })}
                        className="pl-7"
                        placeholder="0.00"
                      />
                    </div>
                    {outcomeData.new_rate && (
                      <p className="text-sm text-green-600">
                        Monthly savings: ${(bill.amount - parseFloat(outcomeData.new_rate)).toFixed(2)}
                        ({(((bill.amount - parseFloat(outcomeData.new_rate)) / bill.amount) * 100).toFixed(1)}% reduction)
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Offer Details</Label>
                    <Input
                      placeholder="e.g., 12-month promotional rate, retention discount"
                      value={outcomeData.offer_details}
                      onChange={(e) => setOutcomeData({ ...outcomeData, offer_details: e.target.value })}
                    />
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label>Notes from Call</Label>
                <Textarea
                  placeholder="Record any important details, confirmation numbers, or next steps..."
                  value={outcomeData.notes}
                  onChange={(e) => setOutcomeData({ ...outcomeData, notes: e.target.value })}
                  rows={4}
                />
              </div>

              <div className="flex gap-3">
                <Button onClick={() => setStep(3)} variant="outline" className="flex-1">
                  Back
                </Button>
                <Button
                  onClick={handleRecordOutcome}
                  disabled={loading || (outcomeData.success && !outcomeData.new_rate)}
                  className="flex-1 bg-teal-600 hover:bg-teal-700"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Save Outcome
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
