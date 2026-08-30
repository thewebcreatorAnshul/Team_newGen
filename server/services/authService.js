import { dataStore } from '../db/database.js';

export const authService = {
  async register(name, email, organizationName, password) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email validation structure');
    }

    const userExists = dataStore.users.find(u => u.email === email);
    if (userExists) {
      throw new Error('Email address already registered');
    }

    const orgId = `org-${Math.random().toString(36).substring(2, 6)}`;
    const newOrg = {
      id: orgId,
      name: organizationName.toUpperCase(),
      status: 'Active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    dataStore.organizations.push(newOrg);

    const userId = `usr-${Math.random().toString(36).substring(2, 6)}`;
    const newUser = {
      id: userId,
      email,
      name,
      role: 'Member',
      orgId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    dataStore.users.push(newUser);

    return { user: newUser, organization: newOrg };
  },

  async login(email, password) {
    const user = dataStore.users.find(u => u.email === email);
    if (!user) {
      throw new Error('Invalid authentication credentials');
    }
    // Simple authentication session returned
    return {
      token: `jwt-${Math.random().toString(36).substring(2, 10)}`,
      user
    };
  },

  async setup2FA(userId) {
    return {
      secret: 'CIPHERSCOPESECRETKEY2FA',
      qrCode: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='
    };
  }
};
