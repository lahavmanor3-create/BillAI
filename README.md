# 💰 BillAI - Smart Bill Comparison & Savings Platform

BillAI is an intelligent bill management platform that helps users compare their monthly bills, identify savings opportunities, and negotiate better rates with service providers.

## ✨ Features

- **📊 Bill Comparison**: Compare your bills against local and regional averages
- **💡 Savings Recommendations**: Get personalized recommendations for cheaper alternatives
- **🎯 Negotiation Scripts**: AI-powered negotiation scripts tailored to your bills
- **📈 Bill Health Score**: Track your overall bill optimization status
- **🏆 Achievements**: Unlock achievements as you save money and optimize bills
- **🔔 Smart Alerts**: Get notified about promotional periods ending, contract renewals, and savings opportunities

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A Base44 account and API credentials

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd BillAI
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your Base44 credentials:
```
NEXT_PUBLIC_BASE44_APP_ID=your_app_id_here
NEXT_PUBLIC_BASE44_TOKEN=your_token_here
NEXT_PUBLIC_BASE44_FUNCTIONS_VERSION=v1
NEXT_PUBLIC_APP_BASE_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
BillAI/
├── api/                          # API clients and services
│   └── base44Client.ts          # Base44 SDK client configuration
├── app/                         # Next.js app directory
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── components/
│   ├── achievements/           # Achievement system
│   │   ├── achievementChecker.ts
│   │   └── AchievementNotification.tsx
│   ├── dashboard/              # Dashboard components
│   │   ├── AlertGenerator.ts
│   │   ├── AutomatedNegotiationService.tsx
│   │   ├── BillHealthScore.tsx
│   │   ├── BillsList.tsx
│   │   ├── BillUpload.tsx
│   │   ├── ComparisonDetails.tsx
│   │   ├── ProviderDatabase.ts
│   │   └── ProviderDetailsModal.tsx
│   └── ui/                     # Reusable UI components (shadcn/ui)
├── lib/                        # Library code
│   ├── app-params.ts          # App configuration
│   └── utils.ts               # Utility functions
├── utils/                      # Additional utilities
│   └── index.ts
└── public/                     # Static assets
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Backend**: [Base44 SDK](https://base44.com/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)

## 📦 Base44 Entities

The application uses the following Base44 entities:

- **Bill**: Stores user bill information
- **Comparison**: Stores bill comparison data and savings calculations
- **BillDataPoint**: Anonymized bill data for regional comparisons
- **Achievement**: User achievement tracking
- **NegotiationRequest**: Tracks negotiation attempts and outcomes
- **SavingsAlert**: Smart alerts for savings opportunities

## 🎯 Key Features Explained

### Bill Comparison Algorithm

1. **Local Data Priority**: Uses anonymized bills from the same ZIP code when available (5+ data points)
2. **Regional Fallback**: Falls back to regional data if local data is insufficient
3. **Estimated Ranges**: Provides estimated ranges based on region type (urban/suburban/rural) as last resort

### Achievement System

Gamified experience with achievements for:
- Adding bills and tracking expenses
- Finding savings opportunities
- Successful negotiations
- Long-term engagement

### Negotiation Scripts

AI-powered scripts customized based on:
- Current bill amount
- Market rates in user's area
- User tenure with provider
- Negotiation strategy chosen

## 🔐 Environment Variables

Required environment variables:

- `NEXT_PUBLIC_BASE44_APP_ID`: Your Base44 app ID
- `NEXT_PUBLIC_BASE44_TOKEN`: Your Base44 API token
- `NEXT_PUBLIC_BASE44_FUNCTIONS_VERSION`: Base44 functions version (usually 'v1')
- `NEXT_PUBLIC_APP_BASE_URL`: Your app's base URL

## 📝 Development

### Building for Production

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Base44](https://base44.com/) for backend services
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)

---

Made with ❤️ using Next.js and Base44 SDK
