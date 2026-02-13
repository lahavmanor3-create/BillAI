import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Header from '@/components/marketing/Header';
import Footer from '@/components/marketing/Footer';
import Section from '@/components/marketing/Section';
import FeatureCard from '@/components/marketing/FeatureCard';
import { Shield, Lock, Eye, Database, UserX, FileText, Key, Server } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <Section className="pt-32 pb-16 sm:pt-40">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Your Privacy Matters
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We take security seriously. Here&apos;s exactly how we protect your data and what we do with it.
          </p>
        </div>
      </Section>

      {/* Core Principles */}
      <Section>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
            Our core principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={Shield}
              title="Bank-level security"
              description="We use the same 256-bit encryption that protects your online banking"
            />
            <FeatureCard
              icon={UserX}
              title="Never sell your data"
              description="We make money from subscriptions, not from selling your information"
            />
            <FeatureCard
              icon={Eye}
              title="Read-only access"
              description="We can only read your bills. We never move or modify anything"
            />
            <FeatureCard
              icon={Database}
              title="Anonymized comparisons"
              description="Your data is anonymized before any comparison is made"
            />
          </div>
        </div>
      </Section>

      {/* How We Handle Your Data */}
      <Section className="bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
            How we handle your data
          </h2>
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-12 h-12 bg-gray-900 rounded-lg">
                  <Lock className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  What we collect
                </h3>
                <p className="text-gray-600 mb-4">
                  We collect only the information necessary to provide our service:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>Bill amounts and service providers</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>Your general location (zip code level)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>Bill categories and service types</span>
                  </li>
                </ul>
                <p className="text-gray-600 mt-4">
                  We do not collect or store your social security number, full credit card details, or other sensitive personal identifiers.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-12 h-12 bg-gray-900 rounded-lg">
                  <Database className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  How we use it
                </h3>
                <p className="text-gray-600 mb-4">
                  Your data is used for one purpose: to show you how your bills compare to similar users.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>Generate personalized comparison insights</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>Alert you to price increases</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>Improve our median pricing database</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>Provide better negotiation recommendations</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-12 h-12 bg-gray-900 rounded-lg">
                  <UserX className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  How we anonymize it
                </h3>
                <p className="text-gray-600 mb-4">
                  Before your data is used for comparisons, we strip away all personally identifiable information:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>Names and account numbers are removed</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>Addresses are generalized to zip code regions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>Data is aggregated with thousands of other users</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>No individual user data can be reconstructed</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-12 h-12 bg-gray-900 rounded-lg">
                  <Shield className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Who we share it with
                </h3>
                <p className="text-gray-600 font-semibold mb-4">
                  We never sell your data. Period.
                </p>
                <p className="text-gray-600 mb-4">
                  We only share anonymized, aggregated data with:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-gray-900 mr-2">•</span>
                    <span>Nobody. We don&apos;t sell or share your data with third parties</span>
                  </li>
                </ul>
                <p className="text-gray-600 mt-4">
                  We may share data only when required by law or to protect our rights and the safety of our users.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Security Measures */}
      <Section>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
            How we protect your data
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={Key}
              title="256-bit encryption"
              description="All data is encrypted in transit using TLS and at rest using AES-256"
            />
            <FeatureCard
              icon={Server}
              title="Secure infrastructure"
              description="Our servers are hosted on enterprise-grade cloud infrastructure with 99.9% uptime"
            />
            <FeatureCard
              icon={Eye}
              title="Read-only API access"
              description="When you connect accounts, we only request read-only permission"
            />
            <FeatureCard
              icon={FileText}
              title="Regular audits"
              description="We conduct regular security audits and penetration testing"
            />
          </div>
        </div>
      </Section>

      {/* Your Rights */}
      <Section className="bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
            Your rights and control
          </h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Access your data
              </h3>
              <p className="text-gray-600">
                You can view, download, or export all of your data at any time from your dashboard.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Delete your data
              </h3>
              <p className="text-gray-600">
                You can delete your account and all associated data at any time. We&apos;ll permanently remove everything within 30 days.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Revoke access
              </h3>
              <p className="text-gray-600">
                You can disconnect any linked accounts at any time, and we&apos;ll immediately stop accessing that data.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Opt out of comparisons
              </h3>
              <p className="text-gray-600">
                While anonymized data helps make our service better for everyone, you can opt out of having your anonymized data included in our comparison database.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Questions about privacy?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            We&apos;re transparent about how we handle your data. If you have questions, we&apos;re here to help.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-lg px-10 py-6 h-auto">
                Get Started Securely
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
