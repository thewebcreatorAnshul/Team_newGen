import { projectService } from '../services/projectService.js';

export const projectController = {
  async getProjects(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await projectService.listProjects(orgId);
      res.json(list);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getProject(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const project = await projectService.getProjectDetails(req.params.id, orgId);
      res.json(project);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },

  async createProject(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const project = await projectService.createProject(req.body, orgId, userId);
      res.status(201).json(project);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async archiveProject(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const project = await projectService.archiveProject(req.params.id, orgId, userId);
      res.json({ success: true, project });
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  }
};
