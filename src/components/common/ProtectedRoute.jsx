import React from 'react';
import { Navigate } from 'react-router-dom';
import { authService } from '../../services/apiServices';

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

export default function ProtectedRoute({ children, permission }) {
  // If demo mode is active, bypass authentication block to simplify sandbox runs
  const isDemo = localStorage.getItem('cs_demo_mode') === 'true';
  const authenticated = isDemo || authService.isAuthenticated();

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  if (permission && !isDemo) {
    const user = authService.getCurrentUser();
    const userRole = localStorage.getItem('cs_role') || user.role;
    const userPerms = ROLE_PERMISSIONS[userRole] || [];

    const hasAccess = userPerms.includes('*') || userPerms.includes(permission);
    if (!hasAccess) {
      return <Navigate to="/403" replace />;
    }
  }

  return children;
}
