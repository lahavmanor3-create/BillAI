import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export default function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  highlighted = false,
}: PricingCardProps) {
  return (
    <div
      className={cn(
        'relative flex flex-col p-8 bg-white rounded-lg border transition-all',
        highlighted
          ? 'border-gray-900 shadow-lg scale-105'
          : 'border-gray-200 hover:border-gray-300'
      )}
    >
      {highlighted && (
        <div className="absolute -top-4 left-0 right-0 flex justify-center">
          <span className="px-4 py-1 text-xs font-semibold bg-gray-900 text-white rounded-full">
            Most Popular
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
        <div className="flex items-baseline mb-2">
          <span className="text-4xl font-bold text-gray-900">{price}</span>
          {period && <span className="text-gray-600 ml-2">/{period}</span>}
        </div>
        <p className="text-sm text-gray-600">{description}</p>
      </div>

      <ul className="space-y-3 mb-8 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Check className="w-5 h-5 text-gray-900 mr-3 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>

      <Link href="/dashboard" className="w-full">
        <Button
          className={cn(
            'w-full',
            highlighted
              ? 'bg-gray-900 hover:bg-gray-800'
              : 'bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-900'
          )}
        >
          {cta}
        </Button>
      </Link>
    </div>
  );
}
