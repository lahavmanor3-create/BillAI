import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Star, Check, DollarSign, Calendar, Zap, Wifi, Shield } from 'lucide-react';

interface Provider {
  name?: string;
  provider?: string;
  price: number;
  features: string;
  url?: string;
  speed?: string;
  dataCap?: string;
  network?: string;
  equipment?: string;
  contract?: number;
  rating?: number;
}

interface ProviderDetailsModalProps {
  provider: Provider | null;
  isOpen: boolean;
  onClose: () => void;
  currentBill?: any;
}

export default function ProviderDetailsModal({ provider, isOpen, onClose, currentBill }: ProviderDetailsModalProps) {
  if (!provider) return null;

  const savings = currentBill ? currentBill.amount - provider.price : 0;
  const annualSavings = savings * 12;
  const providerName = provider.name || provider.provider || 'Provider';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-3">
            {providerName}
            {provider.rating && (
              <div className="flex items-center gap-1 text-base font-normal">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-slate-600">{provider.rating}/5.0</span>
              </div>
            )}
          </DialogTitle>
          <DialogDescription>
            Complete plan details and pricing information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Pricing Overview */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-teal-50 to-teal-100/50 border border-teal-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-teal-700 mb-1">Monthly Price</p>
                <p className="text-4xl font-bold text-teal-900">${provider.price}</p>
                {savings > 0 && (
                  <p className="text-sm text-green-700 mt-2 font-medium">
                    Save ${savings.toFixed(0)}/month (${annualSavings.toFixed(0)}/year)
                  </p>
                )}
              </div>
              <div className="text-right">
                {provider.contract !== undefined && (
                  <Badge className={provider.contract === 0 ? 'bg-green-100 text-green-700 border-green-200' : 'bg-orange-100 text-orange-700 border-orange-200'}>
                    {provider.contract === 0 ? 'No Contract' : `${provider.contract}-month contract`}
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Plan Features */}
          <div>
            <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-teal-600" />
              Plan Features
            </h3>
            <div className="space-y-2">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-900">Service Details</p>
                  <p className="text-sm text-slate-600">{provider.features}</p>
                </div>
              </div>

              {provider.speed && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <Wifi className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-900">Speed</p>
                    <p className="text-sm text-slate-600">{provider.speed}</p>
                  </div>
                </div>
              )}

              {provider.dataCap && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <Shield className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-900">Data Allowance</p>
                    <p className="text-sm text-slate-600">{provider.dataCap}</p>
                  </div>
                </div>
              )}

              {provider.network && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <Check className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-900">Network</p>
                    <p className="text-sm text-slate-600">{provider.network}</p>
                  </div>
                </div>
              )}

              {provider.equipment && (
                <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <DollarSign className="w-5 h-5 text-slate-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-slate-900">Equipment Fees</p>
                    <p className="text-sm text-slate-600">{provider.equipment}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Contract Details */}
          {provider.contract !== undefined && (
            <div>
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal-600" />
                Contract & Terms
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  {provider.contract === 0 ? (
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                  ) : (
                    <Calendar className="w-5 h-5 text-orange-600 flex-shrink-0" />
                  )}
                  <p className="text-sm text-slate-700">
                    {provider.contract === 0
                      ? 'No long-term commitment required - cancel anytime'
                      : `${provider.contract}-month contract required`
                    }
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Important Notes */}
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-xs text-amber-800">
              <strong>Important:</strong> Prices, availability, and features vary by location.
              Contact the provider directly to confirm current rates, verify service availability in your area,
              and review all terms and conditions before signing up.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {provider.url && (
              <Button
                className="flex-1 bg-teal-600 hover:bg-teal-700"
                onClick={() => {
                  window.open(provider.url, '_blank');
                }}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Visit {providerName} Website
              </Button>
            )}
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
