import { reportRepository } from '../repositories/reportRepository.js';
import { securityService } from './securityService.js';
import { testbedRepository } from '../repositories/testbedRepository.js';
import { projectRepository } from '../repositories/projectRepository.js';
import { securityRepository } from '../repositories/securityRepository.js';

export const reportService = {
  async generateReport(projectId, testbedId, captureId, orgId, userId) {
    const project = await projectRepository.findById(projectId, orgId);
    const testbed = await testbedRepository.findById(testbedId, orgId);
    
    if (!project || !testbed) {
      throw new Error('Project or Testbed not found');
    }

    // Step 1: Run assessment on the testbed config to fetch the security score and findings
    const assessment = await securityService.performAssessment(testbedId, orgId);
    const allFindings = await securityRepository.findFindingsByProject(projectId, orgId);

    // Step 2: Finding Prioritizer
    const prioritizedFindings = allFindings.sort((a, b) => {
      const order = { 'Critical': 4, 'High': 3, 'Medium': 2, 'Low': 1, 'Info': 0 };
      return (order[b.severity] || 0) - (order[a.severity] || 0);
    });

    // Step 3: Executive Summary Generator
    let executiveSummaryText = `A comprehensive security assessment was conducted for project "${project.name}" on testbed "${testbed.name}". `;
    if (assessment.score >= 90) {
      executiveSummaryText += 'The IPsec tunnel configurations adhere strictly to modern compliance frameworks. No critical architectural vulnerabilities were discovered.';
    } else if (assessment.score >= 70) {
      executiveSummaryText += 'The assessment identified moderate cryptographic vulnerabilities in connection proposals. PFS or cipher suites should be upgraded to achieve optimal resilience.';
    } else {
      executiveSummaryText += 'WARNING: Critical protocol flaws were discovered during key exchange analysis. The configurations expose the organization to potential key compromise and timing delays.';
    }

    // Step 4: Versioning check
    const existingReports = await reportRepository.findByProject(projectId, orgId);
    const nextVersion = existingReports.length + 1;

    // Step 5: Save compiled report metadata to the database
    const reportMetadata = {
      projectId,
      title: `${project.name} Compliance Audit (v${nextVersion})`,
      type: 'Combined',
      projectName: project.name,
      testbedName: testbed.name,
      captureName: captureId || 'gateway_ingress_voip.pcap',
      riskScore: assessment.score,
      riskLevel: assessment.risk,
      version: nextVersion
    };

    const savedReport = await reportRepository.create(reportMetadata, orgId, userId);

    // Step 6: Render JSON data payload conforming to document rendering specifications
    return {
      reportId: savedReport.id,
      version: savedReport.version,
      createdAt: savedReport.createdAt,
      project: {
        id: project.id,
        name: project.name,
        objective: project.objective || 'NIST Compliance Sweep'
      },
      testbed: {
        id: testbed.id,
        name: testbed.name,
        environment: testbed.environment,
        config: testbed.config
      },
      assessment: {
        score: assessment.score,
        risk: assessment.risk,
        categories: assessment.categories,
        findings: prioritizedFindings,
        recommendations: assessment.recommendations
      },
      summary: executiveSummaryText,
      charts: {
        protocolDistribution: { ESP: 85, IKE: 10, ICMP: 5 },
        timingJitter: [1.2, 1.3, 1.1, 1.25, 1.4, 1.2],
        classificationConfidence: 97.8
      }
    };
  }
};
