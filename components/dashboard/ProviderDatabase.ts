// Static provider database for recommendations
export interface Provider {
  provider: string;
  price: number;
  features: string;
  website?: string;
}

const PROVIDER_DATABASE: Record<string, Record<string, Provider[]>> = {
  internet: {
    urban: [
      { provider: 'Xfinity', price: 50, features: '200 Mbps, no contract', website: 'https://xfinity.com' },
      { provider: 'AT&T Fiber', price: 55, features: '300 Mbps, 12-mo contract', website: 'https://att.com' },
      { provider: 'Verizon Fios', price: 60, features: '300 Mbps, no contract', website: 'https://verizon.com' },
      { provider: 'Spectrum', price: 50, features: '300 Mbps, no contract', website: 'https://spectrum.com' },
    ],
    suburban: [
      { provider: 'Xfinity', price: 55, features: '150 Mbps, no contract', website: 'https://xfinity.com' },
      { provider: 'AT&T', price: 50, features: '100 Mbps, 12-mo contract', website: 'https://att.com' },
      { provider: 'Spectrum', price: 50, features: '200 Mbps, no contract', website: 'https://spectrum.com' },
      { provider: 'Cox', price: 60, features: '150 Mbps, no contract', website: 'https://cox.com' },
    ],
    rural: [
      { provider: 'Hughesnet', price: 65, features: '25 Mbps satellite, 24-mo contract', website: 'https://hughesnet.com' },
      { provider: 'Viasat', price: 70, features: '30 Mbps satellite, 24-mo contract', website: 'https://viasat.com' },
      { provider: 'AT&T Fixed Wireless', price: 60, features: '25 Mbps, no contract', website: 'https://att.com' },
    ],
  },
  phone: {
    urban: [
      { provider: 'Mint Mobile', price: 30, features: 'Unlimited talk/text, 10GB data', website: 'https://mintmobile.com' },
      { provider: 'Visible', price: 40, features: 'Unlimited everything', website: 'https://visible.com' },
      { provider: 'T-Mobile Prepaid', price: 50, features: 'Unlimited everything', website: 'https://t-mobile.com' },
      { provider: 'Google Fi', price: 50, features: 'Flexible data, unlimited calls', website: 'https://fi.google.com' },
    ],
    suburban: [
      { provider: 'Mint Mobile', price: 30, features: 'Unlimited talk/text, 10GB data', website: 'https://mintmobile.com' },
      { provider: 'Cricket Wireless', price: 40, features: 'Unlimited talk/text, 10GB data', website: 'https://cricketwireless.com' },
      { provider: 'Metro by T-Mobile', price: 50, features: 'Unlimited everything', website: 'https://metrobyt-mobile.com' },
    ],
    rural: [
      { provider: 'US Mobile', price: 35, features: 'Customizable plans', website: 'https://usmobile.com' },
      { provider: 'Cricket Wireless', price: 40, features: 'Unlimited talk/text, 10GB data', website: 'https://cricketwireless.com' },
      { provider: 'AT&T Prepaid', price: 50, features: 'Unlimited talk/text, 15GB data', website: 'https://att.com' },
    ],
  },
  cable: {
    urban: [
      { provider: 'YouTube TV', price: 73, features: '100+ channels, unlimited DVR', website: 'https://tv.youtube.com' },
      { provider: 'Hulu + Live TV', price: 77, features: '85+ channels, 50hr DVR', website: 'https://hulu.com' },
      { provider: 'Sling TV', price: 40, features: '50+ channels, 50hr DVR', website: 'https://sling.com' },
      { provider: 'FuboTV', price: 75, features: '100+ channels, sports focus', website: 'https://fubo.tv' },
    ],
    suburban: [
      { provider: 'YouTube TV', price: 73, features: '100+ channels, unlimited DVR', website: 'https://tv.youtube.com' },
      { provider: 'Sling TV', price: 40, features: '50+ channels, 50hr DVR', website: 'https://sling.com' },
      { provider: 'Philo', price: 25, features: '70+ channels, entertainment focus', website: 'https://philo.com' },
    ],
    rural: [
      { provider: 'Sling TV', price: 40, features: '50+ channels, 50hr DVR', website: 'https://sling.com' },
      { provider: 'Philo', price: 25, features: '70+ channels, entertainment focus', website: 'https://philo.com' },
      { provider: 'YouTube TV', price: 73, features: '100+ channels, unlimited DVR', website: 'https://tv.youtube.com' },
    ],
  },
};

export function getRegionType(zipCode: string): 'urban' | 'suburban' | 'rural' {
  // Simplified region detection - in production, use a real ZIP code database
  return 'suburban'; // Default
}

export function getProvidersForCategory(
  category: string,
  regionType: string,
  currentPrice: number
): Provider[] {
  const providers = PROVIDER_DATABASE[category]?.[regionType] || [];
  // Return providers cheaper than current price
  return providers.filter(p => p.price < currentPrice);
}
