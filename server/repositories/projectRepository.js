import { dataStore } from '../db/database.js';

export const projectRepository = {
  async findAll(orgId) {
    return dataStore.projects.filter(p => p.orgId === orgId);
  },

  async findById(id, orgId) {
    return dataStore.projects.find(p => p.id === id && p.orgId === orgId);
  },

  async create(projectData, orgId, userId) {
    const newProj = {
      id: `proj-${Math.random().toString(36).substring(2, 6)}`,
      name: projectData.name,
      desc: projectData.desc,
      owner: userId,
      orgId: orgId,
      status: projectData.status || 'Draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    dataStore.projects.push(newProj);
    return newProj;
  },

  async update(id, projectData, orgId) {
    const project = dataStore.projects.find(p => p.id === id && p.orgId === orgId);
    if (!project) return null;
    
    if (projectData.name !== undefined) project.name = projectData.name;
    if (projectData.desc !== undefined) project.desc = projectData.desc;
    if (projectData.status !== undefined) project.status = projectData.status;
    project.updatedAt = new Date().toISOString();
    return project;
  },

  async delete(id, orgId) {
    const index = dataStore.projects.findIndex(p => p.id === id && p.orgId === orgId);
    if (index === -1) return false;
    dataStore.projects.splice(index, 1);
    return true;
  }
};
