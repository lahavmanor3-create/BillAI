import React from 'react';
import { Upload, Users, MessageSquareText } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: Upload,
    step: '01',
    title: 'Enter Your Bill',
    description: 'Manually enter your bill details including provider, amount, and location. Your information is kept private and secure.'
  },
  {
    icon: Users,
    step: '02',
    title: 'Compare Anonymously',
    description: 'We match you with anonymized users in your area with similar situations. See where you stand against real median prices.'
  },
  {
    icon: MessageSquareText,
    step: '03',
    title: 'Get Actionable Results',
    description: 'Receive cheaper alternatives and exact negotiation scripts. Know precisely what to say to lower your bill.'
  }
];

export default function HowItWorksSection() {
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
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight">
            How It Works
          </h2>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            Three simple steps to stop overpaying
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="p-8 rounded-2xl bg-slate-50/50 border border-slate-100 hover:border-slate-200 transition-all hover:shadow-lg hover:shadow-slate-100">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-teal-50 flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                    <step.icon className="w-6 h-6 text-teal-600" />
                  </div>
                  <span className="text-5xl font-bold text-slate-100 group-hover:text-slate-200 transition-colors">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {step.title}
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8 w-12 lg:w-16">
                  <div className="border-t-2 border-dashed border-slate-200" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
