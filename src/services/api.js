/**
 * api.js  —  mock API layer
 *
 * Simulates backend responses with realistic delays.
 * Swap these implementations for real fetch/axios calls
 * when a backend is ready — call-sites stay unchanged.
 */

export const authAPI = {
  login: async (username, password) => {
    await new Promise((r) => setTimeout(r, 800));
    if (username && password.length >= 6) {
      return {
        success: true,
        token: 'mock-jwt-token-' + Date.now(),
        user: { username, role: 'MEMBER' },
      };
    }
    throw new Error('Invalid credentials');
  },

  register: async (username, email, password) => {
    await new Promise((r) => setTimeout(r, 1000));
    return { success: true, message: 'Identity created successfully' };
  },

  logout: async () => {
    return { success: true };
  },
};
