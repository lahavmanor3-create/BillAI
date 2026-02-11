import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  TrendingDown,
  TrendingUp,
  Copy,
  ExternalLink,
  Check,
  ChevronRight,
  AlertCircle,
  Lightbulb,
  AlertTriangle,
  Info,
  CheckCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import ProviderDetailsModal from './ProviderDetailsModal';

interface ComparisonDetailsProps {
  comparison: any;
  bill: any;
}

export default function ComparisonDetails({ comparison, bill }: ComparisonDetailsProps) {
  const [copiedScript, setCopiedScript] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  if (!comparison) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500">Select a bill to view comparison details</p>
        </CardContent>
      </Card>
    );
  }

  const savingsPercentage = ((comparison.potential_savings / comparison.user_amount) * 100).toFixed(0);
  const isOverpaying = comparison.potential_savings > 5;
  const annualSavings = comparison.potential_savings * 12;

  const getQualitativeLabel = () => {
    const diff = comparison.user_amount - comparison.area_median;
    const diffPercent = (diff / comparison.area_median) * 100;

    if (diffPercent > 15) return { label: 'Above Typical', color: 'bg-red-100 text-red-700 border-red-200' };
    if (diffPercent < -15) return { label: 'Below Typical', color: 'bg-green-100 text-green-700 border-green-200' };
    return { label: 'Typical', color: 'bg-slate-100 text-slate-700 border-slate-200' };
  };

  const qualitative = getQualitativeLabel();

  const handleCopyScript = () => {
    navigator.clipboard.writeText(comparison.negotiation_script);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card className={`border-2 ${isOverpaying ? 'border-orange-200 bg-orange-50/30' : 'border-green-200 bg-green-50/30'}`}>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{bill?.vendor || comparison.vendor}</CardTitle>
              <p className="text-slate-500 mt-1 capitalize">{comparison.category}</p>
            </div>
            <Badge
              variant="secondary"
              className={`${isOverpaying ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'} px-3 py-1`}
            >
              {isOverpaying ? 'Overpaying' : 'Fair Price'}
            </Badge>
          </div>

          {/* Data Source Transparency - Only show if there's actual user data */}
          {comparison.data_source === 'regional' && comparison.sample_size > 0 && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-blue-800">
                  <p>Based on <strong>{comparison.sample_size} anonymized bills</strong> from your region.</p>
                </div>
              </div>
            </div>
          )}

          {comparison.data_source === 'local_zip' && comparison.sample_size > 0 && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-green-800">
                  <p>Based on <strong>{comparison.sample_size} anonymized bills</strong> from your ZIP code area.</p>
                </div>
              </div>
            </div>
          )}
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-slate-500 mb-1">Your Bill</p>
              <p className="text-3xl font-bold text-slate-900">${comparison.user_amount.toFixed(2)}</p>
              <Badge className={`mt-2 ${qualitative.color} border`}>
                {qualitative.label}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">
                {comparison.data_source === 'fallback' ? 'Typical Range' : 'Typical Price'}
              </p>
              <p className="text-3xl font-bold text-teal-600">
                {comparison.data_source === 'fallback'
                  ? `$${Math.round(comparison.area_min)}–$${Math.round(comparison.area_max)}`
                  : `$${comparison.area_median.toFixed(2)}`
                }
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {comparison.data_source === 'fallback' || comparison.data_source === 'regional'
                  ? 'regional estimate'
                  : 'local median'}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1">Potential Savings</p>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-green-600">
                  ${comparison.potential_savings.toFixed(2)}
                </p>
                {isOverpaying && (
                  <span className="text-sm text-slate-500">({savingsPercentage}%)</span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-1">${annualSavings.toFixed(0)}/year</p>
            </div>
          </div>

          {/* Price Distribution Bar */}
          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-slate-500">Price Distribution</span>
            </div>
            <div className="relative h-3 bg-slate-100 rounded-full overflow-hidden">
              {/* Median range highlight */}
              <div
                className="absolute h-full bg-gradient-to-r from-teal-400 to-teal-500"
                style={{
                  left: `${((comparison.area_median - 10 - comparison.area_min) / (comparison.area_max - comparison.area_min)) * 100}%`,
                  width: `${(20 / (comparison.area_max - comparison.area_min)) * 100}%`
                }}
              />
              {/* User position marker */}
              <div
                className="absolute top-1/2 -translate-y-1/2 w-1 h-5 bg-red-500 rounded-full shadow-lg"
                style={{
                  left: `${((comparison.user_amount - comparison.area_min) / (comparison.area_max - comparison.area_min)) * 100}%`
                }}
              />
            </div>
            <div className="flex justify-between mt-1 text-xs text-slate-500">
              <span>${comparison.area_min}</span>
              <span>Typical: ${comparison.area_median}</span>
              <span>${comparison.area_max}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cheaper Alternatives */}
      {comparison.cheaper_alternatives && comparison.cheaper_alternatives.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-teal-600" />
              <CardTitle>
                {comparison.data_source === 'fallback' ? 'Typically Available Alternatives' : 'Typical Alternatives in Your Area'}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {comparison.cheaper_alternatives
                .filter((alt: any) => alt.price < comparison.user_amount)
                .map((alt: any, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group cursor-pointer flex items-center justify-between p-4 rounded-lg bg-slate-50 border border-slate-100 hover:shadow-md hover:border-teal-300 hover:bg-teal-50/30 transition-all"
                    onClick={() => {
                      setSelectedProvider(alt);
                      setShowModal(true);
                    }}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h4 className="font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">{alt.provider}</h4>
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                          ~${(comparison.user_amount - alt.price).toFixed(0)}/mo savings
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 mt-1">{alt.features}</p>
                      <div className="flex items-center gap-1 mt-2 text-xs text-teal-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink className="w-3 h-3" />
                        <span>View plan details</span>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-2xl font-bold text-teal-600">~${alt.price}</p>
                      <p className="text-xs text-slate-500">typical price</p>
                    </div>
                  </motion.div>
                ))}
            </div>
            <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-xs text-slate-600">
                <strong>Note:</strong> Prices shown are typical estimates based on common plans.
                Actual pricing may vary by location, promotions, and plan details.
                Check availability and current rates with providers directly.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Negotiation Script */}
      {comparison.negotiation_script && (
        <Card className="border-2 border-teal-200 bg-teal-50/30">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center">
                  <ChevronRight className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <CardTitle>Negotiation Script</CardTitle>
                  <p className="text-sm text-slate-600">Use this when calling {bill?.vendor || comparison.vendor}</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyScript}
                className="gap-2"
              >
                {copiedScript ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-white rounded-lg border border-teal-100">
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                {comparison.negotiation_script}
              </p>
            </div>
            <div className="mt-4 p-3 bg-teal-100/50 rounded-lg">
              <p className="text-sm text-teal-800">
                <strong>Pro tip:</strong> Call during off-peak hours (Tuesday-Thursday, 10am-2pm) for better results.
                Be polite but firm, and don&apos;t be afraid to ask for a supervisor if needed.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Items */}
      <Card>
        <CardHeader>
          <CardTitle>Next Steps</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-teal-600">1</span>
              </div>
              <div>
                <p className="font-medium text-slate-900">Call your provider</p>
                <p className="text-sm text-slate-600">Use the negotiation script above</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-teal-600">2</span>
              </div>
              <div>
                <p className="font-medium text-slate-900">Research alternatives</p>
                <p className="text-sm text-slate-600">Check availability of cheaper providers in your area</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-teal-600">3</span>
              </div>
              <div>
                <p className="font-medium text-slate-900">Set a reminder</p>
                <p className="text-sm text-slate-600">Re-check prices in 3-6 months for better deals</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <ProviderDetailsModal
        provider={selectedProvider}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        currentBill={bill}
      />
    </div>
  );
}
