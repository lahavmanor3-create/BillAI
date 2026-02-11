import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  AlertTriangle,
  TrendingUp,
  Calendar,
  Zap,
  Bell,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Alert {
  id: string;
  alert_type: string;
  title: string;
  message: string;
  severity: 'high' | 'medium' | 'low';
  potential_savings: number;
  is_read: boolean;
}

interface SavingsAlertsProps {
  alerts: Alert[];
  onDismiss: (id: string) => void;
  onDelete: (id: string) => void;
}

const alertIcons: Record<string, any> = {
  price_increase: TrendingUp,
  better_deal: Zap,
  contract_ending: Calendar,
  high_usage: AlertTriangle
};

export default function SavingsAlerts({ alerts, onDismiss, onDelete }: SavingsAlertsProps) {
  const unreadAlerts = alerts.filter(a => !a.is_read);

  if (alerts.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-teal-600" />
            <CardTitle className="text-base">Savings Alerts</CardTitle>
          </div>
          {unreadAlerts.length > 0 && (
            <Badge className="bg-teal-600 text-white h-5 text-xs">
              {unreadAlerts.length}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2">
          <AnimatePresence>
            {alerts.map((alert) => {
              const Icon = alertIcons[alert.alert_type] || Bell;
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`p-3 rounded-lg border ${
                    alert.severity === 'high' ? 'bg-red-50/50 border-red-200/50' :
                    alert.severity === 'medium' ? 'bg-orange-50/50 border-orange-200/50' :
                    'bg-blue-50/50 border-blue-200/50'
                  } ${!alert.is_read ? 'border-l-4' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                      alert.severity === 'high' ? 'text-red-600' :
                      alert.severity === 'medium' ? 'text-orange-600' :
                      'text-blue-600'
                    }`} />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm text-slate-900">{alert.title}</h4>
                          <p className="text-xs text-slate-600 mt-0.5">{alert.message}</p>
                        </div>
                        <button
                          onClick={() => onDelete(alert.id)}
                          className="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        {alert.potential_savings > 0 && (
                          <Badge variant="outline" className="h-5 text-xs font-semibold border-teal-200 bg-teal-50 text-teal-700">
                            ${alert.potential_savings.toFixed(0)}/mo • ${(alert.potential_savings * 12).toFixed(0)}/yr
                          </Badge>
                        )}
                        {!alert.is_read && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => onDismiss(alert.id)}
                            className="h-6 text-xs px-2 hover:bg-slate-100"
                          >
                            Dismiss
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
