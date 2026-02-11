import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Minus,
  Shield
} from 'lucide-react';
import { motion } from 'framer-motion';

interface BillHealthScoreProps {
  bills: any[];
  comparisons: any[];
}

export default function BillHealthScore({ bills, comparisons }: BillHealthScoreProps) {
  // Don't show if no comparisons
  if (comparisons.length === 0) return null;

  // Calculate health score (0-100)
  const calculateHealthScore = () => {
    let score = 100;

    comparisons.forEach(comp => {
      const overpaymentPct = ((comp.user_amount - comp.area_median) / comp.area_median) * 100;

      if (overpaymentPct > 20) score -= 15;
      else if (overpaymentPct > 10) score -= 10;
      else if (overpaymentPct > 5) score -= 5;
      else if (overpaymentPct < -5) score += 5; // Bonus for good deals
    });

    return Math.max(0, Math.min(100, score));
  };

  const score = calculateHealthScore();

  const getScoreColor = (score: number) => {
    if (score >= 80) return { bg: 'bg-green-500', text: 'text-green-600', light: 'bg-green-50', border: 'border-green-200' };
    if (score >= 60) return { bg: 'bg-yellow-500', text: 'text-yellow-600', light: 'bg-yellow-50', border: 'border-yellow-200' };
    if (score >= 40) return { bg: 'bg-orange-500', text: 'text-orange-600', light: 'bg-orange-50', border: 'border-orange-200' };
    return { bg: 'bg-red-500', text: 'text-red-600', light: 'bg-red-50', border: 'border-red-200' };
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Attention';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 80) return TrendingUp;
    if (score >= 60) return Minus;
    return TrendingDown;
  };

  const colors = getScoreColor(score);
  const Icon = getScoreIcon(score);

  return (
    <Card className={`border-2 ${colors.border} ${colors.light}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className={`w-5 h-5 ${colors.text}`} />
            <CardTitle>Monthly Bill Health Score</CardTitle>
          </div>
          <Badge className={`${colors.light} ${colors.text} border ${colors.border}`}>
            {getScoreLabel(score)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-6">
          {/* Score Circle */}
          <div className="relative">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-slate-200"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - score / 100)}`}
                className={colors.text}
                initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 56 * (1 - score / 100) }}
                transition={{ duration: 1, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className={`text-4xl font-bold ${colors.text}`}>
                  {Math.round(score)}
                </div>
                <div className="text-xs text-slate-500">out of 100</div>
              </div>
            </div>
          </div>

          {/* Score Details */}
          <div className="flex-1 space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Bills analyzed:</span>
                <span className="font-medium text-slate-900">{comparisons.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Overpaying on:</span>
                <span className="font-medium text-red-600">
                  {comparisons.filter(c => c.user_amount > c.area_median).length} bills
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Good deals:</span>
                <span className="font-medium text-green-600">
                  {comparisons.filter(c => c.user_amount <= c.area_median).length} bills
                </span>
              </div>
            </div>

            <div className={`p-3 rounded-lg ${colors.light} border ${colors.border}`}>
              <p className="text-sm text-slate-700">
                {score >= 80 && "You're doing great! Your bills are well-optimized."}
                {score >= 60 && score < 80 && "You're on the right track. A few bills could be optimized."}
                {score >= 40 && score < 60 && "There's room for improvement. Focus on your highest bills."}
                {score < 40 && "Take action now. You have significant savings opportunities."}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
