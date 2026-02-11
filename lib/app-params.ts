// App configuration parameters for base44 SDK
export const appParams = {
  appId: process.env.NEXT_PUBLIC_BASE44_APP_ID || '',
  token: process.env.NEXT_PUBLIC_BASE44_TOKEN || '',
  functionsVersion: process.env.NEXT_PUBLIC_BASE44_FUNCTIONS_VERSION || 'v1',
  appBaseUrl: process.env.NEXT_PUBLIC_APP_BASE_URL || 'http://localhost:3000'
};
