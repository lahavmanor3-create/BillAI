import React, { useState, useEffect } from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Try it out with one bill comparison',
    features: [
      '1 bill comparison',
      'Basic savings estimate',
      'Area median data'
    ],
    cta: 'Get Started',
    highlighted: false
  },
  {
    name: 'Pro',
    originalPrice: '$15',
    price: '$10',
    period: '/month',
    description: 'Unlimited comparisons and actionable insights',
    features: [
      'Unlimited bill comparisons',
      'Price increase alerts',
      'Negotiation scripts',
      'Historical tracking',
      'Priority support'
    ],
    cta: 'Start Saving',
    highlighted: true
  }
];

export default function PricingSection() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const authenticated = await base44.auth.isAuthenticated();
    setIsAuthenticated(authenticated);
  };

  const handleGetStarted = () => {
    if (isAuthenticated) {
      window.location.href = createPageUrl('Dashboard');
    } else {
      base44.auth.redirectToLogin(createPageUrl('Dashboard'));
    }
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight">
            Simple Pricing
          </h2>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            Most users save more than the subscription costs in their first month.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl ${
                plan.highlighted
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-medium bg-teal-500 text-white">
                    <Sparkles className="w-3.5 h-3.5" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className={`text-xl font-semibold ${plan.highlighted ? 'text-white' : 'text-slate-900'}`}>
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-2">
                  {plan.originalPrice && (
                    <span className={`text-3xl font-bold line-through ${plan.highlighted ? 'text-slate-600' : 'text-slate-400'}`}>
                      {plan.originalPrice}
                    </span>
                  )}
                  <span className={`text-5xl font-bold ${plan.highlighted ? 'text-white' : 'text-slate-900'}`}>
                    {plan.price}
                  </span>
                  <span className={plan.highlighted ? 'text-slate-400' : 'text-slate-500'}>
                    {plan.period}
                  </span>
                </div>
                <p className={`mt-3 ${plan.highlighted ? 'text-slate-400' : 'text-slate-600'}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      plan.highlighted ? 'bg-teal-500/20' : 'bg-teal-50'
                    }`}>
                      <Check className={`w-3 h-3 ${plan.highlighted ? 'text-teal-400' : 'text-teal-600'}`} />
                    </div>
                    <span className={plan.highlighted ? 'text-slate-300' : 'text-slate-700'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                size="lg"
                className={`w-full py-6 rounded-xl text-base font-medium ${
                  plan.highlighted
                    ? 'bg-white text-slate-900 hover:bg-slate-100'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
                onClick={() => {
                  if (plan.highlighted) {
                    window.location.href = '/Checkout';
                  } else {
                    handleGetStarted();
                  }
                }}
              >
                {plan.cta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
