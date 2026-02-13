import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Header from '@/components/marketing/Header';
import Footer from '@/components/marketing/Footer';
import Section from '@/components/marketing/Section';
import PricingCard from '@/components/marketing/PricingCard';
import { Check } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <Section className="pt-32 pb-16 sm:pt-40">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Most users save more than the subscription costs in their first month
          </p>
        </div>
      </Section>

      {/* Pricing Cards */}
      <Section>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <PricingCard
              name="Free"
              price="$0"
              description="Try BillAI with one bill comparison"
              features={[
                '1 bill comparison',
                'Basic savings analysis',
                'Area-based comparison',
                'Secure and private',
              ]}
              cta="Get Started Free"
            />
            <PricingCard
              name="Pro"
              price="$5"
              period="month"
              description="Full access to all features"
              features={[
                'Unlimited bill comparisons',
                'Price increase alerts',
                'Negotiation scripts',
                'Priority support',
                'Annual savings report',
              ]}
              cta="Start Saving Now"
              highlighted
            />
          </div>

          {/* Value Proposition */}
          <div className="bg-gray-50 rounded-lg p-8 md:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Pay $5/month. Save $50+/month.
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              The average BillAI user discovers they&apos;re overpaying by $73/month across all their bills. That&apos;s $876/year in savings.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-12 text-left">
              <div>
                <p className="text-sm text-gray-600 mb-1">Average Monthly Savings</p>
                <p className="text-4xl font-bold text-green-600">$73</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Monthly Investment</p>
                <p className="text-4xl font-bold text-gray-900">$5</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Net Benefit</p>
                <p className="text-4xl font-bold text-green-600">$68</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
            Frequently Asked Questions
          </h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Can I cancel anytime?
              </h3>
              <p className="text-gray-600">
                Yes. You can cancel your Pro subscription at any time. No questions asked, no cancellation fees.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                What if I don&apos;t find any savings?
              </h3>
              <p className="text-gray-600">
                That means you&apos;re already getting a great deal. While most users discover savings opportunities, knowing you&apos;re paying fair market rates is valuable too.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                How do negotiation scripts work?
              </h3>
              <p className="text-gray-600">
                We provide you with proven, word-for-word scripts based on your specific situation. You can use them when calling your provider to request a better rate. Many providers will match competitor pricing when asked.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Is my data secure?
              </h3>
              <p className="text-gray-600">
                Absolutely. We use bank-level encryption and never sell your data. All comparisons use anonymized data, and we only have read-only access to your accounts.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                What bills can I compare?
              </h3>
              <p className="text-gray-600">
                We support internet, phone, streaming services, auto insurance, renters insurance, health insurance, and more. If you have a recurring bill, we can probably help you analyze it.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Do you automatically negotiate for me?
              </h3>
              <p className="text-gray-600">
                Not yet. Right now, we provide you with the data and scripts you need to negotiate yourself. Automatic negotiation is on our roadmap.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Start saving today
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Try BillAI free. Upgrade only if you find savings.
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
