import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Search, Filter, Star, TrendingDown, X, Check, DollarSign, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProviderDetailsModal from './ProviderDetailsModal';

interface Provider {
  provider: string;
  price: number;
  features: string;
  rating: number;
  contract: number;
  speed?: string;
  dataCap?: string;
  network?: string;
  equipment?: string;
  url?: string;
}

const PROVIDERS_DATABASE: Record<string, Record<string, Provider[]>> = {
  internet: {
    rural: [
      { provider: 'HughesNet', price: 65, speed: '25 Mbps', dataCap: '50 GB', contract: 24, rating: 3.2, features: 'Satellite internet, nationwide coverage', url: 'https://www.hughesnet.com' },
      { provider: 'Viasat', price: 70, speed: '30 Mbps', dataCap: '150 GB', contract: 24, rating: 3.5, features: 'Satellite internet, unlimited data (de-prioritized after cap)', url: 'https://www.viasat.com' },
      { provider: 'T-Mobile Home Internet', price: 50, speed: '100 Mbps', dataCap: 'Unlimited', contract: 0, rating: 4.2, features: '5G home internet, no contracts', url: 'https://www.t-mobile.com/home-internet' },
      { provider: 'Verizon 5G Home', price: 60, speed: '300 Mbps', dataCap: 'Unlimited', contract: 0, rating: 4.3, features: '5G home internet, router included', url: 'https://www.verizon.com/home/5g-home-internet' },
      { provider: 'AT&T Fixed Wireless', price: 55, speed: '50 Mbps', dataCap: '350 GB', contract: 12, rating: 3.8, features: 'Fixed wireless, rural availability', url: 'https://www.att.com/internet/fixed-wireless' }
    ],
    suburban: [
      { provider: 'Xfinity', price: 55, speed: '300 Mbps', dataCap: '1.2 TB', contract: 12, rating: 3.9, features: 'Cable internet, widely available', url: 'https://www.xfinity.com/learn/internet-service' },
      { provider: 'Spectrum', price: 50, speed: '500 Mbps', dataCap: 'Unlimited', contract: 0, rating: 4.0, features: 'No contracts, no data caps', url: 'https://www.spectrum.com/internet' },
      { provider: 'AT&T Fiber', price: 55, speed: '300 Mbps', dataCap: 'Unlimited', contract: 12, rating: 4.3, features: 'Fiber optic, symmetrical speeds', url: 'https://www.att.com/internet/fiber' },
      { provider: 'Verizon Fios', price: 65, speed: '500 Mbps', dataCap: 'Unlimited', contract: 0, rating: 4.5, features: 'Fiber optic, no contracts', url: 'https://www.verizon.com/fios/home' },
      { provider: 'Cox', price: 60, speed: '250 Mbps', dataCap: '1.25 TB', contract: 12, rating: 3.7, features: 'Cable internet, bundle discounts', url: 'https://www.cox.com/residential/internet.html' },
      { provider: 'T-Mobile Home Internet', price: 50, speed: '100 Mbps', dataCap: 'Unlimited', contract: 0, rating: 4.2, features: '5G home internet, no contracts', url: 'https://www.t-mobile.com/home-internet' }
    ],
    urban: [
      { provider: 'Google Fiber', price: 70, speed: '1 Gbps', dataCap: 'Unlimited', contract: 0, rating: 4.7, features: 'Fiber optic, no contracts, symmetrical', url: 'https://fiber.google.com' },
      { provider: 'Verizon Fios', price: 65, speed: '500 Mbps', dataCap: 'Unlimited', contract: 0, rating: 4.5, features: 'Fiber optic, reliable service', url: 'https://www.verizon.com/fios/home' },
      { provider: 'AT&T Fiber', price: 55, speed: '300 Mbps', dataCap: 'Unlimited', contract: 12, rating: 4.3, features: 'Fiber optic, wide coverage', url: 'https://www.att.com/internet/fiber' },
      { provider: 'Xfinity', price: 70, speed: '800 Mbps', dataCap: '1.2 TB', contract: 12, rating: 3.9, features: 'Cable internet, fast speeds', url: 'https://www.xfinity.com/learn/internet-service' },
      { provider: 'Spectrum', price: 75, speed: '1 Gbps', dataCap: 'Unlimited', contract: 0, rating: 4.0, features: 'No contracts, no data caps', url: 'https://www.spectrum.com/internet' },
      { provider: 'RCN', price: 60, speed: '500 Mbps', dataCap: 'Unlimited', contract: 12, rating: 4.1, features: 'Regional provider, competitive pricing', url: 'https://www.rcn.com/internet' },
      { provider: 'Optimum', price: 65, speed: '500 Mbps', dataCap: 'Unlimited', contract: 0, rating: 3.8, features: 'Fiber and cable available', url: 'https://www.optimum.com/internet' }
    ]
  },
  phone: {
    all: [
      { provider: 'Mint Mobile', price: 30, features: 'Unlimited talk/text, 15GB data', contract: 0, rating: 4.4, network: 'T-Mobile', url: 'https://www.mintmobile.com' },
      { provider: 'Visible', price: 40, features: 'Unlimited everything', contract: 0, rating: 4.2, network: 'Verizon', url: 'https://www.visible.com' },
      { provider: 'Cricket Wireless', price: 55, features: 'Unlimited data', contract: 0, rating: 4.0, network: 'AT&T', url: 'https://www.cricketwireless.com' },
      { provider: 'Metro by T-Mobile', price: 50, features: 'Unlimited data', contract: 0, rating: 3.9, network: 'T-Mobile', url: 'https://www.metrobyt-mobile.com' },
      { provider: 'Google Fi', price: 60, features: 'Flexible data, international', contract: 0, rating: 4.3, network: 'Multi-carrier', url: 'https://fi.google.com' },
      { provider: 'Boost Mobile', price: 50, features: 'Unlimited data', contract: 0, rating: 3.7, network: 'T-Mobile/AT&T', url: 'https://www.boostmobile.com' },
      { provider: 'US Mobile', price: 45, features: 'Unlimited premium data', contract: 0, rating: 4.5, network: 'Verizon/T-Mobile', url: 'https://www.usmobile.com' }
    ]
  },
  cable: {
    rural: [
      { provider: 'DISH Network', price: 85, features: '190+ channels', contract: 24, rating: 3.4, equipment: '$10/mo DVR', url: 'https://www.dish.com' },
      { provider: 'DIRECTV', price: 75, features: '160+ channels', contract: 24, rating: 3.6, equipment: '$15/mo DVR', url: 'https://www.directv.com' },
      { provider: 'YouTube TV', price: 73, features: '100+ channels, unlimited DVR', contract: 0, rating: 4.5, equipment: 'Included', url: 'https://tv.youtube.com' },
      { provider: 'Hulu + Live TV', price: 70, features: '85+ channels, DVR', contract: 0, rating: 4.2, equipment: 'Included', url: 'https://www.hulu.com/live-tv' }
    ],
    suburban: [
      { provider: 'Xfinity TV', price: 90, features: '125+ channels', contract: 12, rating: 3.7, equipment: '$10/mo DVR', url: 'https://www.xfinity.com/learn/tv' },
      { provider: 'Spectrum TV', price: 85, features: '175+ channels', contract: 0, rating: 3.9, equipment: '$20/mo DVR', url: 'https://www.spectrum.com/cable-tv' },
      { provider: 'YouTube TV', price: 73, features: '100+ channels, unlimited DVR', contract: 0, rating: 4.5, equipment: 'Included', url: 'https://tv.youtube.com' },
      { provider: 'Hulu + Live TV', price: 70, features: '85+ channels, DVR', contract: 0, rating: 4.2, equipment: 'Included', url: 'https://www.hulu.com/live-tv' },
      { provider: 'FuboTV', price: 75, features: '180+ channels, sports focus', contract: 0, rating: 4.1, equipment: 'Included', url: 'https://www.fubo.tv' }
    ],
    urban: [
      { provider: 'Verizon Fios TV', price: 95, features: '425+ channels', contract: 12, rating: 4.3, equipment: '$12/mo DVR', url: 'https://www.verizon.com/fios/tv' },
      { provider: 'Xfinity TV', price: 100, features: '185+ channels', contract: 12, rating: 3.7, equipment: '$10/mo DVR', url: 'https://www.xfinity.com/learn/tv' },
      { provider: 'YouTube TV', price: 73, features: '100+ channels, unlimited DVR', contract: 0, rating: 4.5, equipment: 'Included', url: 'https://tv.youtube.com' },
      { provider: 'Hulu + Live TV', price: 70, features: '85+ channels, DVR', contract: 0, rating: 4.2, equipment: 'Included', url: 'https://www.hulu.com/live-tv' },
      { provider: 'Sling TV', price: 40, features: '40+ channels, customizable', contract: 0, rating: 3.9, equipment: 'Included', url: 'https://www.sling.com' }
    ]
  }
};

interface ProviderComparisonProps {
  category?: string;
  regionType?: string;
  currentBill?: any;
}

export default function ProviderComparison({ category, regionType, currentBill }: ProviderComparisonProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [minRating, setMinRating] = useState(0);
  const [contractFilter, setContractFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Get providers based on category and region
  const getProviders = (): Provider[] => {
    if (!category || !PROVIDERS_DATABASE[category]) return [];

    const categoryData = PROVIDERS_DATABASE[category];
    if (category === 'phone') {
      return categoryData.all || [];
    }
    return categoryData[regionType || 'suburban'] || categoryData.suburban || [];
  };

  const providers = getProviders();

  // Filter providers
  const filteredProviders = providers.filter(provider => {
    const matchesSearch = provider.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         provider.features.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = provider.price >= priceRange[0] && provider.price <= priceRange[1];
    const matchesRating = provider.rating >= minRating;
    const matchesContract = contractFilter === 'all' ||
                           (contractFilter === 'no-contract' && provider.contract === 0) ||
                           (contractFilter === 'contract' && provider.contract > 0);

    return matchesSearch && matchesPrice && matchesRating && matchesContract;
  });

  // Sort by best value (lowest price with highest rating)
  const sortedProviders = [...filteredProviders].sort((a, b) => {
    const scoreA = a.rating / a.price;
    const scoreB = b.rating / b.price;
    return scoreB - scoreA;
  });

  if (!category || providers.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="capitalize">Compare {category} Providers</CardTitle>
            <p className="text-sm text-slate-500 mt-1">
              {regionType ? `Typical options in ${regionType} areas` : 'Available providers'}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <Filter className="w-4 h-4" />
            {showFilters ? 'Hide' : 'Show'} Filters
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search providers or features..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4 border-t pt-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Price Range: ${priceRange[0]} - ${priceRange[1]}</Label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    min={0}
                    max={200}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Minimum Rating</Label>
                  <Select value={minRating.toString()} onValueChange={(v) => setMinRating(parseFloat(v))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Any rating</SelectItem>
                      <SelectItem value="3.5">3.5+ stars</SelectItem>
                      <SelectItem value="4.0">4.0+ stars</SelectItem>
                      <SelectItem value="4.5">4.5+ stars</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Contract Terms</Label>
                  <Select value={contractFilter} onValueChange={setContractFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All providers</SelectItem>
                      <SelectItem value="no-contract">No contract only</SelectItem>
                      <SelectItem value="contract">Contract required</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setPriceRange([0, 200]);
                  setMinRating(0);
                  setContractFilter('all');
                  setSearchQuery('');
                }}
                className="w-full"
              >
                <X className="w-4 h-4 mr-2" />
                Clear All Filters
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <div className="space-y-3">
          <p className="text-sm text-slate-600">
            Showing {sortedProviders.length} provider{sortedProviders.length !== 1 ? 's' : ''}
          </p>

          <AnimatePresence mode="popLayout">
            {sortedProviders.map((provider, index) => {
              const savings = currentBill ? currentBill.amount - provider.price : 0;
              const isCheaper = savings > 0;

              return (
                <motion.div
                  key={provider.provider}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className={`group cursor-pointer p-4 rounded-lg border transition-all ${
                    isCheaper
                      ? 'bg-green-50 border-green-200 hover:shadow-lg hover:border-green-400'
                      : 'bg-slate-50 border-slate-200 hover:shadow-md hover:border-teal-300'
                  }`}
                  onClick={() => {
                    setSelectedProvider(provider);
                    setShowModal(true);
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">{provider.provider}</h4>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          <span className="text-xs text-slate-600">{provider.rating}</span>
                        </div>
                        {provider.contract === 0 && (
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            No Contract
                          </Badge>
                        )}
                        {isCheaper && (
                          <Badge className="bg-green-100 text-green-700 border-green-200">
                            <TrendingDown className="w-3 h-3 mr-1" />
                            Save ${savings.toFixed(0)}/mo
                          </Badge>
                        )}
                      </div>

                      <p className="text-sm text-slate-700 mb-2">{provider.features}</p>

                      <div className="flex flex-wrap gap-3 text-xs text-slate-600">
                        {provider.speed && (
                          <span>Speed: <strong>{provider.speed}</strong></span>
                        )}
                        {provider.dataCap && (
                          <span>Data: <strong>{provider.dataCap}</strong></span>
                        )}
                        {provider.network && (
                          <span>Network: <strong>{provider.network}</strong></span>
                        )}
                        {provider.equipment && (
                          <span>Equipment: <strong>{provider.equipment}</strong></span>
                        )}
                        {provider.contract > 0 && (
                          <span>Contract: <strong>{provider.contract} months</strong></span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 mt-2 text-xs text-teal-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Search className="w-3 h-3" />
                        <span>View details</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-bold text-teal-600">
                        ${provider.price}
                      </div>
                      <div className="text-xs text-slate-500">per month</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {sortedProviders.length === 0 && (
            <div className="text-center py-8 text-slate-500">
              <p>No providers found matching your filters.</p>
              <Button
                variant="link"
                onClick={() => {
                  setPriceRange([0, 200]);
                  setMinRating(0);
                  setContractFilter('all');
                  setSearchQuery('');
                }}
                className="mt-2"
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>

        <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
          <p className="text-xs text-slate-600">
            <strong>Note:</strong> Prices and availability vary by location and are subject to change.
            Contact providers directly to verify current rates and service availability in your area.
          </p>
        </div>
      </CardContent>

      <ProviderDetailsModal
        provider={selectedProvider}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        currentBill={currentBill}
      />
    </Card>
  );
}
