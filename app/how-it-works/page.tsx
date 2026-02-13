import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Header from '@/components/marketing/Header';
import Footer from '@/components/marketing/Footer';
import Section from '@/components/marketing/Section';
import FeatureCard from '@/components/marketing/FeatureCard';
import { Upload, Database, Users, BarChart3, MessageSquare, TrendingDown, Shield, Zap } from 'lucide-react';

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <Section className="pt-32 pb-16 sm:pt-40">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            How BillAI Works
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We use anonymized comparison data to show you exactly where you stand and how much you could save.
          </p>
        </div>
      </Section>

      {/* Main Process */}
      <Section className="bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
            Three simple steps
          </h2>

          <div className="space-y-16">
            {/* Step 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-900 text-white rounded-lg text-xl font-bold mb-6">
                  1
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Upload your bill or connect your account
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  You can upload a PDF bill, take a photo, or connect your bank account for automatic tracking. We support all major bill types.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Internet and cable bills</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Phone and mobile plans</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Streaming subscriptions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Insurance (auto, renters, health)</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-8 rounded-lg border border-gray-200">
                <div className="flex flex-col items-center justify-center space-y-4 py-12">
                  <Upload className="w-16 h-16 text-gray-400" />
                  <p className="text-gray-600 font-medium">Drag and drop your bill</p>
                  <p className="text-sm text-gray-500">or connect your account</p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="md:order-2">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-900 text-white rounded-lg text-xl font-bold mb-6">
                  2
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  We compare it to people like you
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  Our system analyzes your bill and compares it to thousands of anonymized users with similar profiles.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Same geographic area</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Similar usage patterns</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Comparable service tiers</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Real median pricing data</span>
                  </li>
                </ul>
              </div>
              <div className="md:order-1 bg-white p-8 rounded-lg border border-gray-200">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">Your location</span>
                    <Database className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">Usage patterns</span>
                    <BarChart3 className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">Similar users</span>
                    <Users className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex items-center justify-center py-4">
                    <Zap className="w-8 h-8 text-gray-900" />
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg text-center">
                    <p className="text-sm text-green-900 font-medium">Comparison complete</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-900 text-white rounded-lg text-xl font-bold mb-6">
                  3
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Get actionable insights and scripts
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  We show you exactly how much you could save and provide word-for-word negotiation scripts to help you lower your bills.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Clear savings breakdown</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Cheaper alternatives in your area</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Negotiation scripts you can use right away</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span className="text-gray-600">Alerts when prices increase</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-8 rounded-lg border border-gray-200">
                <div className="space-y-4">
                  <div className="p-4 border-l-4 border-green-500 bg-green-50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-green-900">Potential Savings</span>
                      <TrendingDown className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-2xl font-bold text-green-600">$26/month</p>
                    <p className="text-xs text-green-700 mt-1">$312/year</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <MessageSquare className="w-6 h-6 text-gray-600 mb-2" />
                    <p className="text-sm font-medium text-gray-900 mb-2">Negotiation Script</p>
                    <p className="text-xs text-gray-600">
                      &ldquo;I&apos;ve been a loyal customer for [X] years, but I&apos;ve noticed similar plans in my area are priced at...&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* How We Protect Your Data */}
      <Section>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
            How we protect your data
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Shield}
              title="Anonymized comparisons"
              description="Your data is anonymized before any comparison. No one can trace the data back to you, and we never share personally identifiable information."
            />
            <FeatureCard
              icon={Database}
              title="Secure encryption"
              description="All data is encrypted in transit and at rest using bank-level security protocols. We use the same technology that protects your online banking."
            />
            <FeatureCard
              icon={Users}
              title="Aggregated insights only"
              description="We only use your data to generate personalized insights for you. Your information is never sold or shared with third parties."
            />
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Ready to stop overpaying?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            See if you&apos;re overpaying in under 60 seconds
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-lg px-10 py-6 h-auto">
              Check My Bills
            </Button>
          </Link>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
