import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  MessageSquare,
  Send,
  Loader2,
  Sparkles,
  Phone,
  Copy,
  Check,
  Lightbulb,
  PhoneCall,
  GraduationCap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface Bill {
  vendor: string;
  amount: number;
  category: string;
}

interface Comparison {
  area_median: number;
  potential_savings?: number;
  negotiation_script: string;
  cheaper_alternatives?: Array<{
    provider: string;
    price: number;
  }>;
}

interface NegotiationAssistantProps {
  bill: Bill;
  comparison: Comparison;
}

export default function NegotiationAssistant({ bill, comparison }: NegotiationAssistantProps) {
  const [mode, setMode] = useState<'coach' | 'simulation'>('coach');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hi! I'm your negotiation assistant. I'll help you get a better rate on your ${bill.vendor} bill. Currently, you're paying $${bill.amount}/month, but the area median is $${comparison.area_median}/month.\n\nI can help you:\n• Craft a negotiation script\n• Find the best time to call\n• Identify leverage points\n• Practice your pitch\n\nWhat would you like to work on?`
    }
  ]);
  const [simulationMessages, setSimulationMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Thank you for calling ${bill.vendor} customer service. This is Sarah speaking. How can I help you today?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  const quickActions = mode === 'coach' ? [
    { label: 'Generate script', prompt: 'Generate a negotiation script for me' },
    { label: 'Best time to call', prompt: 'When is the best time to call my provider?' },
    { label: 'What to say', prompt: 'What are the key points I should mention?' },
    { label: 'Escalation tips', prompt: 'How do I escalate if they say no?' }
  ] : [
    { label: "I'd like to discuss my bill", prompt: "Hello, I'd like to discuss reducing my monthly bill." },
    { label: 'Mention competitors', prompt: "I've been looking at other providers and found better rates." },
    { label: 'Ask for loyalty discount', prompt: "I've been a customer for years. Do you have any loyalty discounts?" },
    { label: 'Request supervisor', prompt: "Can I speak with a supervisor or retention specialist?" }
  ];

  const handleSend = async (messageText?: string) => {
    const userMessage = messageText || input;
    if (!userMessage.trim()) return;

    const currentMessages = mode === 'coach' ? messages : simulationMessages;
    const setCurrentMessages = mode === 'coach' ? setMessages : setSimulationMessages;

    setCurrentMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const context = `
User is negotiating with ${bill.vendor} for their ${bill.category} service.
Current price: $${bill.amount}/month
Area median: $${comparison.area_median}/month
Potential savings: $${comparison.potential_savings}/month
Provider alternatives in area: ${comparison.cheaper_alternatives?.map(a => `${a.provider} at $${a.price}`).join(', ')}
`;

      let response;
      if (mode === 'coach') {
        response = await base44.integrations.Core.InvokeLLM({
          prompt: `You are a bill negotiation expert helping someone negotiate a better rate. Context:\n${context}\n\nUser question: ${userMessage}\n\nProvide helpful, specific advice. Be encouraging but realistic. Keep responses concise and actionable.`,
          add_context_from_internet: false
        });
      } else {
        // Simulation mode - AI plays the provider role
        const conversationHistory = simulationMessages.map(m => `${m.role === 'user' ? 'Customer' : 'Agent'}: ${m.content}`).join('\n');

        response = await base44.integrations.Core.InvokeLLM({
          prompt: `You are a customer service representative at ${bill.vendor}. A customer is calling to negotiate their bill.

Context:
${context}

Conversation so far:
${conversationHistory}
Customer: ${userMessage}

Respond as the customer service rep. Be realistic:
- Start friendly but resistant to discounts
- Ask clarifying questions
- Mention retention offers if they threaten to leave
- Gradually offer better deals if they're persistent
- Use common objections: "system shows this is your best rate", "let me check with my supervisor"
- If they mention competitors, acknowledge and consider matching

Keep response natural and conversational (2-3 sentences).`,
          add_context_from_internet: false
        });
      }

      setCurrentMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      setCurrentMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(comparison.negotiation_script);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Pre-built Script Card */}
      <Card className="border-2 border-teal-200 bg-teal-50/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-teal-600" />
              <CardTitle className="text-lg">Negotiation Script</CardTitle>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyScript}
              className="gap-2"
            >
              {copiedScript ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="p-4 bg-white rounded-lg border border-teal-100 mb-4">
            <p className="text-sm text-slate-700 whitespace-pre-line">
              {comparison.negotiation_script}
            </p>
          </div>
          <div className="flex items-start gap-2 p-3 bg-teal-100/50 rounded-lg">
            <Lightbulb className="w-4 h-4 text-teal-700 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-teal-800">
              <strong>Pro tip:</strong> Call during off-peak hours (Tue-Thu, 10am-2pm) and be polite but firm. Mention you've been a loyal customer.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* AI Chat Assistant */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {mode === 'coach' ? (
                <GraduationCap className="w-5 h-5 text-slate-600" />
              ) : (
                <PhoneCall className="w-5 h-5 text-teal-600" />
              )}
              <CardTitle>
                {mode === 'coach' ? 'AI Negotiation Coach' : 'Practice Negotiation'}
              </CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-purple-100 text-purple-700">
                <Sparkles className="w-3 h-3 mr-1" />
                AI Powered
              </Badge>
              <div className="flex bg-slate-100 rounded-lg p-1">
                <button
                  onClick={() => setMode('coach')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-all ${
                    mode === 'coach'
                      ? 'bg-white shadow-sm text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <GraduationCap className="w-3 h-3 inline mr-1" />
                  Coach
                </button>
                <button
                  onClick={() => setMode('simulation')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-all ${
                    mode === 'simulation'
                      ? 'bg-white shadow-sm text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <PhoneCall className="w-3 h-3 inline mr-1" />
                  Practice
                </button>
              </div>
            </div>
          </div>
          {mode === 'simulation' && (
            <p className="text-sm text-slate-600 mt-2">
              Practice your negotiation with our AI playing the role of {bill.vendor} customer service
            </p>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Messages */}
          <div className="h-96 overflow-y-auto space-y-4 p-4 bg-slate-50 rounded-lg">
            <AnimatePresence>
              {(mode === 'coach' ? messages : simulationMessages).map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-700'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.content}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 p-3 rounded-lg">
                  <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <Button
                key={action.label}
                variant="outline"
                size="sm"
                onClick={() => handleSend(action.prompt)}
                disabled={isLoading}
                className="text-xs"
              >
                {action.label}
              </Button>
            ))}
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask me anything about negotiating your bill..."
              className="min-h-[60px]"
              disabled={isLoading}
            />
            <Button
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className="bg-slate-900 hover:bg-slate-800"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
