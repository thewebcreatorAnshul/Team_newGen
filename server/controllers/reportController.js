import fs from 'fs';
import path from 'path';
import { reportService } from '../services/reportService.js';
import { reportRepository } from '../repositories/reportRepository.js';
import { pdfService } from '../services/pdfService.js';

export const reportController = {
  async getReports(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const list = await reportRepository.findAll(orgId);
      res.success(list);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async getReport(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const report = await reportRepository.findById(req.params.id, orgId);
      if (!report) return res.error('NOT_FOUND', 'Report trace file not found.', 404);
      res.success(report);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async createReport(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const { projectId, testbedId, captureId } = req.body;
      if (!projectId || !testbedId) {
        return res.error('BAD_REQUEST', 'projectId and testbedId parameters are required.', 400);
      }
      const report = await reportService.generateReport(projectId, testbedId, captureId, orgId, userId);
      res.success(report);
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  },

  async generateReport(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const report = await reportRepository.findById(req.params.id, orgId);
      if (!report) return res.error('NOT_FOUND', 'Report not found.', 404);
      
      const newReport = await reportService.generateReport(
        report.projectId, 
        report.testbedId || 'tb-1', 
        report.captureName || 'gateway_ingress_voip.pcap', 
        orgId, 
        userId
      );

      const pdfPath = path.resolve('reports', `report-${newReport.reportId}.pdf`);
      const pdfResult = await pdfService.generatePDF(newReport, pdfPath);
      
      if (pdfResult.success && pdfResult.pageCount === 2) {
        res.success({
          success: true,
          pageCount: 2,
          downloadUrl: `/api/v1/reports/${newReport.reportId}/export/pdf`
        });
      } else {
        res.error('INTERNAL_ERROR', 'PDF must contain exactly 2 pages', 500);
      }
    } catch (err) {
      res.error('BAD_REQUEST', err.message, 400);
    }
  },

  async exportJSON(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const userId = req.headers['x-user-id'] || 'usr-2';
      const report = await reportRepository.findById(req.params.id, orgId);
      if (!report) return res.error('NOT_FOUND', 'Report not found.', 404);

      const data = await reportService.generateReport(
        report.projectId,
        report.testbedId || 'tb-1',
        report.captureName || 'gateway_ingress_voip.pcap',
        orgId,
        userId
      );
      res.success(data);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  },

  async exportPDF(req, res) {
    try {
      const orgId = req.headers['x-org-id'] || 'org-1';
      const report = await reportRepository.findById(req.params.id, orgId);
      if (!report) return res.error('NOT_FOUND', 'Report not found.', 404);

      const pdfPath = path.resolve('reports', `report-${report.id}.pdf`);
      
      // On-the-fly generation if it doesn't exist yet
      if (!fs.existsSync(pdfPath)) {
        const userId = req.headers['x-user-id'] || 'usr-2';
        const compiledReport = await reportService.generateReport(
          report.projectId, 
          report.testbedId || 'tb-1', 
          report.captureName || 'gateway_ingress_voip.pcap', 
          orgId, 
          userId
        );
        await pdfService.generatePDF(compiledReport, pdfPath);
      }

      const cleanProjectName = (report.projectName || report.project || 'Project')
        .replace(/[^a-zA-Z0-9-_]/g, '-')
        .replace(/-+/g, '-');
      const dateStr = new Date(report.createdAt || report.created || Date.now()).toISOString().split('T')[0];
      const filename = `VPN-AI-Security-Report-${cleanProjectName}-${dateStr}.pdf`;

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      
      const fileStream = fs.createReadStream(pdfPath);
      fileStream.pipe(res);
    } catch (err) {
      res.error('INTERNAL_ERROR', err.message, 500);
    }
  }
};
