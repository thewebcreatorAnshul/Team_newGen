import { authService } from '../services/authService.js';

export const authController = {
  async register(req, res) {
    try {
      const { name, email, organization, password } = req.body;
      const result = await authService.register(name, email, organization, password);
      res.status(201).json(result);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);
      res.json(result);
    } catch (err) {
      res.status(401).json({ error: err.message });
    }
  },

  async setup2FA(req, res) {
    try {
      const userId = req.headers['x-user-id'] || 'usr-2';
      const result = await authService.setup2FA(userId);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
