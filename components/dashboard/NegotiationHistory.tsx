import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Clock, Phone, MessageSquare, Mail, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface NegotiationRequest {
  id: string;
  status: string;
  request_type: string;
  contact_method: string;
  last_attempt_date?: string;
  current_amount: number;
  outcome?: {
    success: boolean;
    new_rate?: number;
    savings?: number;
    offer_details?: string;
  };
  user_notes?: string;
}

const statusConfig: Record<string, { icon: any; color: string; label: string }> = {
  pending: { icon: Clock, color: 'bg-slate-100 text-slate-700', label: 'Pending' },
  in_progress: { icon: Clock, color: 'bg-blue-100 text-blue-700', label: 'In Progress' },
  completed: { icon: CheckCircle2, color: 'bg-green-100 text-green-700', label: 'Success' },
  failed: { icon: XCircle, color: 'bg-red-100 text-red-700', label: 'Failed' },
  cancelled: { icon: XCircle, color: 'bg-slate-100 text-slate-700', label: 'Cancelled' }
};

const contactIcons: Record<string, any> = {
  phone: Phone,
  chat: MessageSquare,
  email: Mail
};

export default function NegotiationHistory() {
  const { data: negotiations = [] } = useQuery<NegotiationRequest[]>({
    queryKey: ['negotiations'],
    queryFn: async () => {
      const data = await base44.entities.NegotiationRequest.list('-created_date', 50);
      return data;
    }
  });

  const totalSavings = negotiations
    .filter(n => n.status === 'completed' && n.outcome?.success)
    .reduce((sum, n) => sum + (n.outcome?.savings || 0), 0);

  if (negotiations.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Negotiation History</span>
          {totalSavings > 0 && (
            <Badge className="bg-green-100 text-green-700">
              <TrendingDown className="w-3 h-3 mr-1" />
              ${totalSavings.toFixed(2)}/mo saved
            </Badge>
          )}
        </CardTitle>
        <CardDescription>
          {negotiations.length} negotiation{negotiations.length !== 1 ? 's' : ''} tracked
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {negotiations.map((negotiation, index) => {
          const StatusIcon = statusConfig[negotiation.status]?.icon || Clock;
          const ContactIcon = contactIcons[negotiation.contact_method] || Phone;

          return (
            <motion.div
              key={negotiation.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 rounded-lg border bg-white hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-start gap-3">
                  <ContactIcon className="w-5 h-5 text-slate-400 mt-0.5" />
                  <div>
                    <div className="font-medium text-slate-900">
                      {negotiation.request_type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                    </div>
                    {negotiation.last_attempt_date && (
                      <div className="text-xs text-slate-500">
                        Last attempt: {new Date(negotiation.last_attempt_date).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
                <Badge className={statusConfig[negotiation.status]?.color}>
                  <StatusIcon className="w-3 h-3 mr-1" />
                  {statusConfig[negotiation.status]?.label}
                </Badge>
              </div>

              {negotiation.status === 'completed' && negotiation.outcome?.success && (
                <div className="mt-3 p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">
                      ${negotiation.current_amount} → ${negotiation.outcome.new_rate}
                    </span>
                    <span className="font-semibold text-green-700">
                      -${negotiation.outcome.savings?.toFixed(2)}/mo
                    </span>
                  </div>
                  {negotiation.outcome.offer_details && (
                    <p className="text-xs text-slate-600 mt-1">{negotiation.outcome.offer_details}</p>
                  )}
                </div>
              )}

              {negotiation.user_notes && (
                <p className="text-sm text-slate-600 mt-2 italic">"{negotiation.user_notes}"</p>
              )}
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
}
