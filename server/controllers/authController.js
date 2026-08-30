import { authService } from '../services/authService.js';

export const authController = {
  async register(req, res) {
    try {
      const { name, email, organization, password } = req.body;
      if (!name || !email || !organization || !password) {
        return res.error('BAD_REQUEST', 'Missing registration fields.', 400);
      }
      const result = await authService.register(name, email, organization, password);
      res.success(result);
    } catch (err) {
      res.error('REGISTRATION_FAILED', err.message, 400);
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.error('BAD_REQUEST', 'Email and password are required.', 400);
      }
      const result = await authService.login(email, password);
      res.success(result);
    } catch (err) {
      res.error('UNAUTHORIZED', err.message, 401);
    }
  },

  async setup2FA(req, res) {
    try {
      const userId = req.headers['x-user-id'] || 'usr-2';
      const result = await authService.setup2FA(userId);
      res.success(result);
    } catch (err) {
      res.error('INTERNAL_SERVER_ERROR', err.message, 500);
    }
  },

  async me(req, res) {
    try {
      const userId = req.headers['x-user-id'];
      if (!userId) {
        return res.error('UNAUTHORIZED', 'No active session key.', 401);
      }
      const user = await authService.getCurrentUser(userId);
      res.success(user);
    } catch (err) {
      res.error('UNAUTHORIZED', err.message, 401);
    }
  }
};
