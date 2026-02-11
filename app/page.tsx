'use client';

import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import BillUpload from '@/components/dashboard/BillUpload';
import BillsList from '@/components/dashboard/BillsList';
import ComparisonDetails from '@/components/dashboard/ComparisonDetails';
import BillHealthScore from '@/components/dashboard/BillHealthScore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, TrendingDown } from 'lucide-react';

export default function Home() {
  const [bills, setBills] = useState<any[]>([]);
  const [comparisons, setComparisons] = useState<any[]>([]);
  const [selectedBill, setSelectedBill] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [billsData, comparisonsData] = await Promise.all([
        base44.entities.Bill.list(),
        base44.entities.Comparison.list()
      ]);
      setBills(billsData);
      setComparisons(comparisonsData);

      // Auto-select first bill if exists
      if (billsData.length > 0 && !selectedBill) {
        setSelectedBill(billsData[0]);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBillSelect = (bill: any) => {
    setSelectedBill(bill);
  };

  const selectedComparison = selectedBill
    ? comparisons.find(c => c.bill_id === selectedBill.id)
    : null;

  const totalPotentialSavings = comparisons.reduce(
    (sum, c) => sum + (c.potential_savings || 0),
    0
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-teal-600 mx-auto mb-4" />
          <p className="text-slate-600">Loading BillAI...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            💰 BillAI
          </h1>
          <p className="text-slate-600">
            Smart bill comparison & savings recommendations
          </p>
        </div>

        {/* Stats Overview */}
        {bills.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Total Bills Tracked
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-slate-900">{bills.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-600">
                  Monthly Spending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-slate-900">
                  ${bills.reduce((sum, b) => sum + b.amount, 0).toFixed(0)}
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 border-green-200 bg-green-50/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-green-700 flex items-center gap-2">
                  <TrendingDown className="w-4 h-4" />
                  Potential Savings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  ${totalPotentialSavings.toFixed(0)}/mo
                </div>
                <p className="text-xs text-green-600 mt-1">
                  ${(totalPotentialSavings * 12).toFixed(0)}/year
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Health Score */}
        {bills.length > 0 && comparisons.length > 0 && (
          <div className="mb-8">
            <BillHealthScore bills={bills} comparisons={comparisons} />
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Bills List */}
          <div className="lg:col-span-1 space-y-6">
            <BillUpload onBillCreated={loadData} />
            {bills.length > 0 && (
              <BillsList
                bills={bills}
                comparisons={comparisons}
                onSelectBill={handleBillSelect}
                selectedBillId={selectedBill?.id}
                onBillDeleted={loadData}
              />
            )}
          </div>

          {/* Right Content - Comparison Details */}
          <div className="lg:col-span-2">
            {selectedBill && selectedComparison ? (
              <ComparisonDetails
                comparison={selectedComparison}
                bill={selectedBill}
              />
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="text-6xl mb-4">📊</div>
                  <h3 className="text-xl font-semibold text-slate-700 mb-2">
                    Welcome to BillAI!
                  </h3>
                  <p className="text-slate-500">
                    {bills.length === 0
                      ? 'Add your first bill to get started with personalized savings recommendations.'
                      : 'Select a bill from the list to view detailed comparison and savings opportunities.'}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-slate-500">
          <p>BillAI - Smart Bill Management &amp; Savings Platform</p>
          <p className="mt-1">Built with Next.js, TypeScript, and Base44 SDK</p>
        </div>
      </div>
    </div>
  );
}
