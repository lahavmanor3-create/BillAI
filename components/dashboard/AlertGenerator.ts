// Generate smart alerts based on bill data without AI
export function generateAlertsForBill(bill: any, comparison: any) {
  const alerts: any[] = [];
  const today = new Date();

  // Alert 1: High overpayment
  if (comparison && comparison.potential_savings > 10) {
    alerts.push({
      bill_id: bill.id,
      alert_type: 'better_deal',
      title: `Save $${comparison.potential_savings.toFixed(0)}/mo on ${bill.vendor}`,
      message: `Your ${bill.category} bill is $${comparison.potential_savings.toFixed(0)}/month higher than typical rates in your area. Consider negotiating or switching providers.`,
      potential_savings: comparison.potential_savings,
      severity: comparison.potential_savings > 25 ? 'high' : 'medium',
      is_read: false,
      action_taken: false
    });
  }

  // Alert 2: Promotional period ending soon
  if (bill.promotional_end_date) {
    const promoEndDate = new Date(bill.promotional_end_date);
    const daysUntilEnd = Math.ceil((promoEndDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (daysUntilEnd > 0 && daysUntilEnd <= 60) {
      alerts.push({
        bill_id: bill.id,
        alert_type: 'contract_ending',
        title: `Promotional rate ending soon for ${bill.vendor}`,
        message: `Your promotional pricing ends in ${daysUntilEnd} days. Contact ${bill.vendor} to negotiate a new rate or consider switching.`,
        potential_savings: comparison ? comparison.potential_savings : 0,
        severity: daysUntilEnd <= 30 ? 'high' : 'medium',
        is_read: false,
        action_taken: false
      });
    }
  }

  // Alert 3: Contract ending (if contract exists)
  if (bill.contract_length > 0 && bill.billing_date) {
    const billDate = new Date(bill.billing_date);
    const contractEndDate = new Date(billDate);
    contractEndDate.setMonth(contractEndDate.getMonth() + bill.contract_length);

    const daysUntilContractEnd = Math.ceil((contractEndDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (daysUntilContractEnd > 0 && daysUntilContractEnd <= 90) {
      alerts.push({
        bill_id: bill.id,
        alert_type: 'contract_ending',
        title: `Contract ending soon with ${bill.vendor}`,
        message: `Your ${bill.contract_length}-month contract ends in ${daysUntilContractEnd} days. Great time to renegotiate or switch providers without penalties.`,
        potential_savings: comparison ? comparison.potential_savings : 0,
        severity: daysUntilContractEnd <= 30 ? 'high' : 'low',
        is_read: false,
        action_taken: false
      });
    }
  }

  // Alert 4: Very high percentile (top 20%)
  if (comparison && comparison.percentile >= 80) {
    alerts.push({
      bill_id: bill.id,
      alert_type: 'price_increase',
      title: `You're paying more than 80% of users for ${bill.category}`,
      message: `Your ${bill.vendor} bill is in the top 20% most expensive for ${bill.category} services in your area. Immediate action recommended.`,
      potential_savings: comparison.potential_savings,
      severity: 'high',
      is_read: false,
      action_taken: false
    });
  }

  return alerts;
}
