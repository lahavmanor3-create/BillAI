import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, AlertCircle, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface Bill {
  id: string;
  vendor: string;
  amount: number;
  due_date?: string;
  category: string;
}

interface UpcomingBillsProps {
  bills: Bill[];
}

export default function UpcomingBills({ bills }: UpcomingBillsProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Filter bills with due dates
  const billsWithDueDates = bills.filter(bill => bill.due_date);

  // Sort by due date
  const upcomingBills = billsWithDueDates
    .map(bill => ({
      ...bill,
      dueDate: new Date(bill.due_date as string),
      daysUntilDue: Math.ceil((new Date(bill.due_date as string).getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    }))
    .filter(bill => bill.daysUntilDue >= 0) // Only upcoming or today
    .sort((a, b) => a.daysUntilDue - b.daysUntilDue)
    .slice(0, 5); // Show next 5 bills

  const totalUpcoming = upcomingBills.reduce((sum, bill) => sum + bill.amount, 0);

  const getDaysLabel = (days: number) => {
    if (days === 0) return 'Due Today';
    if (days === 1) return 'Due Tomorrow';
    return `Due in ${days} days`;
  };

  const getUrgencyColor = (days: number) => {
    if (days === 0) return { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' };
    if (days <= 3) return { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-300' };
    if (days <= 7) return { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-300' };
    return { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300' };
  };

  const categoryIcons: Record<string, string> = {
    internet: '🌐',
    phone: '📱',
    streaming: '📺',
    insurance: '🛡️',
    utilities: '⚡',
    cable: '📡'
  };

  if (upcomingBills.length === 0) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-slate-600" />
            <CardTitle>Upcoming Bills</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-slate-500">
            <Clock className="w-12 h-12 mx-auto mb-3 text-slate-300" />
            <p>No upcoming bills with due dates</p>
            <p className="text-xs mt-1">Add due dates to your bills to see payment reminders</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-2 border-teal-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-teal-600" />
            <CardTitle>Upcoming Bills</CardTitle>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500">Total Due</div>
            <div className="text-xl font-bold text-teal-700">
              ${totalUpcoming.toFixed(2)}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcomingBills.map((bill, index) => {
            const colors = getUrgencyColor(bill.daysUntilDue);

            return (
              <motion.div
                key={bill.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 rounded-lg border ${colors.border} ${colors.bg}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{categoryIcons[bill.category] || '📄'}</span>
                      <h4 className="font-semibold text-slate-900">{bill.vendor}</h4>
                      <Badge variant="outline" className="text-xs">
                        {bill.category}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 text-sm mt-2">
                      <div className="flex items-center gap-1 text-slate-600">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(bill.due_date as string).toLocaleDateString()}</span>
                      </div>
                      <Badge className={`${colors.bg} ${colors.text} border ${colors.border}`}>
                        {bill.daysUntilDue === 0 && <AlertCircle className="w-3 h-3 mr-1" />}
                        {getDaysLabel(bill.daysUntilDue)}
                      </Badge>
                    </div>
                  </div>

                  <div className="text-right ml-4">
                    <div className="text-xs text-slate-500">Amount</div>
                    <div className="text-2xl font-bold text-slate-900">
                      ${bill.amount.toFixed(2)}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {upcomingBills.some(b => b.daysUntilDue <= 3) && (
          <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-orange-800">
              You have bills due within the next 3 days. Don't forget to make your payments!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
