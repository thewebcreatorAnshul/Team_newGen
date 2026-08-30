import { dataStore } from '../db/database.js';

export const securityRepository = {
  async findFindings(orgId) {
    return dataStore.findings.filter(f => f.orgId === orgId);
  },

  async findFindingsByProject(projectId, orgId) {
    return dataStore.findings.filter(f => f.projectId === projectId && f.orgId === orgId);
  },

  async findFindingById(id, orgId) {
    return dataStore.findings.find(f => f.id === id && f.orgId === orgId);
  },

  async createFinding(findingData, orgId) {
    const findings = dataStore.findings;
    const newFinding = {
      id: `find-${Math.random().toString(36).substring(2, 6)}`,
      projectId: findingData.projectId,
      orgId: orgId,
      testbedId: findingData.testbedId,
      severity: findingData.severity || 'Medium',
      title: findingData.title,
      desc: findingData.desc,
      affectedConfig: findingData.affectedConfig || 'N/A',
      recommendation: findingData.recommendation || 'N/A',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    findings.push(newFinding);
    dataStore.findings = findings; // Persist using database setter
    return newFinding;
  },

  async findThreats(orgId) {
    return dataStore.threats.filter(t => t.orgId === orgId);
  },

  async findThreatById(id, orgId) {
    return dataStore.threats.find(t => t.id === id && t.orgId === orgId);
  }
};
