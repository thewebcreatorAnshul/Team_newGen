import { projectService } from '../services/projectService.js';

export const projectController = {
  async getProjects(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await projectService.listProjects(orgId);
      res.success(list);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async getProject(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const project = await projectService.getProjectDetails(req.params.id, orgId);
      res.success(project);
    } catch (err) {
      res.error('NOT_FOUND', err.message, 404);
    }
  },

  async createProject(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      
      const { name } = req.body;
      if (!name) {
        return res.error('BAD_REQUEST', 'Project name is required.', 400);
      }

      const project = await projectService.createProject(req.body, orgId, userId);
      res.success(project);
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  },

  async archiveProject(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const project = await projectService.archiveProject(req.params.id, orgId, userId);
      res.success(project);
    } catch (err) {
      res.error('NOT_FOUND', err.message, 404);
    }
  }
};
