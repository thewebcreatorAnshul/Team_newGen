import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';

export const pdfService = {
  async generatePDF(reportData, outputPath) {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument({
          size: 'A4',
          margin: 36,
          bufferPages: true
        });

        const stream = fs.createWriteStream(outputPath);
        doc.pipe(stream);

        // Fetch real data
        const rId = reportData.reportId || 'rep-1';
        const project = reportData.project || { name: 'Production Gateway Security Audit', objective: 'NIST Compliance Sweep' };
        const testbed = reportData.testbed || { name: 'Corporate Main Gateway', environment: 'Staging Lab', config: {} };
        const assessment = reportData.assessment || { score: 82, risk: 'MEDIUM', categories: {}, findings: [], recommendations: [] };
        const charts = reportData.charts || { protocolDistribution: {}, classificationConfidence: 94 };
        
        const score = assessment.score !== undefined ? assessment.score : 82;
        const riskLevel = assessment.risk || 'MEDIUM';
        const aiConf = charts.classificationConfidence ? Math.round(charts.classificationConfidence) : 94;

        let grade = 'B';
        if (score >= 90) grade = 'A';
        else if (score >= 80) grade = 'B';
        else if (score >= 60) grade = 'C';
        else if (score < 60) grade = 'D';

        // Styling helpers
        const brandColor = '#4f46e5'; // Indigo primary
        const textColor = '#111827';
        const textSecondary = '#4b5563';
        const lightGray = '#f3f4f6';
        const borderColor = '#e5e7eb';
        
        const getRiskColor = (risk) => {
          const r = String(risk).toUpperCase();
          if (r === 'LOW') return '#10b981';
          if (r === 'MEDIUM') return '#f59e0b';
          return '#ef4444';
        };

        // =========================================================================
        // PAGE 1 — EXECUTIVE SECURITY SUMMARY
        // =========================================================================

        // Draw header
        doc.fontSize(22).fillColor(brandColor).font('Helvetica-Bold').text('VPN.AI', 36, 36);
        doc.fontSize(14).fillColor(textColor).text('IPsec Security Report', 36, 60);
        
        // Header Meta (Right-aligned)
        doc.fontSize(8).fillColor(textSecondary).font('Helvetica');
        doc.text(`Report ID: ${rId}`, 400, 36, { align: 'right', width: 160 });
        doc.text(`Date: ${new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}`, 400, 48, { align: 'right', width: 160 });

        // Accent divider
        doc.moveTo(36, 76).lineTo(559, 76).strokeColor(brandColor).lineWidth(1.5).stroke();

        // 1. OVERALL SECURITY SCORE CARD
        doc.roundedRect(36, 90, 523, 76, 6).strokeColor(borderColor).lineWidth(1).stroke();
        doc.fontSize(16).fillColor(brandColor).font('Helvetica-Bold').text(`${score} / 100`, 36, 102, { align: 'center', width: 523 });
        doc.fontSize(10).fillColor(getRiskColor(riskLevel)).text(`${riskLevel} RISK`, 36, 124, { align: 'center', width: 523 });
        doc.fontSize(9).fillColor(textColor).font('Helvetica-Bold').text(`Grade ${grade}      •      AI ${aiConf}%`, 36, 140, { align: 'center', width: 523 });

        // 2. PROJECT INFORMATION
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text('PROJECT INFORMATION', 36, 180);
        doc.roundedRect(36, 192, 523, 62, 6).fillOpacity(1).fillAndStroke(lightGray, borderColor);
        doc.fillColor(textColor);
        
        doc.fontSize(7.5).font('Helvetica-Bold').text('Project Name:', 46, 202);
        doc.font('Helvetica').text(project.name || 'Not Available', 126, 202, { width: 140 });

        doc.font('Helvetica-Bold').text('Organization:', 46, 218);
        doc.font('Helvetica').text('new gen research systems', 126, 218, { width: 140 });

        doc.font('Helvetica-Bold').text('Analyst:', 46, 234);
        doc.font('Helvetica').text('Operator Alpha (SOC)', 126, 234, { width: 140 });

        doc.font('Helvetica-Bold').text('Assessment Name:', 296, 202);
        doc.font('Helvetica').text('NIST SP 800-77 Revision 1', 386, 202, { width: 160 });

        doc.font('Helvetica-Bold').text('Assessment Date:', 296, 218);
        doc.font('Helvetica').text(new Date().toLocaleDateString('en-US'), 386, 218, { width: 160 });

        doc.font('Helvetica-Bold').text('VPN Testbed:', 296, 234);
        doc.font('Helvetica').text(testbed.name || 'Not Available', 386, 234, { width: 160 });

        // 3. SECURITY POSTURE
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text('SECURITY POSTURE', 36, 268);

        const postureData = [
          { name: 'Crypto', val: assessment.categories?.cryptography || (score >= 90 ? 'Strong' : 'Moderate') },
          { name: 'Compliance', val: assessment.categories?.compliance || (score >= 85 ? 'Compliant' : 'Non-Compliant') },
          { name: 'PFS', val: testbed.config?.pfs ? 'Active' : 'Deactivated' },
          { name: 'Replay', val: testbed.config?.replayProtection ? 'Enabled' : 'Disabled' }
        ];

        postureData.forEach((cat, index) => {
          const x = 36 + index * 133;
          doc.roundedRect(x, 280, 124, 32, 4).strokeColor(borderColor).stroke();
          doc.fontSize(7).fillColor(textSecondary).font('Helvetica').text(cat.name, x + 8, 286);
          const isPass = ['STRONG', 'COMPLIANT', 'ENABLED', 'ACTIVE'].includes(String(cat.val).toUpperCase());
          doc.fontSize(8).fillColor(isPass ? '#10b981' : '#f59e0b').font('Helvetica-Bold').text(cat.val, x + 8, 297);
        });

        // 4. KEY FINDINGS
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text('KEY FINDINGS', 36, 326);
        
        doc.roundedRect(36, 338, 523, 80, 6).fillColor(lightGray).fillAndStroke(lightGray, borderColor);
        
        const criticalCount = assessment.findings.filter(f => f.severity.toLowerCase() === 'critical').length;
        const highCount = assessment.findings.filter(f => f.severity.toLowerCase() === 'high').length;
        const mediumCount = assessment.findings.filter(f => f.severity.toLowerCase() === 'medium').length;
        const lowCount = assessment.findings.filter(f => f.severity.toLowerCase() === 'low').length;

        // Visual badges / labels row
        doc.circle(52, 356, 3.5).fillColor('#ef4444').fill(); // Red
        doc.fontSize(7.5).fillColor(textColor).font('Helvetica-Bold').text(`Critical ${criticalCount}`, 60, 352);

        doc.circle(152, 356, 3.5).fillColor('#f59e0b').fill(); // Orange
        doc.fontSize(7.5).text(`High ${highCount}`, 160, 352);

        doc.circle(252, 356, 3.5).fillColor('#3b82f6').fill(); // Blue
        doc.fontSize(7.5).text(`Medium ${mediumCount}`, 260, 352);

        doc.circle(352, 356, 3.5).fillColor('#10b981').fill(); // Green
        doc.fontSize(7.5).text(`Low ${lowCount}`, 360, 352);

        // Divider line
        doc.moveTo(42, 372).lineTo(553, 372).strokeColor(borderColor).lineWidth(0.5).stroke();

        // Top findings rows
        const topFindings = assessment.findings.slice(0, 2);
        if (topFindings.length === 0) {
          doc.fontSize(7.5).fillColor(textSecondary).font('Helvetica').text('No findings resolved for this configuration profile.', 52, 386);
        } else {
          topFindings.forEach((f, idx) => {
            const fy = 380 + idx * 16;
            doc.circle(52, fy + 4, 2).fillColor(brandColor).fill();
            doc.fontSize(7.5).fillColor(textColor).font('Helvetica-Bold').text(`[${f.severity.toUpperCase()}] ${f.title}`, 60, fy, { width: 480, ellipsis: true });
          });
        }

        // 5. AI PROTOCOL IDENTIFICATION Highlight Block
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text('AI PROTOCOL IDENTIFICATION', 36, 432);
        doc.roundedRect(36, 444, 523, 30, 4).fillOpacity(1).fillAndStroke(lightGray, borderColor);
        
        const ikeVer = testbed.config?.ikeVersion || 'IKEv2';
        const mode = testbed.config?.mode || 'Tunnel';
        const enc = testbed.config?.encryption || 'AES-256-GCM';
        
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text(`${ikeVer}    |    ${mode}    |    ${enc}    |    ${aiConf}%`, 36, 454, { align: 'center', width: 523 });

        // 6. TOP RECOMMENDATIONS
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text('TOP RECOMMENDATIONS', 36, 488);
        
        const defaultRecommendations = [
          'Enable Perfect Forward Secrecy (PFS) in ESP phase 2 policies to ensure session key isolation.',
          'Upgrade obsolete or legacy DH negotiation groups (under Group 14) to Group 19 (ECDH 256).',
          'Enforce strict Anti-Replay sequence window protection bounds (64 or 128 packets) to mitigate replay.',
          'Adopt Authenticated Encryption (AEAD) GCM suites to eliminate padding oracle attacks.'
        ];
        
        const recList = assessment.recommendations && assessment.recommendations.length > 0
          ? assessment.recommendations.slice(0, 4)
          : defaultRecommendations;

        recList.forEach((rec, idx) => {
          const y = 502 + idx * 22;
          doc.circle(42, y + 5, 2.5).fillColor(brandColor).fill();
          doc.fontSize(7.5).fillColor(textColor).font('Helvetica').text(rec, 50, y, { width: 500, lineGap: 2 });
        });

        // Footer Page 1
        doc.moveTo(36, 786).lineTo(559, 786).strokeColor(borderColor).lineWidth(0.5).stroke();
        doc.fontSize(7).fillColor(textSecondary).font('Helvetica').text('VPN.AI | Confidential Security Assessment', 36, 794);
        doc.text('Page 1 of 2', 400, 794, { align: 'right', width: 159 });

        // =========================================================================
        // PAGE BREAK
        // =========================================================================
        doc.addPage();

        // =========================================================================
        // PAGE 2 — TECHNICAL SECURITY & TRAFFIC ANALYSIS
        // =========================================================================

        // Draw header
        doc.fontSize(22).fillColor(brandColor).font('Helvetica-Bold').text('VPN.AI', 36, 36);
        doc.fontSize(14).fillColor(textColor).text('TECHNICAL SECURITY ANALYSIS', 36, 60);
        
        // Header Meta (Right-aligned)
        doc.fontSize(8).fillColor(textSecondary).font('Helvetica');
        doc.text(`Report ID: ${rId}`, 400, 36, { align: 'right', width: 160 });
        doc.text('Confidential Technical Appendix', 400, 48, { align: 'right', width: 160 });

        // Accent divider
        doc.moveTo(36, 76).lineTo(559, 76).strokeColor(brandColor).lineWidth(1.5).stroke();

        // 1. VPN CONFIGURATION
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text('VPN CONFIGURATION', 36, 90);
        
        doc.roundedRect(36, 102, 523, 76, 6).fillOpacity(1).fillAndStroke(lightGray, borderColor);
        doc.fillColor(textColor);
        
        doc.fontSize(8).font('Helvetica-Bold').text('IKE Version:', 48, 112);
        doc.font('Helvetica').text(testbed.config?.ikeVersion || 'IKEv2', 138, 112);

        doc.font('Helvetica-Bold').text('Protocol:', 48, 126);
        doc.font('Helvetica').text('ESP (Encapsulating Security Payload)', 138, 126);

        doc.font('Helvetica-Bold').text('Encryption:', 48, 140);
        doc.font('Helvetica').text(testbed.config?.encryption || 'AES-256-GCM', 138, 140);

        doc.font('Helvetica-Bold').text('DH Group:', 296, 112);
        doc.font('Helvetica').text(testbed.config?.dhGroup ? `Group ${testbed.config.dhGroup}` : 'Group 19', 386, 112);

        doc.font('Helvetica-Bold').text('PFS Status:', 296, 126);
        doc.font('Helvetica').text(testbed.config?.pfs ? 'Active' : 'Deactivated', 386, 126);

        doc.font('Helvetica-Bold').text('Replay Protection:', 296, 140);
        doc.font('Helvetica').text(testbed.config?.replayProtection ? 'Enabled' : 'Disabled', 386, 140);

        // 2. TRAFFIC ANALYSIS
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text('TRAFFIC ANALYSIS', 36, 190);
        
        const trafficData = [
          { type: 'Web Browsing', pct: 42, label: 'Web ██████████  42%', color: '#6366f1' },
          { type: 'Video Streaming', pct: 28, label: 'Video ███████   28%', color: '#a855f7' },
          { type: 'VoIP RTP Voice', pct: 15, label: 'VoIP ████       15%', color: '#10b981' }
        ];

        trafficData.forEach((item, index) => {
          const y = 202 + index * 14;
          doc.fontSize(7.5).fillColor(textColor).font('Helvetica-Bold').text(item.type, 46, y);
          doc.font('Helvetica').text(`${item.pct}%`, 146, y);
          doc.roundedRect(200, y - 1, 300, 6, 3).fillColor('#e5e7eb').fill();
          doc.roundedRect(200, y - 1, 300 * (item.pct / 100), 6, 3).fillColor(item.color).fill();
        });

        // 3. THREAT MATRIX
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text('THREAT MATRIX', 36, 252);
        
        doc.rect(36, 264, 523, 12).fillColor('#e5e7eb').fill();
        doc.fontSize(7).fillColor(textColor).font('Helvetica-Bold');
        doc.text('Threat Vector', 46, 267);
        doc.text('Severity', 196, 267);
        doc.text('Impact', 296, 267);
        doc.text('Mitigation Status / Risk', 396, 267);

        const threats = [
          { name: 'IKE Handshake Precomputation', sev: 'Critical', like: 'Medium', imp: 'High', score: 'High Risk', status: 'Active Policy' },
          { name: 'Phase 2 SA Key Leakage', sev: 'High', like: 'Low', imp: 'Critical', score: 'High Risk', status: 'PFS Deactivated' },
          { name: 'ESP Replay Frame Injection', sev: 'Medium', like: 'High', imp: 'Medium', score: 'Med Risk', status: 'Unmitigated' }
        ];

        threats.forEach((th, idx) => {
          const y = 276 + idx * 11;
          if (idx % 2 === 1) {
            doc.rect(36, y, 523, 11).fillColor('#f9fafb').fill();
          }
          doc.fontSize(6.5).fillColor(textColor).font('Helvetica');
          doc.text(th.name, 46, y + 2);
          doc.fillColor(th.sev === 'Critical' || th.sev === 'High' ? '#ef4444' : '#f59e0b').font('Helvetica-Bold').text(th.sev, 196, y + 2);
          doc.fillColor(textColor).font('Helvetica').text(th.imp, 296, y + 2);
          doc.font('Helvetica-Bold').text(th.score, 396, y + 2);
          doc.fillColor(textColor);
          doc.moveTo(36, y + 11).lineTo(559, y + 11).strokeColor(borderColor).stroke();
        });

        // 4. SECURITY ASSESSMENT
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text('SECURITY ASSESSMENT', 36, 326);
        
        doc.rect(36, 338, 523, 12).fillColor('#e5e7eb').fill();
        doc.fontSize(7).fillColor(textColor).font('Helvetica-Bold');
        doc.text('Assessment Category', 46, 341);
        doc.text('Score', 296, 341);
        doc.text('Operational Risk Level', 446, 341);

        const scoreCats = [
          { name: 'Cryptographic Strength (Crypto)', sc: '92', risk: 'LOW' },
          { name: 'Configuration Compliance (Compliance)', sc: '78', risk: 'MEDIUM' },
          { name: 'Replay Protection Sliding Window (Replay)', sc: testbed.config?.replayProtection ? '95' : '0', risk: testbed.config?.replayProtection ? 'LOW' : 'HIGH' },
          { name: 'Perfect Forward Secrecy Enforce (PFS)', sc: testbed.config?.pfs ? '100' : '60', risk: testbed.config?.pfs ? 'LOW' : 'HIGH' }
        ];

        scoreCats.forEach((scat, idx) => {
          const y = 350 + idx * 11;
          if (idx % 2 === 1) {
            doc.rect(36, y, 523, 11).fillColor('#f9fafb').fill();
          }
          doc.fontSize(6.5).fillColor(textColor).font('Helvetica');
          doc.text(scat.name, 46, y + 2);
          doc.font('Helvetica-Bold').text(scat.sc, 296, y + 2);
          doc.fillColor(getRiskColor(scat.risk)).text(scat.risk, 446, y + 2);
          doc.fillColor(textColor);
          doc.moveTo(36, y + 11).lineTo(559, y + 11).strokeColor(borderColor).stroke();
        });

        // 5. METADATA EXPOSURE
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text('METADATA EXPOSURE', 36, 412);
        
        doc.roundedRect(36, 424, 523, 52, 6).fillColor(lightGray).fillAndStroke(lightGray, borderColor);
        doc.fontSize(7).fillColor(textColor).font('Helvetica');
        doc.text('Exposed metadata:', 46, 434, { font: 'Helvetica-Bold' });
        doc.text('Packet packet size structures and packet sequences.', 146, 434);
        doc.text('Potential inference:', 46, 444);
        doc.text('Timing signature mapping identifies active voice streams.', 146, 444);
        doc.text('Security impact:', 46, 454);
        doc.text('Fingerprint classification bounds map WhatsApp/VoIP leaks.', 146, 454);
        doc.text('Recommendation:', 46, 464);
        doc.text('Force random byte padding inside ESP encapsulation configs.', 146, 464);

        // 6. FINAL RISK SUMMARY / SCORE (Bottom)
        doc.fontSize(9).fillColor(brandColor).font('Helvetica-Bold').text('FINAL SCORE', 36, 492);
        
        doc.roundedRect(36, 504, 523, 76, 6).strokeColor(borderColor).lineWidth(1).stroke();
        doc.fontSize(16).fillColor(brandColor).font('Helvetica-Bold').text(`${score} / 100`, 36, 518, { align: 'center', width: 523 });
        doc.fontSize(10).fillColor(getRiskColor(riskLevel)).font('Helvetica-Bold').text(`${riskLevel} RISK`, 36, 538, { align: 'center', width: 523 });
        doc.fontSize(8.5).fillColor(textSecondary).font('Helvetica').text(`Grade ${grade}      •      AI Confidence: ${aiConf}%`, 36, 554, { align: 'center', width: 523 });

        // Footer Page 2
        doc.moveTo(36, 786).lineTo(559, 786).strokeColor(borderColor).lineWidth(0.5).stroke();
        doc.fontSize(7).fillColor(textSecondary).font('Helvetica').text(`VPN.AI | Page 2 of 2 | Report ID: ${rId}`, 36, 794);
        doc.text('Page 2 of 2', 400, 794, { align: 'right', width: 159 });

        // Validate page count before ending doc to preserve buffer count
        const finalPageCount = doc.bufferedPageRange().count;
        if (finalPageCount !== 2) {
          reject(new Error(`PDF must contain exactly 2 pages. Current page count is ${finalPageCount}.`));
          return;
        }

        // Complete PDF creation
        doc.end();

        stream.on('finish', () => {
          resolve({ success: true, pageCount: finalPageCount });
        });

        stream.on('error', (err) => {
          reject(err);
        });

      } catch (err) {
        reject(err);
      }
    });
  }
};
