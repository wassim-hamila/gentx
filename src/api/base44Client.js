// Mock Base44 client pour développement
export const base44 = {
  items: {
    list: async (entity, options) => { return { data: [] }; },
    get: async (entity, id) => { return null; },
    update: async (entity, id, data) => { return null; },
  },
  auth: {
    me: async () => ({ role: "admin" }), // simulate admin
    login: async ({ email, password }) => true,
    signup: async ({ email, password }) => true,
  },
  storage: {
    upload: async (file) => ({ url: "https://placehold.co/400x200" }),
  },
};
