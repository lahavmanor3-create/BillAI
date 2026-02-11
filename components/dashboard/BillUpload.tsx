import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, CheckCircle, Crown, AlertCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { getRegionType, getProvidersForCategory } from './ProviderDatabase';
import { generateAlertsForBill } from './AlertGenerator';
import { createPageUrl } from '@/utils';
import { checkBillAchievements, checkComparisonAchievement, checkSavingsAchievements } from '@/components/achievements/achievementChecker';

interface BillUploadProps {
  onBillCreated?: () => void;
}

export default function BillUpload({ onBillCreated }: BillUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [manualEntry, setManualEntry] = useState({
    vendor: '',
    category: '',
    amount: '',
    billing_date: '',
    due_date: '',
    zip_code: '',
    region_type: '',
    service_details: '',
    contract_length: '',
    promotional_end_date: ''
  });
  const [errors, setErrors] = useState<any>({});
  const [user, setUser] = useState<any>(null);
  const [billCount, setBillCount] = useState(0);

  useEffect(() => {
    checkSubscription();
  }, []);

  const checkSubscription = async () => {
    const userData = await base44.auth.me();
    setUser(userData);
    const bills = await base44.entities.Bill.list();
    setBillCount(bills.length);
  };

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    const newErrors: any = {};
    if (!manualEntry.vendor?.trim()) newErrors.vendor = 'Provider name is required';
    if (!manualEntry.category) newErrors.category = 'Category is required';
    if (!manualEntry.amount || parseFloat(manualEntry.amount) <= 0) newErrors.amount = 'Valid amount is required';
    if (!manualEntry.zip_code?.trim()) newErrors.zip_code = 'ZIP code is required';
    if (!manualEntry.region_type) newErrors.region_type = 'Region type is required';
    if (!manualEntry.billing_date) newErrors.billing_date = 'Billing date is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setUploadStatus('error');
      return;
    }

    setErrors({});

    // Check subscription limits
    if (user?.subscription_tier === 'free' && billCount >= 1) {
      setUploadStatus('limit');
      return;
    }

    setIsUploading(true);

    try {
      let billData: any = {
        vendor: manualEntry.vendor,
        category: manualEntry.category,
        amount: parseFloat(manualEntry.amount),
        billing_date: manualEntry.billing_date,
        due_date: manualEntry.due_date,
        zip_code: manualEntry.zip_code,
        region_type: manualEntry.region_type,
        service_details: manualEntry.service_details,
        contract_length: manualEntry.contract_length ? parseInt(manualEntry.contract_length) : 0,
        promotional_end_date: manualEntry.promotional_end_date
      };

      const newBill = await base44.entities.Bill.create(billData);

      // Create comparison with AI-powered alternatives
      await createComparison(newBill);

      if (onBillCreated) {
        onBillCreated();
      }

      // Reset form
      setManualEntry({
        vendor: '',
        category: '',
        amount: '',
        billing_date: '',
        due_date: '',
        zip_code: '',
        region_type: '',
        service_details: '',
        contract_length: '',
        promotional_end_date: ''
      });
      setUploadStatus('success');

      setTimeout(() => setUploadStatus(null), 3000);
    } catch (error) {
      console.error('Error creating bill:', error);
      setUploadStatus('error');
    } finally {
      setIsUploading(false);
    }
  };

  const createComparison = async (bill: any) => {
    const userAmount = bill.amount;
    const regionType = bill.region_type || 'suburban';

    // Query local database for similar bills FIRST (before adding current bill)
    // ONLY use actual user data if from SAME zip code
    const sameZipBills = await base44.entities.BillDataPoint.filter({
      category: bill.category,
      zip_code: bill.zip_code
    });

    let range: any;
    let dataSource: string;
    let sampleSize: number;

    if (sameZipBills.length >= 5) {
      // Use local ZIP data if we have enough data points from SAME zip code
      const amounts = sameZipBills.map((b: any) => b.amount).sort((a: number, b: number) => a - b);
      range = {
        min: Math.min(...amounts),
        max: Math.max(...amounts),
        median: amounts[Math.floor(amounts.length / 2)]
      };
      dataSource = 'local_zip';
      sampleSize = sameZipBills.length;
    } else {
      // Not enough same-ZIP data - fall back to regional estimate
      // Do NOT use data from different zip codes as "user data"
      const allRegionalBills = await base44.entities.BillDataPoint.filter({
        category: bill.category,
        region_type: regionType
      });

      if (allRegionalBills.length >= 3) {
        const amounts = allRegionalBills.map((b: any) => b.amount).sort((a: number, b: number) => a - b);
        range = {
          min: Math.min(...amounts),
          max: Math.max(...amounts),
          median: amounts[Math.floor(amounts.length / 2)]
        };
        dataSource = 'regional';
        sampleSize = allRegionalBills.length;
      } else {
        // Fallback to predefined regional pricing bands
        const baseRanges: any = {
          rural: {
            internet: { min: 40, max: 80, median: 55 },
            phone: { min: 30, max: 80, median: 50 },
            cable: { min: 50, max: 120, median: 70 },
            utilities: { min: 80, max: 180, median: 120 },
            insurance: { min: 80, max: 180, median: 120 },
            gym: { min: 20, max: 40, median: 30 },
            saas: { min: 5, max: 30, median: 15 },
            subscriptions: { min: 5, max: 25, median: 10 }
          },
          suburban: {
            internet: { min: 45, max: 90, median: 65 },
            phone: { min: 30, max: 90, median: 55 },
            cable: { min: 50, max: 150, median: 85 },
            utilities: { min: 100, max: 220, median: 150 },
            insurance: { min: 100, max: 250, median: 150 },
            gym: { min: 30, max: 60, median: 45 },
            saas: { min: 10, max: 50, median: 25 },
            subscriptions: { min: 10, max: 40, median: 20 }
          },
          urban: {
            internet: { min: 50, max: 110, median: 70 },
            phone: { min: 30, max: 100, median: 60 },
            cable: { min: 60, max: 200, median: 100 },
            utilities: { min: 120, max: 300, median: 180 },
            insurance: { min: 120, max: 300, median: 180 },
            gym: { min: 30, max: 80, median: 55 },
            saas: { min: 10, max: 75, median: 35 },
            subscriptions: { min: 10, max: 50, median: 30 }
          }
        };

        const regionRanges = baseRanges[regionType] || baseRanges.suburban;
        range = regionRanges[bill.category] || { min: 50, max: 150, median: 90 };
        dataSource = 'fallback';
        sampleSize = 0;
      }
    }

    const areaMedian = range.median;
    const potentialSavings = Math.max(0, userAmount - areaMedian);

    // Calculate percentile based on actual data distribution
    let percentile = 50; // default
    if (dataSource !== 'fallback') {
      // Get all amounts for this comparison
      const allAmounts = dataSource === 'local_zip'
        ? sameZipBills.map((b: any) => b.amount)
        : (await base44.entities.BillDataPoint.filter({
            category: bill.category,
            region_type: regionType
          })).map((b: any) => b.amount);

      // Standard percentile: X% of data points are at or below this value
      // Count all bills at or below the user's amount
      const billsAtOrBelow = allAmounts.filter((a: number) => a <= userAmount).length;
      percentile = Math.round((billsAtOrBelow / allAmounts.length) * 100);
    } else {
      // For fallback, use simple range-based calculation
      percentile = Math.min(100, Math.max(0, Math.round(((userAmount - range.min) / (range.max - range.min)) * 100)));
    }

    // Get cheaper alternatives from static provider database
    const alternatives = getProvidersForCategory(bill.category, regionType, userAmount);

    // Calculate tenure placeholder
    const today = new Date();
    const billDate = bill.billing_date ? new Date(bill.billing_date) : today;
    const monthsDiff = Math.max(1, Math.floor((today.getTime() - billDate.getTime()) / (1000 * 60 * 60 * 24 * 30)));
    const tenure = monthsDiff >= 12
      ? `${Math.floor(monthsDiff / 12)} year${Math.floor(monthsDiff / 12) > 1 ? 's' : ''}`
      : `${monthsDiff} month${monthsDiff > 1 ? 's' : ''}`;

    const script = `Hi, I've been a loyal customer for ${tenure}, and I'm reviewing my bills. I've noticed similar ${bill.category} services in my area are priced around $${areaMedian.toFixed(0)}/month, but I'm currently paying $${userAmount.toFixed(0)}. I'd like to stay with ${bill.vendor}, but I need a better rate. Can you help me get closer to the market rate?`;

    const comparison = await base44.entities.Comparison.create({
      bill_id: bill.id,
      user_amount: userAmount,
      area_median: areaMedian,
      area_min: range.min,
      area_max: range.max,
      potential_savings: potentialSavings,
      percentile: Math.round(percentile),
      category: bill.category,
      vendor: bill.vendor,
      zip_code: bill.zip_code || '00000',
      comparison_date: new Date().toISOString().split('T')[0],
      cheaper_alternatives: alternatives,
      negotiation_script: script,
      data_source: dataSource,
      sample_size: sampleSize
    });

    // NOW store anonymized data point for future comparisons (after comparison is calculated)
    await base44.entities.BillDataPoint.create({
      category: bill.category,
      provider: bill.vendor,
      amount: userAmount,
      zip_code: bill.zip_code,
      region_type: regionType
    });

    // Generate relevant alerts based on bill data
    const alerts = generateAlertsForBill(bill, comparison);
    for (const alert of alerts) {
      await base44.entities.SavingsAlert.create(alert);
    }

    // Check achievements
    await checkComparisonAchievement();
    const allBills = await base44.entities.Bill.list();
    await checkBillAchievements(allBills.length);
    if (comparison.potential_savings > 0) {
      const allComparisons = await base44.entities.Comparison.list();
      const totalSavings = allComparisons.reduce((sum: number, c: any) => sum + (c.potential_savings || 0), 0);
      await checkSavingsAchievements(totalSavings);
    }
  };

  return (
    <Card className="border-2 border-dashed border-slate-200 hover:border-teal-300 transition-colors">
      <CardHeader>
        <CardTitle>Add New Bill</CardTitle>
        <CardDescription>
          {user?.subscription_tier === 'free'
            ? `Free plan: ${billCount}/1 bill comparison used`
            : 'Enter your bill details below. Your data is anonymized and helps improve estimates for others.'
          }
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Manual Entry Form */}
        <form onSubmit={handleManualSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="vendor">Provider Name <span className="text-red-500">*</span></Label>
              <Input
                id="vendor"
                value={manualEntry.vendor}
                onChange={(e) => {
                  setManualEntry({ ...manualEntry, vendor: e.target.value });
                  setErrors((prev: any) => ({ ...prev, vendor: '' }));
                }}
                placeholder="e.g., Comcast, AT&T"
                className={errors.vendor ? 'border-red-500' : ''}
              />
              {errors.vendor && <p className="text-xs text-red-500">{errors.vendor}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category <span className="text-red-500">*</span></Label>
              <Select
                value={manualEntry.category}
                onValueChange={(value) => {
                  setManualEntry({ ...manualEntry, category: value });
                  setErrors((prev: any) => ({ ...prev, category: '' }));
                }}
              >
                <SelectTrigger className={errors.category ? 'border-red-500' : ''}>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="internet">Internet / Home Broadband</SelectItem>
                  <SelectItem value="phone">Mobile Phone</SelectItem>
                  <SelectItem value="cable">Cable / TV / Streaming Bundles</SelectItem>
                  <SelectItem value="utilities">Utilities (Electricity, Gas, Water)</SelectItem>
                  <SelectItem value="insurance">Insurance (Auto, Home, Renter)</SelectItem>
                  <SelectItem value="gym">Gym / Fitness</SelectItem>
                  <SelectItem value="saas">SaaS / Cloud Services</SelectItem>
                  <SelectItem value="subscriptions">Other Subscriptions</SelectItem>
                </SelectContent>
              </Select>
              {errors.category && <p className="text-xs text-red-500">{errors.category}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Monthly Amount <span className="text-red-500">*</span></Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  value={manualEntry.amount}
                  onChange={(e) => {
                    setManualEntry({ ...manualEntry, amount: e.target.value });
                    setErrors((prev: any) => ({ ...prev, amount: '' }));
                  }}
                  className={`pl-7 ${errors.amount ? 'border-red-500' : ''}`}
                  placeholder="0.00"
                />
              </div>
              {errors.amount && <p className="text-xs text-red-500">{errors.amount}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="billing_date">Billing Date <span className="text-red-500">*</span></Label>
              <Input
                id="billing_date"
                type="date"
                value={manualEntry.billing_date}
                onChange={(e) => {
                  setManualEntry({ ...manualEntry, billing_date: e.target.value });
                  setErrors((prev: any) => ({ ...prev, billing_date: '' }));
                }}
                className={errors.billing_date ? 'border-red-500' : ''}
              />
              {errors.billing_date && <p className="text-xs text-red-500">{errors.billing_date}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="due_date">Payment Due Date</Label>
              <Input
                id="due_date"
                type="date"
                value={manualEntry.due_date}
                onChange={(e) => setManualEntry({ ...manualEntry, due_date: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="zip_code">ZIP Code <span className="text-red-500">*</span></Label>
              <Input
                id="zip_code"
                value={manualEntry.zip_code}
                onChange={(e) => {
                  setManualEntry({ ...manualEntry, zip_code: e.target.value });
                  setErrors((prev: any) => ({ ...prev, zip_code: '' }));
                }}
                placeholder="12345"
                maxLength={5}
                className={errors.zip_code ? 'border-red-500' : ''}
              />
              {errors.zip_code && <p className="text-xs text-red-500">{errors.zip_code}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="region_type">Area Type <span className="text-red-500">*</span></Label>
              <Select
                value={manualEntry.region_type}
                onValueChange={(value) => {
                  setManualEntry({ ...manualEntry, region_type: value });
                  setErrors((prev: any) => ({ ...prev, region_type: '' }));
                }}
              >
                <SelectTrigger className={errors.region_type ? 'border-red-500' : ''}>
                  <SelectValue placeholder="Select area type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urban">Urban</SelectItem>
                  <SelectItem value="suburban">Suburban</SelectItem>
                  <SelectItem value="rural">Rural</SelectItem>
                </SelectContent>
              </Select>
              {errors.region_type && <p className="text-xs text-red-500">{errors.region_type}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="service_details">Service Details</Label>
              <Input
                id="service_details"
                value={manualEntry.service_details}
                onChange={(e) => setManualEntry({ ...manualEntry, service_details: e.target.value })}
                placeholder="e.g., 100 Mbps, Unlimited, 4K"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contract_length">Contract Length (months)</Label>
              <Input
                id="contract_length"
                type="number"
                value={manualEntry.contract_length}
                onChange={(e) => setManualEntry({ ...manualEntry, contract_length: e.target.value })}
                placeholder="0 for no contract"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="promotional_end_date">Promotional Period Ends</Label>
              <Input
                id="promotional_end_date"
                type="date"
                value={manualEntry.promotional_end_date}
                onChange={(e) => setManualEntry({ ...manualEntry, promotional_end_date: e.target.value })}
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isUploading || !manualEntry.vendor || !manualEntry.category || !manualEntry.amount}
            className="w-full bg-teal-600 hover:bg-teal-700"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Creating Bill...
              </>
            ) : (
              'Add Bill & Compare'
            )}
          </Button>
        </form>

        <AnimatePresence>
          {uploadStatus === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-4 bg-green-50 border border-green-200 rounded-lg text-center"
            >
              <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-green-700 font-medium">
                Bill added and comparison created successfully!
              </p>
            </motion.div>
          )}
          {uploadStatus === 'limit' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-4 bg-amber-50 border border-amber-200 rounded-lg"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-amber-800 font-medium mb-3">
                    Free plan limited to 1 bill comparison. Upgrade to Pro for unlimited comparisons!
                  </p>
                  <Button
                    className="bg-teal-600 hover:bg-teal-700"
                    onClick={() => window.location.href = createPageUrl('Pricing')}
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade to Pro
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
