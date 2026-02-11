import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Target,
  Plus,
  TrendingUp,
  Calendar,
  Check,
  X,
  Trophy,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from 'sonner';
import { checkGoalAchievements } from '@/components/achievements/achievementChecker';

interface Bill {
  id: string;
  category: string;
}

interface Comparison {
  bill_id: string;
  potential_savings?: number;
}

interface UserGoal {
  id: string;
  title: string;
  target_amount: number;
  target_date?: string;
  category: string;
  current_progress?: number;
  status: string;
  linked_bill_ids?: string[];
  completed_date?: string;
}

interface GoalsTrackerProps {
  bills: Bill[];
  comparisons: Comparison[];
  goals: UserGoal[];
  onGoalCreated: () => void;
}

export default function GoalsTracker({ bills, comparisons, goals, onGoalCreated }: GoalsTrackerProps) {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    target_amount: '',
    target_date: '',
    category: 'overall_savings'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculateProgress = (goal: UserGoal) => {
    if (goal.category === 'overall_savings') {
      // Calculate total potential savings from all comparisons
      const totalSavings = comparisons.reduce((sum, c) => sum + (c.potential_savings || 0), 0);
      return totalSavings;
    } else if (goal.linked_bill_ids?.length && goal.linked_bill_ids.length > 0) {
      // Calculate savings from linked bills
      const linkedComparisons = comparisons.filter(c =>
        goal.linked_bill_ids?.includes(c.bill_id)
      );
      return linkedComparisons.reduce((sum, c) => sum + (c.potential_savings || 0), 0);
    }
    return goal.current_progress || 0;
  };

  const handleCreateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const goalData: any = {
        ...newGoal,
        target_amount: parseFloat(newGoal.target_amount),
        current_progress: 0,
        status: 'active'
      };

      // If overall savings, link all bills
      if (newGoal.category === 'overall_savings') {
        goalData.linked_bill_ids = bills.map(b => b.id);
      }

      await base44.entities.UserGoal.create(goalData);

      setNewGoal({
        title: '',
        target_amount: '',
        target_date: '',
        category: 'overall_savings'
      });
      setShowCreateDialog(false);
      onGoalCreated();

      const allGoals = await base44.entities.UserGoal.list();
      await checkGoalAchievements(allGoals.length, false);
      toast.success('Goal created!');
    } catch (error) {
      console.error('Error creating goal:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompleteGoal = async (goal: UserGoal) => {
    await base44.entities.UserGoal.update(goal.id, {
      status: 'completed',
      completed_date: new Date().toISOString().split('T')[0]
    });
    onGoalCreated();
    await checkGoalAchievements(0, true);
    toast.success('Goal completed! 🎉');
  };

  const handleDeleteGoal = async (goalId: string) => {
    await base44.entities.UserGoal.delete(goalId);
    onGoalCreated();
  };

  return (
    <Card className="border-2 border-teal-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-teal-600" />
            <CardTitle>Savings Goals</CardTitle>
          </div>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button className="bg-teal-600 hover:bg-teal-700">
                <Plus className="w-4 h-4 mr-2" />
                New Goal
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Savings Goal</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateGoal} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Goal Title</Label>
                  <Input
                    id="title"
                    value={newGoal.title}
                    onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                    placeholder="e.g., Save $50/month on bills"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="target_amount">Target Savings ($/month)</Label>
                  <Input
                    id="target_amount"
                    type="number"
                    step="0.01"
                    value={newGoal.target_amount}
                    onChange={(e) => setNewGoal({...newGoal, target_amount: e.target.value})}
                    placeholder="50"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="target_date">Target Date</Label>
                  <Input
                    id="target_date"
                    type="date"
                    value={newGoal.target_date}
                    onChange={(e) => setNewGoal({...newGoal, target_date: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowCreateDialog(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-teal-600 hover:bg-teal-700"
                  >
                    {isSubmitting ? 'Creating...' : 'Create Goal'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {goals.length === 0 ? (
          <div className="text-center py-12">
            <Target className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <p className="text-slate-600 mb-2">No savings goals yet</p>
            <p className="text-sm text-slate-500 mb-4">
              Set a goal to track your progress and stay motivated
            </p>
            <Button
              onClick={() => setShowCreateDialog(true)}
              variant="outline"
              className="mx-auto"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Goal
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {goals.map((goal, index) => {
                const progress = calculateProgress(goal);
                const progressPercent = Math.min(100, (progress / goal.target_amount) * 100);
                const isCompleted = goal.status === 'completed' || progressPercent >= 100;

                return (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg border-2 ${
                      isCompleted
                        ? 'bg-green-50 border-green-200'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-slate-900">{goal.title}</h4>
                          {isCompleted && (
                            <Badge className="bg-green-600 text-white">
                              <Trophy className="w-3 h-3 mr-1" />
                              Achieved!
                            </Badge>
                          )}
                        </div>
                        {goal.target_date && (
                          <div className="flex items-center gap-1 text-xs text-slate-500">
                            <Calendar className="w-3 h-3" />
                            <span>Target: {new Date(goal.target_date).toLocaleDateString()}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {!isCompleted && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleCompleteGoal(goal)}
                            className="h-8 w-8 p-0"
                          >
                            <Check className="w-4 h-4 text-green-600" />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDeleteGoal(goal.id)}
                          className="h-8 w-8 p-0"
                        >
                          <X className="w-4 h-4 text-slate-400" />
                        </Button>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Progress</span>
                        <span className={`font-bold ${isCompleted ? 'text-green-600' : 'text-teal-600'}`}>
                          ${progress.toFixed(0)} / ${goal.target_amount.toFixed(0)}/mo
                        </span>
                      </div>

                      <div className="relative h-3 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercent}%` }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className={`absolute inset-y-0 left-0 ${
                            isCompleted ? 'bg-green-500' : 'bg-teal-500'
                          } rounded-full`}
                        />
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>{progressPercent.toFixed(0)}% complete</span>
                        {!isCompleted && progress < goal.target_amount && (
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            ${(goal.target_amount - progress).toFixed(0)} to go
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Linked Bills Info */}
                    {goal.linked_bill_ids && goal.linked_bill_ids.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-200">
                        <p className="text-xs text-slate-600">
                          <Sparkles className="w-3 h-3 inline mr-1" />
                          Tracking {goal.linked_bill_ids.length} {goal.linked_bill_ids.length === 1 ? 'bill' : 'bills'}
                        </p>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
