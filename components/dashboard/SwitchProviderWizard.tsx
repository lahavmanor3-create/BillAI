import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Calendar as CalendarIcon,
  DollarSign,
  FileText,
  AlertCircle,
  Sparkles,
  ExternalLink,
  Loader2,
  Download,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';
import { checkSwitchAchievement } from '@/components/achievements/achievementChecker';

interface Bill {
  id: string;
  vendor: string;
  amount: number;
  category: string;
}

interface ProviderAlternative {
  provider: string;
  price: number;
  features: string;
}

interface Comparison {
  user_amount: number;
  cheaper_alternatives?: ProviderAlternative[];
  vendor?: string;
}

interface SwitchProviderWizardProps {
  bill: Bill;
  comparison: Comparison;
  onComplete: () => void;
  onCancel: () => void;
}

export default function SwitchProviderWizard({ bill, comparison, onComplete, onCancel }: SwitchProviderWizardProps) {
  const [step, setStep] = useState(1);
  const [selectedProvider, setSelectedProvider] = useState<ProviderAlternative | null>(null);
  const [switchDate, setSwitchDate] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [featureComparison, setFeatureComparison] = useState<{ pros: string[], cons: string[] } | null>(null);
  const [isLoadingComparison, setIsLoadingComparison] = useState(false);

  const cheaperProviders = comparison.cheaper_alternatives?.filter(
    alt => alt.price < comparison.user_amount
  ) || [];

  const totalSteps = 3;

  // Provider websites mapping
  const providerWebsites: Record<string, string> = {
    'Xfinity': 'https://www.xfinity.com',
    'AT&T': 'https://www.att.com',
    'Verizon': 'https://www.verizon.com',
    'Spectrum': 'https://www.spectrum.com',
    'T-Mobile': 'https://www.t-mobile.com',
    'Cox': 'https://www.cox.com',
    'Optimum': 'https://www.optimum.com',
    'Frontier': 'https://frontier.com',
    'CenturyLink': 'https://www.centurylink.com',
    'Google Fiber': 'https://fiber.google.com'
  };

  const getProviderWebsite = (providerName: string) => {
    return providerWebsites[providerName] || `https://www.google.com/search?q=${encodeURIComponent(providerName + ' official website')}`;
  };

  const handleSelectProvider = async (provider: ProviderAlternative) => {
    setSelectedProvider(provider);
    setIsLoadingComparison(true);
    setStep(2);

    // Generate AI feature comparison
    try {
      const prompt = `Compare these two ${bill.category} providers:

Current Provider: ${bill.vendor}
- Price: $${bill.amount}/month
- Features: ${comparison.vendor} standard ${bill.category} service

New Provider: ${provider.provider}
- Price: $${provider.price}/month
- Features: ${provider.features}

Generate a JSON with pros and cons of switching:
{
  "pros": ["List of 3-4 advantages of switching"],
  "cons": ["List of 2-3 potential drawbacks or considerations"]
}

Be specific and realistic. Consider price, features, reliability, customer service reputation.`;

      const response = await base44.integrations.Core.InvokeLLM({
        prompt,
        response_json_schema: {
          type: "object",
          properties: {
            pros: { type: "array", items: { type: "string" } },
            cons: { type: "array", items: { type: "string" } }
          }
        }
      });

      setFeatureComparison(response);
    } catch (error) {
      setFeatureComparison({
        pros: [
          `Save $${(comparison.user_amount - provider.price).toFixed(0)}/month`,
          'Similar service quality',
          'Available in your area'
        ],
        cons: [
          'May require equipment change',
          'Possible service interruption during switch'
        ]
      });
    } finally {
      setIsLoadingComparison(false);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await base44.entities.SwitchRequest.create({
        bill_id: bill.id,
        current_provider: bill.vendor,
        new_provider: selectedProvider!.provider,
        new_price: selectedProvider!.price,
        status: 'planning',
        switch_date: switchDate,
        monthly_savings: comparison.user_amount - selectedProvider!.price,
        notes: notes
      });

      toast.success('Provider switch completed! 🎉');
      await checkSwitchAchievement();
      onComplete();
    } catch (error) {
      console.error('Error creating switch request:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="border-2 border-teal-200">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <div>
            <CardTitle>Switch Provider</CardTitle>
            <CardDescription>
              Save ${(comparison.user_amount - (selectedProvider?.price || cheaperProviders[0]?.price || 0)).toFixed(0)}/month
              by switching from {bill.vendor}
            </CardDescription>
          </div>
          <Badge variant="outline" className="bg-slate-50">
            Step {step} of {totalSteps}
          </Badge>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-teal-500 transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </CardHeader>

      <CardContent>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <h3 className="font-semibold text-lg mb-2">Choose Your New Provider</h3>
                <p className="text-sm text-slate-600 mb-4">
                  Select from available providers in your area that cost less than your current bill
                </p>
              </div>

              {cheaperProviders.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-lg">
                  <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                  <p className="text-slate-600">
                    No cheaper alternatives found in your area at this time.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cheaperProviders.map((provider, index) => {
                    const monthlySavings = comparison.user_amount - provider.price;
                    const annualSavings = monthlySavings * 12;

                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 bg-white border-2 border-slate-200 rounded-lg hover:border-teal-400 hover:shadow-md transition-all group relative"
                      >
                        <div className="flex items-start justify-between">
                          <div
                            className="flex-1 cursor-pointer"
                            onClick={() => handleSelectProvider(provider)}
                          >
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-semibold text-slate-900">
                                {provider.provider}
                              </h4>
                              <Badge className="bg-green-100 text-green-700 border-green-200">
                                Save ${monthlySavings.toFixed(0)}/mo
                              </Badge>
                            </div>
                            <p className="text-sm text-slate-600 mb-3">{provider.features}</p>
                            <div className="flex items-center gap-4 text-xs text-slate-500">
                              <span className="flex items-center gap-1">
                                <DollarSign className="w-3 h-3" />
                                ${annualSavings.toFixed(0)}/year savings
                              </span>
                              <span className="flex items-center gap-1">
                                <Check className="w-3 h-3 text-green-600" />
                                Available in your area
                              </span>
                            </div>
                          </div>
                          <div className="text-right ml-4 flex flex-col items-end gap-2">
                            <div>
                              <div className="text-3xl font-bold text-teal-600">
                                ${provider.price}
                              </div>
                              <div className="text-xs text-slate-500">per month</div>
                            </div>
                            <div className="flex items-center gap-2">
                              <a
                                href={getProviderWebsite(provider.provider)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-all"
                                title={`Visit ${provider.provider} website`}
                              >
                                <Globe className="w-5 h-5" />
                              </a>
                              <div
                                className="cursor-pointer"
                                onClick={() => handleSelectProvider(provider)}
                              >
                                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-teal-600 transition-colors" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              <Button
                variant="outline"
                onClick={onCancel}
                className="w-full"
              >
                Cancel
              </Button>
            </motion.div>
          )}

          {step === 2 && selectedProvider && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-semibold text-lg mb-2">Plan Your Switch</h3>
                <p className="text-sm text-slate-600">
                  Set a target date and add any notes about the switch
                </p>
              </div>

              {/* Feature Comparison */}
              {isLoadingComparison ? (
                <div className="p-8 bg-slate-50 rounded-lg flex items-center justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-slate-400 mr-3" />
                  <span className="text-slate-600">Comparing features...</span>
                </div>
              ) : featureComparison && (
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Check className="w-5 h-5 text-green-600" />
                      <h4 className="font-semibold text-green-900">Pros of Switching</h4>
                    </div>
                    <ul className="space-y-2">
                      {featureComparison.pros.map((pro, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-green-800">
                          <Check className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="w-5 h-5 text-orange-600" />
                      <h4 className="font-semibold text-orange-900">Considerations</h4>
                    </div>
                    <ul className="space-y-2">
                      {featureComparison.cons.map((con, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-orange-800">
                          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Selected Provider Summary */}
              <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-teal-700">Switching to:</span>
                  <Badge className="bg-teal-600 text-white">Selected</Badge>
                </div>
                <h4 className="font-semibold text-lg text-slate-900 mb-1">
                  {selectedProvider.provider}
                </h4>
                <p className="text-sm text-slate-600 mb-3">{selectedProvider.features}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-500">New Price</div>
                    <div className="text-xl font-bold text-teal-700">
                      ${selectedProvider.price}/mo
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">You'll Save</div>
                    <div className="text-xl font-bold text-green-600">
                      ${(comparison.user_amount - selectedProvider.price).toFixed(0)}/mo
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="switch_date">Target Switch Date</Label>
                  <div className="flex gap-2">
                    <Input
                      id="switch_date"
                      type="date"
                      value={switchDate}
                      onChange={(e) => setSwitchDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        if (switchDate) {
                          const event = {
                            title: `Switch to ${selectedProvider.provider}`,
                            description: `Switch ${bill.category} service from ${bill.vendor} to ${selectedProvider.provider}. Save $${(comparison.user_amount - selectedProvider.price).toFixed(0)}/month.`,
                            start: new Date(switchDate).toISOString(),
                            end: new Date(switchDate).toISOString()
                          };
                          const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${event.title}
DESCRIPTION:${event.description}
DTSTART:${event.start.split('T')[0].replace(/-/g, '')}
DTEND:${event.end.split('T')[0].replace(/-/g, '')}
END:VEVENT
END:VCALENDAR`;
                          const blob = new Blob([icsContent], { type: 'text/calendar' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'provider-switch.ics';
                          a.click();
                        }
                      }}
                      disabled={!switchDate}
                      className="gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Add to Calendar
                    </Button>
                  </div>
                  <p className="text-xs text-slate-500">Download .ics file to add to your calendar</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add any notes about the switch (contract end date, things to remember, etc.)"
                    className="min-h-[100px]"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="flex-1"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  className="flex-1 bg-teal-600 hover:bg-teal-700"
                  disabled={!switchDate}
                >
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && selectedProvider && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="font-semibold text-xl mb-2">Ready to Switch!</h3>
                <p className="text-sm text-slate-600">
                  Review your switch plan and we'll help you get started
                </p>
              </div>

              {/* Summary */}
              <div className="space-y-3">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-slate-500 mb-1">From</div>
                      <div className="font-semibold text-slate-900">{bill.vendor}</div>
                      <div className="text-sm text-red-600">${bill.amount}/mo</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 mb-1">To</div>
                      <div className="font-semibold text-slate-900">{selectedProvider.provider}</div>
                      <div className="text-sm text-green-600">${selectedProvider.price}/mo</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-green-700 font-medium">Total Savings</div>
                      <div className="text-xs text-green-600">Monthly and annual</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-700">
                        ${(comparison.user_amount - selectedProvider.price).toFixed(0)}/mo
                      </div>
                      <div className="text-sm text-green-600">
                        ${((comparison.user_amount - selectedProvider.price) * 12).toFixed(0)}/year
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <CalendarIcon className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-blue-900">Switch Date</div>
                      <div className="text-sm text-blue-700">
                        {new Date(switchDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {notes && (
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-slate-600 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium text-slate-900 mb-1">Your Notes</div>
                        <div className="text-sm text-slate-600 whitespace-pre-line">{notes}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Visit Provider Website */}
              <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
                <div className="flex items-start gap-2 mb-3">
                  <Globe className="w-5 h-5 text-teal-600" />
                  <span className="text-sm font-medium text-teal-900">Ready to Switch?</span>
                </div>
                <p className="text-sm text-teal-800 mb-3">
                  Visit {selectedProvider.provider}'s website to get started with your new service.
                </p>
                <a
                  href={getProviderWebsite(selectedProvider.provider)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors"
                >
                  Visit {selectedProvider.provider} Website
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Next Steps */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex items-start gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-slate-600 mt-0.5" />
                  <span className="text-sm font-medium text-slate-900">Switching Checklist</span>
                </div>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-teal-600 min-w-[20px]">1.</span>
                    <span>Visit {selectedProvider.provider}'s website above and sign up for service</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-teal-600 min-w-[20px]">2.</span>
                    <span>Schedule installation if needed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-teal-600 min-w-[20px]">3.</span>
                    <span>Once new service is active, cancel with {bill.vendor}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-semibold text-teal-600 min-w-[20px]">4.</span>
                    <span>Return any equipment to {bill.vendor} to avoid fees</span>
                  </li>
                </ul>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(2)}
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="flex-1 bg-teal-600 hover:bg-teal-700"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                      </motion.div>
                      Creating Plan...
                    </>
                  ) : (
                    <>
                      Confirm Switch Plan
                      <Check className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
