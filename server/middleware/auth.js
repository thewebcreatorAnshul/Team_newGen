import { dataStore } from '../db/database.js';

const ROLE_PERMISSIONS = {
  'Guest': ['public.read'],
  'Member': ['public.read', 'project.read', 'testbed.read', 'capture.read', 'ai.read', 'security.read', 'report.download'],
  'Analyst': [
    'public.read', 'project.read', 'project.create', 'project.update', 'project.delete',
    'testbed.read', 'testbed.create', 'testbed.update', 'testbed.delete', 'testbed.execute',
    'capture.read', 'capture.upload', 'capture.delete', 'capture.analyze',
    'ai.run', 'ai.read', 'security.assess', 'security.read',
    'report.create', 'report.generate', 'report.download'
  ],
  'Researcher': [
    'public.read', 'project.read', 'capture.read', 'ai.read',
    'dataset.read', 'dataset.create', 'dataset.update',
    'model.read', 'model.evaluate'
  ],
  'Security Auditor': [
    'public.read', 'project.read', 'security.assess', 'security.read',
    'report.create', 'report.generate', 'report.download'
  ],
  'Organization Admin': [
    'public.read', 'project.read', 'project.create', 'project.update', 'project.delete',
    'testbed.read', 'testbed.create', 'testbed.update', 'testbed.delete',
    'capture.read', 'report.download', 'org.manage'
  ],
  'System Admin': [
    'public.read', 'project.read', 'testbed.read', 'capture.read', 'ai.read', 'security.read',
    'report.download', 'admin.users', 'admin.organizations', 'admin.system', 'model.deploy'
  ],
  'Super Admin': ['*']
};

export const requireAuth = (req, res, next) => {
  const userId = req.headers['x-user-id'];
  if (!userId) {
    return res.error('UNAUTHORIZED', 'Missing authentication user credentials.', 401);
  }

  const user = dataStore.users.find(u => u.id === userId);
  if (!user) {
    return res.error('UNAUTHORIZED', 'Invalid user identity.', 401);
  }

  req.user = user;
  next();
};

export const requirePermission = (permission) => {
  return (req, res, next) => {
    requireAuth(req, res, () => {
      const userRole = req.user.role;
      const userPerms = ROLE_PERMISSIONS[userRole] || [];

      const hasAccess = userPerms.includes('*') || userPerms.includes(permission);
      if (!hasAccess) {
        return res.error('FORBIDDEN', `You do not have permission [${permission}] to perform this action.`, 403);
      }
      next();
    });
  };
};
