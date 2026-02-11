import React from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, CheckCircle } from 'lucide-react';
import { Provider } from './ProviderDatabase';

interface ProviderDetailsModalProps {
  provider: Provider | null;
  isOpen: boolean;
  onClose: () => void;
  currentBill?: any;
}

export default function ProviderDetailsModal({ provider, isOpen, onClose, currentBill }: ProviderDetailsModalProps) {
  if (!provider) return null;

  const monthlySavings = currentBill ? currentBill.amount - provider.price : 0;
  const annualSavings = monthlySavings * 12;

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-2xl">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-2xl">{provider.provider}</AlertDialogTitle>
          <AlertDialogDescription>
            Provider details and plan information
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="space-y-6">
          {/* Price Display */}
          <div className="flex items-center justify-between p-4 bg-teal-50 rounded-lg border border-teal-200">
            <div>
              <div className="text-sm text-teal-600 font-medium">Typical Price</div>
              <div className="text-3xl font-bold text-teal-700">~${provider.price}/mo</div>
            </div>
            {currentBill && monthlySavings > 0 && (
              <div className="text-right">
                <Badge className="bg-green-100 text-green-700 border-green-200">
                  Save ${monthlySavings.toFixed(0)}/mo
                </Badge>
                <div className="text-xs text-slate-500 mt-1">
                  ${annualSavings.toFixed(0)}/year
                </div>
              </div>
            )}
          </div>

          {/* Features */}
          <div className="space-y-2">
            <h4 className="font-semibold text-slate-900">Plan Features</h4>
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-700">{provider.features}</p>
            </div>
          </div>

          {/* Important Notes */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800 space-y-1">
                <p><strong>Note:</strong> Prices shown are typical estimates and may vary by:</p>
                <ul className="list-disc list-inside ml-2 space-y-0.5">
                  <li>Your specific location and availability</li>
                  <li>Current promotions and special offers</li>
                  <li>Plan customization and add-ons</li>
                  <li>Contract length and commitment terms</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CTA */}
          {provider.website && (
            <div className="space-y-3">
              <Button
                onClick={() => window.open(provider.website, '_blank')}
                className="w-full bg-teal-600 hover:bg-teal-700"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View Current Plans on {provider.provider}
              </Button>
              <p className="text-xs text-center text-slate-500">
                Check availability and current pricing in your area
              </p>
            </div>
          )}

          <Button variant="outline" onClick={onClose} className="w-full">
            Close
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
