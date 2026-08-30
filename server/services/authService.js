import { dataStore } from '../db/database.js';

export const authService = {
  async register(name, email, organizationName, password) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email validation structure');
    }

    const users = dataStore.users;
    const userExists = users.find(u => u.email === email);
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
    
    // Persist Organization using database setter
    const orgs = dataStore.organizations;
    orgs.push(newOrg);
    dataStore.organizations = orgs;

    const userId = `usr-${Math.random().toString(36).substring(2, 6)}`;
    const newUser = {
      id: userId,
      email,
      name,
      role: 'Member',
      orgId,
      passwordHash: `pbkdf2_sha256$600000$${password}`,
      twoFactorSecret: '',
      twoFactorEnabled: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Persist User using database setter
    users.push(newUser);
    dataStore.users = users;

    return { user: newUser, organization: newOrg };
  },

  async login(email, password) {
    const user = dataStore.users.find(u => u.email === email);
    if (!user) {
      throw new Error('Invalid authentication credentials');
    }
    
    // Verify password match
    if (user.passwordHash && !user.passwordHash.endsWith(password)) {
      throw new Error('Invalid authentication credentials');
    }

    return {
      token: `jwt-${Math.random().toString(36).substring(2, 10)}`,
      user
    };
  },

  async setup2FA() {
    return {
      secret: 'CIPHERSCOPESECRETKEY2FA',
      qrCode: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='
    };
  },

  async getCurrentUser(userId) {
    const user = dataStore.users.find(u => u.id === userId);
    if (!user) {
      throw new Error('User session not found.');
    }
    return user;
  }
};
