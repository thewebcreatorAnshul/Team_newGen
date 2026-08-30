import { Router } from 'express';
import { authController } from '../controllers/authController.js';
import { projectController } from '../controllers/projectController.js';
import { testbedController } from '../controllers/testbedController.js';
import { captureController } from '../controllers/captureController.js';
import { securityController } from '../controllers/securityController.js';
import { reportController } from '../controllers/reportController.js';
import { datasetController, modelController, systemController } from '../controllers/datasetController.js';
import { aiController } from '../controllers/aiController.js';

const router = Router();

// ==========================================
// AUTHENTICATION
// ==========================================
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.post('/auth/2fa/setup', authController.setup2FA);
router.post('/auth/logout', (req, res) => res.json({ message: 'Logged out' }));
router.get('/auth/me', (req, res) => {
  res.json({ id: 'usr-1', email: 'admin@example.com', role: 'System Admin', orgId: 'org-1' });
});

// ==========================================
// PROJECTS
// ==========================================
router.get('/projects', projectController.getProjects);
router.post('/projects', projectController.createProject);
router.get('/projects/:id', projectController.getProject);
router.post('/projects/:id/archive', projectController.archiveProject);

// ==========================================
// TESTBEDS
// ==========================================
router.get('/testbeds', testbedController.getTestbeds);
router.post('/testbeds', testbedController.createTestbed);
router.get('/testbeds/:id', testbedController.getTestbed);
router.post('/testbeds/:id/start', testbedController.startTestbed);
router.post('/testbeds/:id/stop', testbedController.stopTestbed);

// ==========================================
// CAPTURES
// ==========================================
router.get('/captures', captureController.getCaptures);
router.post('/captures', captureController.uploadCapture);
router.post('/captures/upload', captureController.uploadCapture);
router.get('/captures/:id', captureController.getCapture);

// ==========================================
// AI CLASSIFICATION
// ==========================================
router.get('/ai/models', aiController.getModels);
router.post('/ai/classify-traffic', aiController.runTrafficClassification);

// ==========================================
// SECURITY & FINDINGS
// ==========================================
router.get('/security/assessments', securityController.getAssessments);
router.post('/security/assessments', securityController.runAssessment);
router.get('/findings', securityController.getFindings);

// ==========================================
// REPORTS
// ==========================================
router.get('/reports', reportController.getReports);
router.post('/reports', reportController.createReport);
router.get('/reports/:id', reportController.getReport);

// ==========================================
// DATASETS & MODELS
// ==========================================
router.get('/datasets', datasetController.getDatasets);
router.post('/datasets', datasetController.registerDataset);
router.get('/models', modelController.getModels);
router.post('/models', modelController.registerModel);

// ==========================================
// SYSTEMHEALTH & LOGS
// ==========================================
router.get('/system/health', systemController.getHealth);
router.get('/system/logs', systemController.getLogs);
router.get('/system/jobs', systemController.getJobs);

export default router;
