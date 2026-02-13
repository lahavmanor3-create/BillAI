import { TrendingDown } from 'lucide-react';

interface ComparisonCardProps {
  billType: string;
  yourAmount: number;
  typicalMin: number;
  typicalMax: number;
  potentialSavings: number;
}

export default function ComparisonCard({
  billType,
  yourAmount,
  typicalMin,
  typicalMax,
  potentialSavings,
}: ComparisonCardProps) {
  const isOverpaying = yourAmount > typicalMax;

  return (
    <div className="p-6 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">Your {billType} Bill</p>
          <p className="text-3xl font-bold text-gray-900">${yourAmount}</p>
        </div>
        {isOverpaying && (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-orange-50 rounded-full">
            <TrendingDown className="w-4 h-4 text-orange-600" />
            <span className="text-xs font-medium text-orange-600">Above average</span>
          </div>
        )}
      </div>

      <div className="mb-4 pb-4 border-b border-gray-200">
        <p className="text-sm text-gray-600 mb-2">Typical Range in Your Area</p>
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-gray-700">${typicalMin}</span>
          <div className="flex-grow h-2 bg-gray-100 rounded-full relative">
            <div className="absolute inset-0 bg-gray-300 rounded-full" style={{ width: '100%' }} />
            {isOverpaying && (
              <div
                className="absolute right-0 w-2 h-2 bg-orange-500 rounded-full -top-0 transform translate-x-1"
                style={{ right: '0%' }}
              />
            )}
          </div>
          <span className="text-lg font-semibold text-gray-700">${typicalMax}</span>
        </div>
      </div>

      {isOverpaying && (
        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
          <p className="text-sm font-medium text-green-900">You could save</p>
          <p className="text-xl font-bold text-green-600">~${potentialSavings}/mo</p>
        </div>
      )}

      <p className="text-xs text-gray-500 mt-3 text-center">Example comparison (mock data)</p>
    </div>
  );
}
