import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Header from '@/components/marketing/Header';
import Footer from '@/components/marketing/Footer';
import Section from '@/components/marketing/Section';
import FeatureCard from '@/components/marketing/FeatureCard';
import ComparisonCard from '@/components/marketing/ComparisonCard';
import PricingCard from '@/components/marketing/PricingCard';
import { Upload, Users, MessageSquare, Shield, FileText, BarChart3, Check } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <Section className="pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            You&apos;re Probably Overpaying.<br />We Prove It.
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Upload a bill or connect your account. We compare it to people like you and show how much you could save.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-lg px-8 py-6 h-auto">
                Check My Bills
              </Button>
            </Link>
            <Link href="/how-it-works">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto border-2 border-gray-900 text-gray-900 hover:bg-gray-50">
                See How It Works
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* How It Works */}
      <Section className="bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
            See if you&apos;re overpaying in under 60 seconds
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <FeatureCard
              icon={Upload}
              title="1. Upload a bill or connect"
              description="Upload a bill or connect your bank (secure & read-only). We support internet, phone, streaming, insurance, and more."
            />
            <FeatureCard
              icon={Users}
              title="2. We compare it"
              description="We compare it to anonymized users in your area with similar situations and usage patterns."
            />
            <FeatureCard
              icon={MessageSquare}
              title="3. Get cheaper options"
              description="Get cheaper options and exact negotiation scripts to lower your bill immediately."
            />
          </div>
        </div>
      </Section>

      {/* Example Comparison */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            Compare your bills to people like you
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12">
            See exactly where you stand and how much you could save
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ComparisonCard
              billType="Internet"
              yourAmount={92}
              typicalMin={55}
              typicalMax={70}
              potentialSavings={26}
            />
            <ComparisonCard
              billType="Phone"
              yourAmount={78}
              typicalMin={45}
              typicalMax={60}
              potentialSavings={20}
            />
          </div>
        </div>
      </Section>

      {/* Why BillAI */}
      <Section className="bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
            Why BillAI
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No budgeting</h3>
              <p className="text-sm text-gray-600">No spreadsheets or complex tracking required</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No spreadsheets</h3>
              <p className="text-sm text-gray-600">Everything is automated and simple</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No guilt</h3>
              <p className="text-sm text-gray-600">Just facts about your spending</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Just proof</h3>
              <p className="text-sm text-gray-600">Clear evidence and action steps</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Trust & Privacy */}
      <Section>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
            Your data is safe with us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <FeatureCard
              icon={Shield}
              title="Bank-level encryption"
              description="Your data is encrypted with industry-standard security protocols"
            />
            <FeatureCard
              icon={Users}
              title="Data anonymized"
              description="All comparisons use anonymized data that can't be traced back to you"
            />
            <FeatureCard
              icon={FileText}
              title="Read-only access"
              description="We only read your data. We never move or modify anything"
            />
            <FeatureCard
              icon={BarChart3}
              title="Never sell data"
              description="We make money from subscriptions, not selling your information"
            />
          </div>
        </div>
      </Section>

      {/* Pricing */}
      <Section className="bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-gray-600 text-center mb-16">
            Most users save more than the subscription costs
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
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
        </div>
      </Section>

      {/* Final CTA */}
      <Section>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Stop Guessing. Start Paying Less.
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Join thousands of people who have discovered they&apos;re overpaying and taken action.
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
