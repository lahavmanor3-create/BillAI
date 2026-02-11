import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Wifi,
  Smartphone,
  Tv,
  Shield,
  Zap,
  Cable,
  AlertCircle,
  CheckCircle,
  Trash2,
  Edit,
  Check,
  X as XIcon,
  Tag
} from 'lucide-react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const categoryIcons: Record<string, any> = {
  internet: Wifi,
  phone: Smartphone,
  streaming: Tv,
  insurance: Shield,
  utilities: Zap,
  cable: Cable
};

const categoryColors: Record<string, string> = {
  internet: 'bg-blue-100 text-blue-700',
  phone: 'bg-purple-100 text-purple-700',
  streaming: 'bg-pink-100 text-pink-700',
  insurance: 'bg-green-100 text-green-700',
  utilities: 'bg-yellow-100 text-yellow-700',
  cable: 'bg-orange-100 text-orange-700'
};

const statusColors: Record<string, string> = {
  pending: 'bg-green-100 text-green-700 border-green-200',
  paid: 'bg-green-100 text-green-700 border-green-200',
  disputed: 'bg-red-100 text-red-700 border-red-200',
  overdue: 'bg-red-100 text-red-700 border-red-200'
};

interface BillsListProps {
  bills: any[];
  comparisons: any[];
  onSelectBill: (bill: any) => void;
  selectedBillId?: string;
  onBillDeleted?: () => void;
}

export default function BillsList({ bills, comparisons, onSelectBill, selectedBillId, onBillDeleted }: BillsListProps) {
  const [editingBillId, setEditingBillId] = useState<string | null>(null);
  const [editData, setEditData] = useState<any>({});
  const [newTag, setNewTag] = useState('');
  const [user, setUser] = useState<any>(null);

  React.useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    };
    fetchUser();
  }, []);

  const getBillComparison = (billId: string) => {
    return comparisons.find(c => c.bill_id === billId);
  };

  const handleDeleteBill = async (billId: string, e: React.MouseEvent) => {
    e.stopPropagation();

    // Check if user is on free tier and prevent deletion
    const isFreeUser = !user?.subscription_tier || user?.subscription_tier === 'free';
    if (isFreeUser) {
      toast.error('Free users cannot delete bills. Upgrade to Pro to manage your bills.');
      return;
    }

    try {
      const billComparisons = comparisons.filter(c => c.bill_id === billId);
      for (const comp of billComparisons) {
        await base44.entities.Comparison.delete(comp.id);
      }
      await base44.entities.Bill.delete(billId);
      if (onBillDeleted) {
        onBillDeleted();
      }
      toast.success('Bill deleted');
    } catch (error) {
      console.error('Error deleting bill:', error);
      toast.error('Failed to delete bill');
    }
  };

  const handleUpdateStatus = async (billId: string, newStatus: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const updateData: any = { payment_status: newStatus };
      if (newStatus === 'paid') {
        updateData.paid_date = new Date().toISOString().split('T')[0];
      }
      await base44.entities.Bill.update(billId, updateData);
      if (onBillDeleted) onBillDeleted();
      toast.success(`Marked as ${newStatus}`);
    } catch (error) {
      console.error('Error updating bill:', error);
      toast.error('Failed to update bill');
    }
  };

  const startEditing = (bill: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingBillId(bill.id);
    setEditData({
      notes: bill.notes || '',
      tags: bill.tags || []
    });
  };

  const cancelEditing = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingBillId(null);
    setEditData({});
    setNewTag('');
  };

  const saveEditing = async (billId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await base44.entities.Bill.update(billId, editData);
      setEditingBillId(null);
      setEditData({});
      setNewTag('');
      if (onBillDeleted) onBillDeleted();
      toast.success('Bill updated');
    } catch (error) {
      console.error('Error updating bill:', error);
      toast.error('Failed to update bill');
    }
  };

  const addTag = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (newTag.trim() && !editData.tags?.includes(newTag.trim())) {
      setEditData((prev: any) => ({
        ...prev,
        tags: [...(prev.tags || []), newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tag: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditData((prev: any) => ({
      ...prev,
      tags: (prev.tags || []).filter((t: string) => t !== tag)
    }));
  };

  if (bills.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <Zap className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-700 mb-2">No Bills Yet</h3>
          <p className="text-slate-500">Upload your first bill to get started</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {bills.map((bill, index) => {
        const comparison = getBillComparison(bill.id);
        const Icon = categoryIcons[bill.category] || Zap;
        const isSelected = selectedBillId === bill.id;
        const isOverpaying = comparison && comparison.potential_savings > 5;
        const isEditing = editingBillId === bill.id;

        return (
          <motion.div
            key={bill.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card
              className={`cursor-pointer transition-all hover:shadow-lg ${
                isSelected ? 'ring-2 ring-teal-500 shadow-lg' : ''
              }`}
              onClick={() => !isEditing && onSelectBill(bill)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl ${categoryColors[bill.category]} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-semibold text-slate-900">{bill.vendor}</h3>
                        <p className="text-sm text-slate-500 capitalize">{bill.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900">${bill.amount}</p>
                        <p className="text-xs text-slate-500">per month</p>
                      </div>
                    </div>

                    {/* Payment Status */}
                    <div className="flex items-center gap-2 mb-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Badge
                            className={`cursor-pointer capitalize ${statusColors[bill.payment_status || 'pending']}`}
                          >
                            {bill.payment_status === 'pending' || !bill.payment_status ? 'processed' : bill.payment_status}
                          </Badge>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent onClick={(e) => e.stopPropagation()}>
                          <DropdownMenuItem onClick={(e) => handleUpdateStatus(bill.id, 'pending', e)}>
                            Mark as Pending
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => handleUpdateStatus(bill.id, 'paid', e)}>
                            Mark as Paid
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => handleUpdateStatus(bill.id, 'disputed', e)}>
                            Mark as Disputed
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>

                      {bill.paid_date && (
                        <span className="text-xs text-slate-500">
                          Paid: {new Date(bill.paid_date).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    {/* Tags */}
                    {bill.tags && bill.tags.length > 0 && !isEditing && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {bill.tags.map((tag: string) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {/* Notes */}
                    {bill.notes && !isEditing && (
                      <p className="text-sm text-slate-600 mb-2 italic">&quot;{bill.notes}&quot;</p>
                    )}

                    {/* Edit Mode */}
                    {isEditing && (
                      <div className="space-y-3 my-3" onClick={(e) => e.stopPropagation()}>
                        <div className="space-y-2">
                          <Label className="text-xs">Notes</Label>
                          <Textarea
                            value={editData.notes}
                            onChange={(e) => setEditData((prev: any) => ({ ...prev, notes: e.target.value }))}
                            placeholder="Add notes about this bill..."
                            className="text-sm"
                            rows={2}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Tags</Label>
                          <div className="flex gap-2">
                            <Input
                              value={newTag}
                              onChange={(e) => setNewTag(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && addTag(e as any)}
                              placeholder="Add tag..."
                              className="text-sm"
                            />
                            <Button size="sm" onClick={addTag}>Add</Button>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {editData.tags?.map((tag: string) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                                <button onClick={(e) => removeTag(tag, e)} className="ml-1">
                                  <XIcon className="w-3 h-3" />
                                </button>
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" onClick={(e) => saveEditing(bill.id, e)}>
                            <Check className="w-4 h-4 mr-1" />
                            Save
                          </Button>
                          <Button size="sm" variant="outline" onClick={cancelEditing}>
                            <XIcon className="w-4 h-4 mr-1" />
                            Cancel
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Comparison Summary */}
                    {comparison && !isEditing && (
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                        {isOverpaying ? (
                          <>
                            <AlertCircle className="w-4 h-4 text-orange-500" />
                            <span className="text-sm font-medium text-orange-700">
                              Save ${comparison.potential_savings.toFixed(0)}/mo
                            </span>
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm font-medium text-green-700">
                              Fair price
                            </span>
                          </>
                        )}
                      </div>
                    )}

                    {/* Actions */}
                    {!isEditing && (
                      <div className="mt-3 pt-3 border-t border-slate-100 flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex-1 text-slate-600"
                          onClick={(e) => startEditing(bill, e)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        {user?.subscription_tier === 'pro' ? (
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Bill?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will permanently delete your {bill.vendor} bill and its comparison data. This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={(e) => handleDeleteBill(bill.id, e)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="flex-1 text-slate-400 cursor-not-allowed"
                            onClick={(e) => {
                              e.stopPropagation();
                              toast.error('Upgrade to Pro to delete bills');
                            }}
                            disabled
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
