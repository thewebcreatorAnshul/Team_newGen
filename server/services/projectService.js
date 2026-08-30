import { projectRepository } from '../repositories/projectRepository.js';
import { dataStore } from '../db/database.js';

export const projectService = {
  async listProjects(orgId) {
    return projectRepository.findAll(orgId);
  },

  async getProjectDetails(id, orgId) {
    const project = await projectRepository.findById(id, orgId);
    if (!project) throw new Error('Project not found');
    return project;
  },

  async createProject(projectData, orgId, userId) {
    const project = await projectRepository.create(projectData, orgId, userId);
    
    // Log action
    dataStore.auditLogs.push({
      id: `log-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      userId,
      action: 'PROJECT_CREATED',
      resource: 'Projects',
      resourceId: project.id,
      result: 'Success',
      orgId
    });
    
    return project;
  },

  async archiveProject(id, orgId, userId) {
    const project = await projectRepository.update(id, { status: 'Archived' }, orgId);
    if (!project) throw new Error('Project not found');
    
    dataStore.auditLogs.push({
      id: `log-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      userId,
      action: 'PROJECT_ARCHIVED',
      resource: 'Projects',
      resourceId: id,
      result: 'Success',
      orgId
    });

    return project;
  }
};
