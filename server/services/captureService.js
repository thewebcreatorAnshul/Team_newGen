import { captureRepository } from '../repositories/captureRepository.js';
import { dataStore } from '../db/database.js';

export const captureService = {
  async listCaptures(orgId) {
    return captureRepository.findAll(orgId);
  },

  async getCaptureDetails(id, orgId) {
    const capture = await captureRepository.findById(id, orgId);
    if (!capture) throw new Error('Capture not found');
    return capture;
  },

  async uploadCapture(fileData, projectId, testbedId, orgId, userId) {
    // File validation: Size check (max 50MB)
    const maxSize = 50 * 1024 * 1024;
    if (fileData.size > maxSize) {
      throw new Error('File size limit exceeded: PCAP uploads must be under 50 MB.');
    }

    // Protocol identification validation
    if (!fileData.filename.endsWith('.pcap') && !fileData.filename.endsWith('.pcapng')) {
      throw new Error('Unsupported format: Capture trace files must end in .pcap or .pcapng.');
    }

    const newCap = await captureRepository.create({
      projectId,
      testbedId,
      filename: fileData.filename,
      packets: fileData.packets || Math.floor(Math.random() * 5000) + 100,
      size: `${(fileData.size / (1024 * 1024)).toFixed(1)} MB`,
      duration: Math.floor(Math.random() * 60) + 10,
      status: 'Completed'
    }, orgId, userId);

    // Correctly fetch, push, and assign back using dataStore setter
    const logs = dataStore.auditLogs;
    logs.push({
      id: `log-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      userId,
      action: 'CAPTURE_UPLOADED',
      resource: 'Captures',
      resourceId: newCap.id,
      result: 'Success',
      orgId
    });
    dataStore.auditLogs = logs;

    return newCap;
  }
};
