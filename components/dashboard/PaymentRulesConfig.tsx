import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Zap, DollarSign, AlertTriangle, CreditCard } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface PaymentRules {
  auto_pay_below_amount: number | null;
  require_confirmation_above: number | null;
  pause_if_amount_increases_by: number | null;
  use_smart_account_selection: boolean;
  preferred_account_order: string[];
}

interface BankAccount {
  id: string;
  account_nickname: string;
  bank_name: string;
  account_last_four: string;
}

interface PaymentRulesConfigProps {
  rules: PaymentRules;
  bankAccounts?: BankAccount[];
  onSave: (rules: PaymentRules) => void;
}

export default function PaymentRulesConfig({ rules, bankAccounts, onSave }: PaymentRulesConfigProps) {
  const [localRules, setLocalRules] = useState<PaymentRules>(rules || {
    auto_pay_below_amount: null,
    require_confirmation_above: null,
    pause_if_amount_increases_by: 15,
    use_smart_account_selection: false,
    preferred_account_order: []
  });

  const handleSave = () => {
    onSave(localRules);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Payment Automation Rules
        </CardTitle>
        <CardDescription>
          Set up intelligent rules to automate payments based on conditions
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Auto-pay below threshold */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-green-600" />
              <Label>Auto-pay without confirmation if below</Label>
            </div>
            {localRules.auto_pay_below_amount && (
              <Badge variant="outline" className="text-green-600">Active</Badge>
            )}
          </div>
          <Input
            type="number"
            placeholder="e.g., 100"
            value={localRules.auto_pay_below_amount || ''}
            onChange={(e) => setLocalRules({
              ...localRules,
              auto_pay_below_amount: e.target.value ? parseFloat(e.target.value) : null
            })}
          />
          <p className="text-xs text-slate-500">
            Bills below this amount will be paid automatically without confirmation
          </p>
        </div>

        {/* Always confirm above threshold */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-600" />
              <Label>Always require confirmation if above</Label>
            </div>
            {localRules.require_confirmation_above && (
              <Badge variant="outline" className="text-orange-600">Active</Badge>
            )}
          </div>
          <Input
            type="number"
            placeholder="e.g., 500"
            value={localRules.require_confirmation_above || ''}
            onChange={(e) => setLocalRules({
              ...localRules,
              require_confirmation_above: e.target.value ? parseFloat(e.target.value) : null
            })}
          />
          <p className="text-xs text-slate-500">
            You'll always be asked to confirm payments above this amount
          </p>
        </div>

        {/* Pause if amount increases */}
        <div className="space-y-2">
          <Label>Pause automation if bill increases by (%)</Label>
          <Input
            type="number"
            placeholder="e.g., 15"
            value={localRules.pause_if_amount_increases_by || ''}
            onChange={(e) => setLocalRules({
              ...localRules,
              pause_if_amount_increases_by: e.target.value ? parseFloat(e.target.value) : null
            })}
          />
          <p className="text-xs text-slate-500">
            Automation will pause if bill amount increases by this percentage
          </p>
        </div>

        {/* Smart account selection */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-blue-600" />
                <Label>Smart Account Selection</Label>
              </div>
              <p className="text-xs text-slate-500">
                Automatically choose the best bank account based on balance and limits
              </p>
            </div>
            <Switch
              checked={localRules.use_smart_account_selection}
              onCheckedChange={(checked) => setLocalRules({
                ...localRules,
                use_smart_account_selection: checked
              })}
            />
          </div>

          {!localRules.use_smart_account_selection && bankAccounts && bankAccounts.length > 0 && (
            <div className="pl-6 space-y-2">
              <Label className="text-sm">Account Priority Order</Label>
              <p className="text-xs text-slate-500 mb-2">
                Select preferred accounts in order of priority
              </p>
              {bankAccounts.map((account, index) => (
                <div key={account.id} className="flex items-center gap-3">
                  <span className="text-sm font-medium text-slate-500 w-6">
                    {index + 1}.
                  </span>
                  <div className="flex-1 p-2 border rounded bg-slate-50">
                    <p className="text-sm font-medium">{account.account_nickname}</p>
                    <p className="text-xs text-slate-500">
                      {account.bank_name} ••••{account.account_last_four}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <Button onClick={handleSave} className="w-full">
          Save Rules
        </Button>
      </CardContent>
    </Card>
  );
}
