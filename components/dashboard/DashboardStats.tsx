import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingDown, DollarSign, FileText, AlertCircle, Crown } from 'lucide-react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';

interface Bill {
  id: string;
  amount: number;
  vendor: string;
  category: string;
}

interface Comparison {
  potential_savings?: number;
}

interface DashboardStatsProps {
  bills: Bill[];
  comparisons: Comparison[];
}

export default function DashboardStats({ bills, comparisons }: DashboardStatsProps) {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const userData = await base44.auth.me();
    setUser(userData);
  };

  const isFree = user?.subscription_tier === 'free';
  const totalSavings = comparisons.reduce((sum, comp) => sum + (comp.potential_savings || 0), 0);
  const avgSavingsPerBill = comparisons.length > 0 ? totalSavings / comparisons.length : 0;
  const highestSaving = comparisons.length > 0
    ? Math.max(...comparisons.map(c => c.potential_savings || 0))
    : 0;

  const stats = [
    {
      title: 'Total Monthly Savings',
      value: `$${totalSavings.toFixed(0)}`,
      subtitle: `$${(totalSavings * 12).toFixed(0)}/year`,
      icon: TrendingDown,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Bills Analyzed',
      value: bills.length,
      subtitle: `${comparisons.length} compared`,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Avg Savings Per Bill',
      value: `$${avgSavingsPerBill.toFixed(0)}`,
      subtitle: 'per month',
      icon: DollarSign,
      color: 'text-teal-600',
      bgColor: 'bg-teal-50'
    },
    {
      title: 'Biggest Opportunity',
      value: `$${highestSaving.toFixed(0)}`,
      subtitle: 'monthly potential',
      icon: AlertCircle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <>
      {isFree && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Card className="bg-gradient-to-r from-teal-500 to-teal-600 border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Crown className="w-5 h-5" />
                    <h3 className="font-semibold">Upgrade to Pro</h3>
                  </div>
                  <p className="text-sm text-teal-50">
                    Unlock unlimited comparisons and advanced savings tools
                  </p>
                </div>
                <Button
                  variant="secondary"
                  onClick={() => window.location.href = createPageUrl('Pricing')}
                  className="bg-white text-teal-600 hover:bg-teal-50"
                >
                  Upgrade
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
              <p className="text-xs text-slate-500 mt-1">{stat.subtitle}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
      </div>
    </>
  );
}
