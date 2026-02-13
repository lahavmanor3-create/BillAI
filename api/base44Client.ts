// Mock base44 client implementation
// The actual @base44/sdk package is not available, so we create a mock client
// This allows the app to build and run without errors

const createMockEntity = () => ({
  list: async () => [],
  filter: async (query: any) => [],
  create: async (data: any) => ({ ...data, id: Math.random().toString(36).substr(2, 9) }),
  update: async (id: string, data: any) => ({ ...data, id }),
  delete: async (id: string) => true,
  get: async (id: string) => ({}),
});

// Create a Proxy to handle any entity dynamically
const entitiesProxy = new Proxy({}, {
  get: (target: any, prop: string) => {
    if (!target[prop]) {
      target[prop] = createMockEntity();
    }
    return target[prop];
  }
});

export const base44 = {
  auth: {
    me: async () => ({ subscription_tier: 'free', id: 'mock-user' }),
  },
  entities: entitiesProxy as any,
};
