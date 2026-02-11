import React, { useState, useEffect } from 'react';
import { Wifi, TrendingDown, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';

export default function ComparisonCard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const authenticated = await base44.auth.isAuthenticated();
    setIsAuthenticated(authenticated);
  };

  const handleCheckBills = () => {
    if (isAuthenticated) {
      window.location.href = createPageUrl('Dashboard');
    } else {
      base44.auth.redirectToLogin(createPageUrl('Dashboard'));
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-teal-600 uppercase tracking-wider">
              Example Comparison
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight">
              See what you could
              <br />be saving
            </h2>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Here's what a typical comparison looks like. Your results are based on real, anonymized data from users in similar situations.
            </p>

            <Button
              size="lg"
              className="mt-8 bg-slate-900 hover:bg-slate-800 text-white px-8 py-6 text-lg rounded-xl"
              onClick={handleCheckBills}
            >
              Check My Bills
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Main card */}
            <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                      <Wifi className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Provider</p>
                      <p className="font-semibold text-slate-900">Internet Service</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100">
                    Example Data
                  </span>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Your Monthly Bill</p>
                      <p className="text-4xl font-bold text-slate-900">$92</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500 mb-1">Typical in Your Area</p>
                      <p className="text-2xl font-semibold text-slate-700">$55 – $70</p>
                    </div>
                  </div>

                  {/* Comparison bar */}
                  <div className="relative pt-4">
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-teal-400 to-teal-500 rounded-full" style={{ width: '65%' }} />
                      <div
                        className="absolute top-2 h-5 w-1 bg-red-400 rounded-full"
                        style={{ left: '92%' }}
                      />
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-slate-500">
                      <span>$0</span>
                      <span>Median range</span>
                      <span>$100</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom savings section */}
              <div className="bg-gradient-to-r from-teal-500 to-teal-600 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                      <TrendingDown className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-teal-100 text-sm">Potential Monthly Savings</p>
                      <p className="text-2xl font-bold text-white">~$26/month</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-teal-100 text-sm">Per Year</p>
                    <p className="text-xl font-semibold text-white">$312</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 top-8 -right-8 w-full h-full bg-teal-100/30 rounded-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
