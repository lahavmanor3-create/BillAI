import React from 'react';
import { Shield, Lock, Eye, FileCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const trustItems = [
  {
    icon: Eye,
    title: 'Read-Only Access',
    description: 'We can only view your bills. We can never move money or make changes.'
  },
  {
    icon: Shield,
    title: 'Anonymized Data',
    description: 'Your data is stripped of identifying info before any comparisons are made.'
  },
  {
    icon: FileCheck,
    title: 'Never Sold',
    description: 'We will never sell your data. Period. Our business model is subscriptions, not ads.'
  }
];

export default function TrustSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-100 mb-6">
            <Shield className="w-8 h-8 text-slate-700" />
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight">
            Your Trust, Protected
          </h2>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            We take security seriously. Here's exactly how we protect you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {trustItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all hover:shadow-lg group"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-5 group-hover:border-teal-200 group-hover:bg-teal-50 transition-colors">
                <item.icon className="w-5 h-5 text-slate-600 group-hover:text-teal-600 transition-colors" />
              </div>

              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {item.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
