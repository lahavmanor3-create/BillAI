// Static provider database with granular details
// Last updated: 2026-02-02

interface ProviderTier {
  tier: string;
  speed?: string;
  data?: string;
  quality?: string;
  channels?: string;
  coverage?: string;
  usage?: string;
  price: number;
  contract_months: number;
  promo_period_months: number;
  promo_price: number | null;
}

interface ProviderInfo {
  name: string;
  tiers: ProviderTier[];
  url: string;
  availability: string[];
}

interface CategoryProviders {
  [category: string]: ProviderInfo[];
}

export const providerDatabase: CategoryProviders = {
  internet: [
    {
      name: "Xfinity",
      tiers: [
        { tier: "Basic", speed: "75 Mbps", price: 40, contract_months: 12, promo_period_months: 12, promo_price: 30 },
        { tier: "Standard", speed: "200 Mbps", price: 60, contract_months: 12, promo_period_months: 12, promo_price: 50 },
        { tier: "Premium", speed: "1 Gig", price: 80, contract_months: 12, promo_period_months: 12, promo_price: 70 }
      ],
      url: "https://www.xfinity.com",
      availability: ["urban", "suburban"]
    },
    {
      name: "AT&T Fiber",
      tiers: [
        { tier: "Basic", speed: "300 Mbps", price: 55, contract_months: 0, promo_period_months: 12, promo_price: 45 },
        { tier: "Standard", speed: "500 Mbps", price: 65, contract_months: 0, promo_period_months: 12, promo_price: 55 },
        { tier: "Premium", speed: "1 Gig", price: 80, contract_months: 0, promo_period_months: 12, promo_price: 70 }
      ],
      url: "https://www.att.com/internet",
      availability: ["urban", "suburban"]
    },
    {
      name: "Verizon Fios",
      tiers: [
        { tier: "Basic", speed: "300 Mbps", price: 50, contract_months: 0, promo_period_months: 12, promo_price: 40 },
        { tier: "Standard", speed: "500 Mbps", price: 65, contract_months: 0, promo_period_months: 12, promo_price: 55 },
        { tier: "Premium", speed: "1 Gig", price: 90, contract_months: 0, promo_period_months: 12, promo_price: 75 }
      ],
      url: "https://www.verizon.com/fios",
      availability: ["urban", "suburban"]
    },
    {
      name: "Spectrum",
      tiers: [
        { tier: "Basic", speed: "100 Mbps", price: 50, contract_months: 0, promo_period_months: 12, promo_price: 40 },
        { tier: "Standard", speed: "500 Mbps", price: 70, contract_months: 0, promo_period_months: 12, promo_price: 60 },
        { tier: "Premium", speed: "1 Gig", price: 90, contract_months: 0, promo_period_months: 12, promo_price: 80 }
      ],
      url: "https://www.spectrum.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "T-Mobile Home Internet",
      tiers: [
        { tier: "Standard", speed: "Up to 245 Mbps", price: 50, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.t-mobile.com/home-internet",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Optimum",
      tiers: [
        { tier: "Basic", speed: "300 Mbps", price: 40, contract_months: 12, promo_period_months: 12, promo_price: 30 },
        { tier: "Standard", speed: "500 Mbps", price: 60, contract_months: 12, promo_period_months: 12, promo_price: 50 },
        { tier: "Premium", speed: "1 Gig", price: 80, contract_months: 12, promo_period_months: 12, promo_price: 70 }
      ],
      url: "https://www.optimum.com",
      availability: ["urban", "suburban"]
    }
  ],
  phone: [
    {
      name: "Mint Mobile",
      tiers: [
        { tier: "4GB", data: "4GB", price: 15, contract_months: 0, promo_period_months: 3, promo_price: 15 },
        { tier: "10GB", data: "10GB", price: 20, contract_months: 0, promo_period_months: 3, promo_price: 20 },
        { tier: "Unlimited", data: "Unlimited", price: 30, contract_months: 0, promo_period_months: 3, promo_price: 30 }
      ],
      url: "https://www.mintmobile.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Visible",
      tiers: [
        { tier: "Standard", data: "Unlimited", price: 25, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Plus", data: "Unlimited Premium", price: 45, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.visible.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Google Fi",
      tiers: [
        { tier: "Flexible", data: "Pay per GB", price: 20, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Unlimited", data: "Unlimited", price: 35, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://fi.google.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Cricket Wireless",
      tiers: [
        { tier: "5GB", data: "5GB", price: 30, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "10GB", data: "10GB", price: 40, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Unlimited", data: "Unlimited", price: 55, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.cricketwireless.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Metro by T-Mobile",
      tiers: [
        { tier: "10GB", data: "10GB", price: 40, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Unlimited", data: "Unlimited", price: 50, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.metrobyt-mobile.com",
      availability: ["urban", "suburban", "rural"]
    }
  ],
  streaming: [
    {
      name: "Netflix",
      tiers: [
        { tier: "Basic with Ads", quality: "1080p with ads", price: 7, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Standard", quality: "1080p", price: 15.5, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Premium", quality: "4K", price: 23, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.netflix.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Hulu",
      tiers: [
        { tier: "With Ads", quality: "HD", price: 8, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "No Ads", quality: "HD", price: 18, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.hulu.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Disney+",
      tiers: [
        { tier: "Standard", quality: "1080p", price: 8, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Premium", quality: "4K", price: 14, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.disneyplus.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Paramount+",
      tiers: [
        { tier: "Essential", quality: "HD with ads", price: 6, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Premium", quality: "4K no ads", price: 12, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.paramountplus.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Peacock",
      tiers: [
        { tier: "Premium", quality: "HD", price: 6, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Premium Plus", quality: "HD no ads", price: 12, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.peacocktv.com",
      availability: ["urban", "suburban", "rural"]
    }
  ],
  insurance: [
    {
      name: "State Farm",
      tiers: [
        { tier: "Liability Only", coverage: "State minimum", price: 80, contract_months: 6, promo_period_months: 0, promo_price: null },
        { tier: "Standard", coverage: "Full coverage", price: 150, contract_months: 6, promo_period_months: 0, promo_price: null },
        { tier: "Premium", coverage: "Full + extras", price: 220, contract_months: 6, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.statefarm.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Geico",
      tiers: [
        { tier: "Liability Only", coverage: "State minimum", price: 70, contract_months: 6, promo_period_months: 0, promo_price: null },
        { tier: "Standard", coverage: "Full coverage", price: 130, contract_months: 6, promo_period_months: 0, promo_price: null },
        { tier: "Premium", coverage: "Full + extras", price: 200, contract_months: 6, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.geico.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Progressive",
      tiers: [
        { tier: "Liability Only", coverage: "State minimum", price: 75, contract_months: 6, promo_period_months: 0, promo_price: null },
        { tier: "Standard", coverage: "Full coverage", price: 140, contract_months: 6, promo_period_months: 0, promo_price: null },
        { tier: "Premium", coverage: "Full + extras", price: 210, contract_months: 6, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.progressive.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Allstate",
      tiers: [
        { tier: "Liability Only", coverage: "State minimum", price: 85, contract_months: 6, promo_period_months: 0, promo_price: null },
        { tier: "Standard", coverage: "Full coverage", price: 160, contract_months: 6, promo_period_months: 0, promo_price: null },
        { tier: "Premium", coverage: "Full + extras", price: 240, contract_months: 6, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.allstate.com",
      availability: ["urban", "suburban", "rural"]
    }
  ],
  utilities: [
    {
      name: "Local Electric Co-op",
      tiers: [
        { tier: "Residential", usage: "Average household", price: 100, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "#",
      availability: ["rural"]
    },
    {
      name: "Municipal Utility",
      tiers: [
        { tier: "Residential", usage: "Average household", price: 110, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "#",
      availability: ["urban", "suburban"]
    }
  ],
  cable: [
    {
      name: "YouTube TV",
      tiers: [
        { tier: "Base", channels: "100+ channels", price: 73, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://tv.youtube.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Hulu + Live TV",
      tiers: [
        { tier: "Base", channels: "95+ channels", price: 77, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.hulu.com/live-tv",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "Sling TV",
      tiers: [
        { tier: "Orange", channels: "30+ channels", price: 40, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Blue", channels: "40+ channels", price: 40, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Orange & Blue", channels: "50+ channels", price: 55, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.sling.com",
      availability: ["urban", "suburban", "rural"]
    },
    {
      name: "FuboTV",
      tiers: [
        { tier: "Pro", channels: "180+ channels", price: 75, contract_months: 0, promo_period_months: 0, promo_price: null },
        { tier: "Elite", channels: "230+ channels", price: 85, contract_months: 0, promo_period_months: 0, promo_price: null }
      ],
      url: "https://www.fubo.tv",
      availability: ["urban", "suburban", "rural"]
    }
  ]
};

// Regional pricing adjustments
export const regionalMultipliers = {
  urban: 1.15,      // Urban areas typically 15% higher
  suburban: 1.0,    // Baseline
  rural: 0.95       // Rural areas typically 5% lower
};

// Determine region type from ZIP code (simplified logic)
export function getRegionType(zipCode?: string): 'urban' | 'suburban' | 'rural' {
  if (!zipCode) return 'suburban';

  // This is a simplified categorization
  // In a real system, you'd use a ZIP code database
  const zip = parseInt(zipCode);

  // Major metro areas (simplified examples)
  const urbanZips = [
    [10001, 10282], // NYC
    [90001, 90089], // LA
    [60601, 60661], // Chicago
    [77001, 77099], // Houston
    [94102, 94188], // SF
  ];

  for (const [min, max] of urbanZips) {
    if (zip >= min && zip <= max) return 'urban';
  }

  // Default to suburban for most areas
  return 'suburban';
}

export interface ProviderOption {
  provider: string;
  price: number;
  promo_price: number | null;
  features: string;
  url: string;
  contract_months: number;
  promo_period_months: number;
}

export function getProvidersForCategory(
  category: string,
  regionType: string,
  userAmount: number
): ProviderOption[] {
  const providers = providerDatabase[category] || [];

  // Flatten all tiers from all providers
  const allOptions: ProviderOption[] = [];
  providers.forEach(provider => {
    if (provider.availability.includes(regionType)) {
      provider.tiers.forEach(tier => {
        // Use promo price if available, otherwise regular price
        const effectivePrice = tier.promo_price || tier.price;
        if (effectivePrice < userAmount) {
          allOptions.push({
            provider: `${provider.name} - ${tier.tier}`,
            price: tier.price,
            promo_price: tier.promo_price,
            features: buildFeaturesString(tier, category),
            url: provider.url,
            contract_months: tier.contract_months,
            promo_period_months: tier.promo_period_months
          });
        }
      });
    }
  });

  return allOptions
    .sort((a, b) => (a.promo_price || a.price) - (b.promo_price || b.price))
    .slice(0, 5);
}

function buildFeaturesString(tier: ProviderTier, category: string): string {
  const parts: string[] = [];

  if (tier.speed) parts.push(tier.speed);
  if (tier.data) parts.push(tier.data);
  if (tier.quality) parts.push(tier.quality);
  if (tier.channels) parts.push(tier.channels);
  if (tier.coverage) parts.push(tier.coverage);
  if (tier.usage) parts.push(tier.usage);

  if (tier.contract_months > 0) {
    parts.push(`${tier.contract_months}-month contract`);
  } else {
    parts.push('No contract');
  }

  if (tier.promo_price && tier.promo_period_months > 0) {
    parts.push(`$${tier.promo_price}/mo for ${tier.promo_period_months} months`);
  }

  return parts.join(' • ');
}
