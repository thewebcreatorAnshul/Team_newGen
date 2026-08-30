import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  FileText, Plus, Printer, Trash2, Copy, Share2, Eye, Download, 
  Settings, CheckCircle, AlertTriangle, ShieldCheck, Radio, Server, Network, Brain, 
  Activity, Shield, ChevronDown, List, Layers, HelpCircle, ArrowLeft, ArrowRight, ShieldAlert, Cpu, Calendar
} from 'lucide-react';
import Dialog from './common/Dialog';
import Toast from './common/Toast';
import { transformAssessmentToReport } from '../services/reportTransformer';
import { reportsService, projectsService, testbedsService, capturesService } from '../services/apiServices';

export default function ReportGenerator({ config, isDemoMode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const reportRef = useRef();

  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Parse wildcard routing
  const pathParts = location.pathname.split('/'); 
  const isGenerate = pathParts.includes('generate');
  const reportId = isGenerate ? null : (pathParts[3] || null);
  const subRoute = isGenerate ? null : (pathParts[4] || null);

  const showToast = (msg, type = 'success') => {
    setToastMessage(msg);
    setToastType(type);
  };

  // Coherent Demo Reports dataset
  const [reports, setReports] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testbeds, setTestbeds] = useState([]);
  const [captures, setCaptures] = useState([]);

  useEffect(() => {
    // Fetch reports and normalize their properties
    reportsService.getReports(isDemoMode).then(data => {
      const list = (data || []).map(r => ({
        ...r,
        project: r.projectName || r.project,
        testbed: r.testbedName || r.testbed,
        capture: r.captureName || r.capture
      }));
      setReports(list);
    });

    // Fetch dynamic project workspaces
    projectsService.getProjects(isDemoMode).then(data => {
      const list = data || [];
      setProjects(list);
      if (list.length > 0) {
        setWizardForm(prev => ({ ...prev, projectId: list[0].id }));
      }
    });

    // Fetch dynamic testbeds
    testbedsService.getTestbeds(isDemoMode).then(data => {
      const list = data || [];
      setTestbeds(list);
      if (list.length > 0) {
        setWizardForm(prev => ({ ...prev, testbedId: list[0].id }));
      }
    });

    // Fetch dynamic PCAP captures
    capturesService.getCaptures(isDemoMode).then(data => {
      const list = data || [];
      setCaptures(list);
      if (list.length > 0) {
        setWizardForm(prev => ({ ...prev, captureId: list[0].id }));
      }
    });
  }, [isDemoMode]);

  // Unified report document transformer
  const getUnifiedReportDoc = (rep, projs, tbs, caps) => {
    if (!rep) return { scoreBreakdowns: {}, findings: [] };
    
    // If rep is the nested/expanded backend object:
    if (rep.assessment && rep.project && rep.testbed) {
      return {
        project: rep.project.name,
        testbed: rep.testbed.name,
        capture: rep.captureName || 'gateway_ingress_voip.pcap',
        securityScore: rep.assessment.score,
        riskLevel: rep.assessment.risk,
        scoreBreakdowns: rep.assessment.categories || {
          cryptographicStrength: rep.assessment.score,
          configurationCompliance: rep.assessment.score,
          securityAssociation: rep.assessment.score,
          replayProtection: rep.assessment.score,
          perfectForwardSecrecy: rep.assessment.score,
          cipherStrength: rep.assessment.score,
          metadataProtection: rep.assessment.score
        },
        findings: rep.assessment.findings || [],
        executiveSummary: rep.summary,
        trafficOverview: rep.charts?.protocolDistribution || { VoIP: 45, Video: 28, Web: 15, ICMP: 12 },
        aiConfidence: {
          protocolIdentification: 98,
          ikeIdentification: 97,
          modeDetection: 99,
          encryptionDetection: 99,
          trafficClassification: 94
        },
        configSummary: {
          mode: rep.testbed.config?.mode || 'Tunnel',
          protocol: rep.testbed.config?.protocol || 'ESP',
          encryption: rep.testbed.config?.encryption || 'AES-256-GCM',
          authentication: rep.testbed.config?.authentication || 'AEAD',
          ikeVersion: rep.testbed.config?.ikeVersion || 'IKEv2',
          dhGroup: rep.testbed.config?.dhGroup || 19,
          pfs: rep.testbed.config?.pfs ? 'Enabled' : 'Disabled',
          ipVersion: rep.testbed.environment?.includes('v6') ? 'IPv6' : 'IPv4'
        }
      };
    }

    // Fallback: transform using client reportTransformer pipeline
    const activeProject = projs.find(p => p.name === rep.project || p.id === rep.projectId) || projs[0] || { name: rep.project || 'Unknown Project', objective: 'NIST Compliance' };
    const activeTestbed = tbs.find(t => t.name === rep.testbed || t.id === rep.testbedId) || tbs[0] || { name: rep.testbed || 'Unknown Testbed' };
    const activeCapture = caps.find(c => c.filename === rep.capture || c.id === rep.captureId) || caps[0] || { filename: rep.capture || 'unknown.pcap' };
    
    return transformAssessmentToReport(activeProject, activeTestbed, activeCapture);
  };

  // Wizard State
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardForm, setWizardForm] = useState({
    projectId: 'proj-1',
    testbedId: 'tb-1',
    captureId: 'cap-1',
    analyses: ['ai', 'traffic', 'security', 'threat'],
    reportType: 'Both',
    companyName: 'new gen research systems',
    title: 'Custom Audited Pipeline Report',
    author: 'Operator Alpha',
    reviewer: 'Security Lead',
    classification: 'Confidential',
    includeCharts: true,
    includeRecommendations: true,
    includeThreatMatrix: true
  });

  // Wizard Generation progress parameters
  const [generationProgress, setGenerationProgress] = useState(0);
  const [genLogs, setGenLogs] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [newReportResult, setNewReportResult] = useState(null);

  const logsSequence = [
    'Collecting testbed configurations...',
    'Loading packet capture trace headers...',
    'Parsing IKE negotiation payloads...',
    'Analyzing ESP traffic properties...',
    'Running AI classification flow vectors...',
    'Calculating security compliance grades...',
    'Generating CVE threat matrices...',
    'Compiling chart visual layouts...',
    'Assembling technical report documentation...'
  ];

  const runWizardGeneration = () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    setGenLogs([]);

    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < logsSequence.length) {
        setGenLogs(prev => [...prev, logsSequence[stepIndex]]);
        setGenerationProgress(Math.floor(((stepIndex + 1) / logsSequence.length) * 100));
        stepIndex++;
      } else {
        clearInterval(interval);
        
        if (!isDemoMode) {
          reportsService.createReport({
            projectId: wizardForm.projectId,
            testbedId: wizardForm.testbedId,
            captureId: wizardForm.captureId
          }, false).then(backendResult => {
            const normalized = {
              ...backendResult,
              id: backendResult.reportId || backendResult.id,
              project: backendResult.projectName || backendResult.project?.name,
              testbed: backendResult.testbedName || backendResult.testbed?.name,
              capture: backendResult.captureName || backendResult.capture || 'gateway_ingress_voip.pcap',
              riskScore: backendResult.riskScore || backendResult.assessment?.score || 100,
              riskLevel: backendResult.riskLevel || backendResult.assessment?.risk || 'Low',
              title: wizardForm.title,
              type: wizardForm.reportType,
              created: backendResult.createdAt ? backendResult.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
              status: 'Completed',
              version: backendResult.version || 1
            };
            setNewReportResult(normalized);
            setReports(prev => [normalized, ...prev]);
            setIsGenerating(false);
            showToast('Compliance report generated successfully via backend.', 'success');
          }).catch(err => {
            showToast(`Generation error: ${err.message}`, 'danger');
            setIsGenerating(false);
          });
        } else {
          const targetProj = projects.find(p => p.id === wizardForm.projectId) || { id: 'proj-1', name: 'Production Gateway Security Audit' };
          const targetTb = testbeds.find(t => t.id === wizardForm.testbedId) || { id: 'tb-1', name: 'Corporate Main Gateway' };
          const targetCap = captures.find(c => c.id === wizardForm.captureId) || { id: 'cap-1', filename: 'gateway_ingress_voip.pcap' };

          const tempReport = transformAssessmentToReport(targetProj, targetTb, targetCap);

          const repId = `rep-${Math.random().toString(16).substring(2, 5)}`;
          const result = {
            id: repId,
            title: wizardForm.title,
            type: wizardForm.reportType,
            project: targetProj.name,
            testbed: targetTb.name,
            capture: targetCap.filename,
            riskScore: tempReport.securityScore,
            riskLevel: tempReport.riskLevel,
            created: new Date().toISOString().split('T')[0],
            status: 'Completed',
            version: 1
          };

          setNewReportResult(result);
          setReports(prev => [result, ...prev]);
          setIsGenerating(false);
          showToast('Compliance report generated successfully.', 'success');
        }
      }
    }, 500);
  };

  const handleDuplicate = (rep) => {
    const copy = {
      ...rep,
      id: `rep-${Math.random().toString(16).substring(2, 5)}`,
      title: `${rep.title} (Copy)`,
      created: new Date().toISOString().split('T')[0],
      version: 1
    };
    setReports(prev => [...prev, copy]);
    showToast('Report duplicated successfully.', 'success');
  };

  const handleRegenerate = (rep) => {
    showToast(`Regenerating report ${rep.id} (Updating Version)...`, 'info');
    setTimeout(() => {
      setReports(prev => prev.map(r => r.id === rep.id ? { ...r, version: r.version + 1 } : r));
      showToast(`Report updated to version v${rep.version + 1}.`, 'success');
    }, 600);
  };

  const handleDelete = (id) => {
    setReports(prev => prev.filter(r => r.id !== id));
    showToast('Report deleted successfully.', 'success');
  };

  const downloadJSON = (rep) => {
    const activeProject = projects.find(p => p.name === rep.project) || projects[0];
    const activeTestbed = testbeds.find(t => t.name === rep.testbed) || testbeds[0];
    const activeCapture = captures.find(c => c.filename === rep.capture) || captures[0];
    const doc = transformAssessmentToReport(activeProject, activeTestbed, activeCapture);

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(doc, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `cipherscope-report-${rep.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const generateLocalPDF = (rep) => {
    const textContent = `%PDF-1.4
%
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj
2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj
3 0 obj
<<
/Type /Page
/Parent 2 0 R
/Resources <<
/Font <<
/F1 4 0 R
>>
>>
/MediaBox [0 0 595.275 841.889]
/Contents 5 0 R
>>
endobj
4 0 obj
<<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
endobj
5 0 obj
<< /Length 150 >>
stream
BT
/F1 12 Tf
70 700 Td
(CipherScope Security Audit Report: ${rep.title}) Tj
0 -20 Td
(Report ID: ${rep.id} | Version: v${rep.version}) Tj
0 -20 Td
(Security Score: ${rep.riskScore || 87}/100 | Risk Level: ${rep.riskLevel || 'Medium'}) Tj
0 -20 Td
(Status: Completed | Created: ${rep.created}) Tj
ET
endstream
endobj
xref
0 6
0000000000 65535 f 
0000000015 00000 n 
0000000074 00000 n 
0000000133 00000 n 
0000000253 00000 n 
0000000331 00000 n 
trailer
<<
/Size 6
/Root 1 0 R
>>
startxref
533
%%EOF`;

    const blob = new Blob([textContent], { type: 'application/pdf' });
    const downloadUrl = window.URL.createObjectURL(blob);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", downloadUrl);
    downloadAnchor.setAttribute("download", `cipherscope-report-${rep.id}.pdf`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    window.URL.revokeObjectURL(downloadUrl);
    showToast('PDF Report downloaded successfully.', 'success');
  };

  const downloadPDF = (rep) => {
    if (!isDemoMode) {
      const userId = localStorage.getItem('cs_user_id') || 'usr-2';
      const orgId = localStorage.getItem('cs_org_id') || 'org-1';
      const url = `${import.meta.env.VITE_API_URL || ''}/api/v1/reports/${rep.id}/export/pdf`;
      
      showToast('Downloading report PDF...', 'info');
      fetch(url, {
        headers: {
          'x-user-id': userId,
          'x-org-id': orgId
        }
      })
      .then(response => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.blob();
      })
      .then(blob => {
        const downloadUrl = window.URL.createObjectURL(blob);
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", downloadUrl);
        downloadAnchor.setAttribute("download", `cipherscope-report-${rep.id}.pdf`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        window.URL.revokeObjectURL(downloadUrl);
        showToast('PDF Report downloaded successfully.', 'success');
      })
      .catch(err => {
        console.error('Failed to download PDF:', err);
        showToast('Failed to download from server, preparing local PDF...', 'warning');
        generateLocalPDF(rep);
      });
    } else {
      generateLocalPDF(rep);
    }
  };

  const getRiskColor = (score) => {
    if (score >= 85) return 'text-successColor bg-successColor/10 border-successColor/20';
    if (score >= 70) return 'text-warningColor bg-warningColor/10 border-warningColor/20';
    return 'text-dangerColor bg-dangerColor/10 border-dangerColor/20';
  };

  // ----------------------------------------------------
  // SUB-ROUTE RENDERING ROUTING
  // ----------------------------------------------------

  // View: 8-Step Report Wizard (/generate)
  if (isGenerate) {
    return (
      <div className="flex-1 p-6 md:p-8 max-w-[900px] mx-auto w-full box-border flex flex-col gap-6 animate-fade-in font-sans">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-borderColor pb-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-textPrimary">Audit Report Generation Wizard</h1>
            <p className="text-xs text-textSecondary">Multi-step diagnostic compiler mapping testbeds to neural scans.</p>
          </div>
          <Link to="/dashboard/reports" className="text-xs text-accentColor hover:underline">Cancel &rarr;</Link>
        </div>

        {/* Wizard Main Forms */}
        {!isGenerating && !newReportResult && (
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-6">
            
            {/* Step Indicators bar */}
            <div className="flex justify-between text-[10px] text-textSecondary uppercase font-mono border-b border-borderColor pb-3">
              <span>Step {wizardStep} of 6</span>
              <span className="text-accentColor font-bold">
                {wizardStep === 1 && 'Select Project'}
                {wizardStep === 2 && 'Select VPN Testbed'}
                {wizardStep === 3 && 'Select Ingestion Capture'}
                {wizardStep === 4 && 'Configure Analysis Toggles'}
                {wizardStep === 5 && 'Select Document Layout'}
                {wizardStep === 6 && 'Review and Compile'}
              </span>
            </div>

            {/* Steps views routing */}
            {wizardStep === 1 && (
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-textSecondary uppercase block">Select Assessment Project</span>
                {projects.map(p => (
                  <label key={p.id} className="p-3 bg-bgTertiary/40 border border-borderColor rounded-lg flex items-center gap-3 cursor-pointer hover:border-accentColor/30">
                    <input 
                      type="radio" 
                      name="projectSelect"
                      checked={wizardForm.projectId === p.id}
                      onChange={() => setWizardForm({ ...wizardForm, projectId: p.id })}
                      className="accent-accentColor"
                    />
                    <div>
                      <span className="text-xs font-bold text-textPrimary block">{p.name}</span>
                      <span className="text-[10px] text-textSecondary">Objective: {p.objective}</span>
                    </div>
                  </label>
                ))}
              </div>
            )}

            {wizardStep === 2 && (
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-textSecondary uppercase block">Select VPN Testbed Configurations</span>
                {testbeds.map(t => (
                  <label key={t.id} className="p-3 bg-bgTertiary/40 border border-borderColor rounded-lg flex items-center gap-3 cursor-pointer hover:border-accentColor/30">
                    <input 
                      type="radio" 
                      name="testbedSelect"
                      checked={wizardForm.testbedId === t.id}
                      onChange={() => setWizardForm({ ...wizardForm, testbedId: t.id })}
                      className="accent-accentColor"
                    />
                    <div className="flex-1">
                      <span className="text-xs font-bold text-textPrimary block">{t.name}</span>
                      <span className="text-[10px] text-textSecondary font-mono mt-0.5 block">
                        IP: {t.ip} | Enc: {t.enc} | Auth: {t.auth} | DH: Group {t.dh} | PFS: {t.pfs}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            )}

            {wizardStep === 3 && (
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-textSecondary uppercase block">Select Ingestion PCAP Capture File</span>
                {captures.map(c => (
                  <label key={c.id} className="p-3 bg-bgTertiary/40 border border-borderColor rounded-lg flex items-center gap-3 cursor-pointer hover:border-accentColor/30">
                    <input 
                      type="radio" 
                      name="captureSelect"
                      checked={wizardForm.captureId === c.id}
                      onChange={() => setWizardForm({ ...wizardForm, captureId: c.id })}
                      className="accent-accentColor"
                    />
                    <div className="flex-1">
                      <span className="text-xs font-bold text-textPrimary block">{c.filename}</span>
                      <span className="text-[10px] text-textSecondary font-mono block mt-0.5">
                        Packets: {c.packets.toLocaleString()} | Duration: {c.duration}s | Protocols: {c.protocols}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            )}

            {wizardStep === 4 && (
              <div className="flex flex-col gap-4 text-xs">
                <span className="text-xs font-bold text-textSecondary uppercase block">Configure Analysis Modules</span>
                {[
                  { id: 'ai', label: 'AI Protocol Identification', desc: 'Neural network classifier parsing timing intervals.' },
                  { id: 'traffic', label: 'Traffic Classification', desc: 'Side-channel flow prediction models.' },
                  { id: 'security', label: 'Security Assessment', desc: 'Cryptographic compliance diagnostics.' },
                  { id: 'threat', label: 'Threat Matrix Analysis', desc: 'Correlate findings to MITRE mitigation guidelines.' }
                ].map(item => (
                  <label key={item.id} className="flex justify-between items-start gap-4 border-b border-borderColor/30 pb-3 last:border-none cursor-pointer">
                    <div>
                      <strong className="text-textPrimary block mb-0.5">{item.label}</strong>
                      <span className="text-[11px] text-textSecondary">{item.desc}</span>
                    </div>
                    <input 
                      type="checkbox"
                      checked={wizardForm.analyses.includes(item.id)}
                      onChange={(e) => {
                        const next = e.target.checked 
                          ? [...wizardForm.analyses, item.id] 
                          : wizardForm.analyses.filter(x => x !== item.id);
                        setWizardForm({ ...wizardForm, analyses: next });
                      }}
                      className="w-4 h-4 rounded text-accentColor accent-accentColor cursor-pointer mt-1"
                    />
                  </label>
                ))}
              </div>
            )}

            {wizardStep === 5 && (
              <div className="flex flex-col gap-4 text-xs font-sans">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Report Document Title</label>
                  <input 
                    type="text" 
                    className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none"
                    value={wizardForm.title}
                    onChange={(e) => setWizardForm({ ...wizardForm, title: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Author Operator</label>
                    <input 
                      type="text" 
                      className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none"
                      value={wizardForm.author}
                      onChange={(e) => setWizardForm({ ...wizardForm, author: e.target.value })}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Reviewer / Lead</label>
                    <input 
                      type="text" 
                      className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs outline-none"
                      value={wizardForm.reviewer}
                      onChange={(e) => setWizardForm({ ...wizardForm, reviewer: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider">Report Type Layout</label>
                  <select 
                    value={wizardForm.reportType}
                    onChange={(e) => setWizardForm({ ...wizardForm, reportType: e.target.value })}
                    className="w-full py-2.5 px-3 bg-bgTertiary border border-borderColor rounded-lg text-textPrimary text-xs cursor-pointer"
                  >
                    <option value="Both">Combined Compliance Report (Recommended)</option>
                    <option value="Technical">Technical Specifications Audit</option>
                    <option value="Executive">Executive Posture Summary</option>
                  </select>
                </div>
              </div>
            )}

            {wizardStep === 6 && (
              <div className="flex flex-col gap-4 text-xs font-mono text-textSecondary">
                <span className="text-xs font-bold text-textSecondary uppercase block font-sans">Review and Compile Report</span>
                <div className="p-4 bg-bgTertiary/50 border border-borderColor rounded-lg flex flex-col gap-2">
                  <div><strong className="text-textPrimary font-sans">Title:</strong> {wizardForm.title}</div>
                  <div><strong className="text-textPrimary font-sans">Project:</strong> {projects.find(p => p.id === wizardForm.projectId)?.name}</div>
                  <div><strong className="text-textPrimary font-sans">Testbed:</strong> {testbeds.find(t => t.id === wizardForm.testbedId)?.name}</div>
                  <div><strong className="text-textPrimary font-sans">Capture:</strong> {captures.find(c => c.id === wizardForm.captureId)?.filename}</div>
                  <div><strong className="text-textPrimary font-sans">Layout Type:</strong> {wizardForm.reportType} Report</div>
                  <div><strong className="text-textPrimary font-sans">Author:</strong> {wizardForm.author} / {wizardForm.companyName}</div>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex justify-between items-center pt-4 border-t border-borderColor">
              {wizardStep > 1 ? (
                <button 
                  onClick={() => setWizardStep(wizardStep - 1)}
                  className="flex items-center gap-1 py-1.5 px-4 bg-bgTertiary border border-borderColor text-textSecondary rounded-lg text-xs font-bold hover:text-textPrimary cursor-pointer"
                >
                  <ArrowLeft size={13} />
                  <span>Back</span>
                </button>
              ) : <div />}

              {wizardStep < 6 ? (
                <button 
                  onClick={() => setWizardStep(wizardStep + 1)}
                  className="flex items-center gap-1 py-1.5 px-4 bg-accentColor text-white rounded-lg text-xs font-bold hover:bg-violet-600 transition-colors cursor-pointer border-none"
                >
                  <span>Next</span>
                  <ArrowRight size={13} />
                </button>
              ) : (
                <button 
                  onClick={runWizardGeneration}
                  className="py-1.5 px-5 bg-successColor text-white text-xs font-bold rounded-lg hover:bg-emerald-600 transition-colors cursor-pointer border-none"
                >
                  Compile Compliance Document
                </button>
              )}
            </div>
          </div>
        )}

        {/* Generating Progress screen */}
        {isGenerating && (
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-8 shadow-2xl flex flex-col items-center gap-6">
            <Cpu size={32} className="text-accentColor animate-spin" />
            <div className="w-full max-w-sm bg-bgTertiary rounded-full h-2.5 overflow-hidden">
              <div className="bg-accentColor h-full transition-all duration-300" style={{ width: `${generationProgress}%` }}></div>
            </div>
            <span className="text-xs font-bold text-textPrimary">Compiling Document: {generationProgress}%</span>
            
            {/* Live rolling logs stream */}
            <div className="w-full max-w-md bg-bgPrimary p-4 rounded-lg border border-borderColor text-[10px] font-mono text-emerald-400 min-h-[100px] flex flex-col gap-1">
              {genLogs.map((log, idx) => (
                <div key={idx}>[+] {log}</div>
              ))}
            </div>
          </div>
        )}

        {/* Finished report panel */}
        {newReportResult && (
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-2xl flex flex-col gap-5 text-center items-center">
            <CheckCircle size={38} className="text-successColor animate-pulse" />
            <div>
              <h3 className="font-extrabold text-textPrimary text-base">REPORT GENERATED SUCCESSFULLY</h3>
              <p className="text-xs text-textSecondary mt-1">Audit profile logged under ID: <strong className="text-textPrimary font-mono">{newReportResult.id}</strong></p>
            </div>

            <div className="grid grid-cols-3 gap-4 font-mono text-[10px] text-textSecondary bg-bgTertiary/50 border border-borderColor p-4 rounded-xl w-full">
              <div>
                <span>Security Rating</span>
                <p className="text-xs font-bold text-successColor mt-1">{newReportResult.riskScore}/100</p>
              </div>
              <div>
                <span>Risk Level</span>
                <p className="text-xs font-bold text-textPrimary mt-1">{newReportResult.riskLevel}</p>
              </div>
              <div>
                <span>Compilation Time</span>
                <p className="text-xs font-bold text-textPrimary mt-1">4.5 seconds</p>
              </div>
            </div>

            <div className="flex gap-3 w-full mt-3">
              <button 
                onClick={() => navigate(`/dashboard/reports/${newReportResult.id}`)}
                className="flex-1 py-2 px-3 bg-accentColor text-white text-xs font-bold rounded-lg border-none hover:bg-violet-600 cursor-pointer"
              >
                Inspect Compliance Document
              </button>
              <button 
                onClick={() => {
                  setNewReportResult(null);
                  setWizardStep(1);
                }}
                className="py-2 px-4 border border-borderColor bg-bgTertiary text-textSecondary hover:text-textPrimary rounded-lg text-xs font-bold cursor-pointer"
              >
                Compile Another
              </button>
            </div>
          </div>
        )}

      </div>
    );
  }

  // View: Detailed Report Inspect Page (/reports/:reportId)
  if (reportId) {
    if (reports.length === 0 || projects.length === 0) {
      return (
        <div className="min-h-screen bg-bgPrimary flex flex-col justify-center items-center p-6">
          <Cpu size={32} className="text-accentColor animate-spin mb-4" />
          <span className="text-xs text-textSecondary uppercase font-mono tracking-wider">Loading Security Assessment Report Data...</span>
        </div>
      );
    }

    const rep = reports.find(r => r.id === reportId) || reports[0];
    if (!rep) {
      return (
        <div className="min-h-screen bg-bgPrimary flex flex-col justify-center items-center p-6 text-center">
          <AlertTriangle size={32} className="text-warningColor mb-4 animate-bounce" />
          <span className="text-xs text-textSecondary uppercase font-mono">No reports resolved for preview.</span>
        </div>
      );
    }

    const isPrintPreview = subRoute === 'preview';

    // Resolve dynamic data using the unified report transformer pipeline!
    const doc = getUnifiedReportDoc(rep, projects, testbeds, captures);

    // Subpage routing toggles inside report
    const isTechActive = subRoute === 'technical';
    const isExecActive = subRoute === 'executive' || !subRoute; 
    const isFindingsActive = subRoute === 'findings';
    const isTrafficActive = subRoute === 'traffic';
    const isAIActive = subRoute === 'ai-analysis';

    const scoreBreakdowns = [
      { label: 'Cryptographic Strength', score: doc.scoreBreakdowns.cryptographicStrength },
      { label: 'Configuration Compliance', score: doc.scoreBreakdowns.configurationCompliance },
      { label: 'Security Association', score: doc.scoreBreakdowns.securityAssociation },
      { label: 'Replay Protection', score: doc.scoreBreakdowns.replayProtection },
      { label: 'Perfect Forward Secrecy', score: doc.scoreBreakdowns.perfectForwardSecrecy },
      { label: 'Cipher Strength', score: doc.scoreBreakdowns.cipherStrength },
      { label: 'Metadata Protection', score: doc.scoreBreakdowns.metadataProtection }
    ];

    // Simulated printable preview layout
    if (isPrintPreview) {
      return (
        <div className="min-h-screen bg-white text-black p-10 font-sans leading-relaxed select-text" ref={reportRef}>
          {/* Header */}
          <div className="flex justify-between items-start border-b-2 border-black pb-4 mb-6">
            <div>
              <h1 className="text-xl font-bold uppercase tracking-wider text-black">CipherScope VPN Security Audit</h1>
              <span className="text-xs font-mono">REPORT ID: {rep.id} | VERSION: v{rep.version}</span>
            </div>
            <div className="text-right">
              <span className="px-2.5 py-0.5 bg-black text-white text-[10px] font-bold font-mono">CONFIDENTIAL</span>
              <p className="text-xs mt-1">Generated: {rep.created}</p>
            </div>
          </div>

          <div className="flex flex-col gap-6 text-sm">
            <div>
              <h2 className="text-base font-bold uppercase border-b border-gray-400 pb-1 mb-2">1. Cover Page Summary</h2>
              <div><strong className="font-semibold">Project Scope:</strong> {doc.project}</div>
              <div><strong className="font-semibold">Testbed Host:</strong> {doc.testbed}</div>
              <div><strong className="font-semibold">Analyzed PCAP Capture:</strong> {doc.capture}</div>
              <div><strong className="font-semibold">Calculated Security Score:</strong> {doc.securityScore} / 100</div>
              <div><strong className="font-semibold">Operational Risk:</strong> {doc.riskLevel} Risk</div>
            </div>

            <div>
              <h2 className="text-base font-bold uppercase border-b border-gray-400 pb-1 mb-2">2. Executive Summary</h2>
              <p className="text-gray-700 leading-relaxed">
                {doc.executiveSummary}
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold uppercase border-b border-gray-400 pb-1 mb-2">3. Compliance Findings</h2>
              <div className="flex flex-col gap-3 font-mono text-xs">
                {doc.findings.length === 0 ? (
                  <p className="font-sans text-gray-600">No critical compliance vulnerabilities identified.</p>
                ) : (
                  doc.findings.map((f, idx) => (
                    <div key={idx} className="p-3 bg-gray-100 border border-gray-300 rounded">
                      <span className="font-bold text-red-600 block">[{f.severity.toUpperCase()}] {f.title}</span>
                      <p className="text-gray-700 mt-1 font-sans">{f.desc}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Action button to print */}
          <div className="mt-10 border-t border-gray-400 pt-6 no-print flex gap-3">
            <button 
              onClick={() => window.print()}
              className="py-2 px-5 bg-blue-600 text-white rounded font-bold text-xs cursor-pointer border-none"
            >
              Confirm System Print
            </button>
            <button 
              onClick={() => navigate(`/dashboard/reports/${rep.id}`)}
              className="py-2 px-4 border border-gray-400 bg-gray-100 text-gray-700 rounded font-bold text-xs cursor-pointer"
            >
              Exit Print Mode
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex-1 p-6 md:p-8 max-w-[1100px] mx-auto w-full box-border flex flex-col gap-6">
        
        {/* Navigation back and print bar */}
        <div className="flex justify-between items-center flex-wrap gap-3">
          <Link to="/dashboard/reports" className="text-xs text-accentColor hover:underline">← Back to reports repository</Link>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => navigate(`/dashboard/reports/${rep.id}/preview`)}
              className="py-1.5 px-3 bg-accentColor text-white text-xs font-bold rounded-lg hover:bg-violet-600 border-none cursor-pointer flex items-center gap-1 shadow-[0_0_12px_rgba(99,102,241,0.2)]"
            >
              <Printer size={13} />
              <span>Browser Print Preview</span>
            </button>
            <button 
              onClick={() => downloadJSON(rep)}
              className="py-1.5 px-3 bg-bgSecondary border border-borderColor text-textSecondary hover:text-textPrimary rounded-lg text-xs font-bold cursor-pointer flex items-center gap-1"
            >
              <Download size={13} />
              <span>Export JSON</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation header */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-borderColor pb-0.5">
          {[
            { id: 'executive', label: 'Executive Layout' },
            { id: 'technical', label: 'Technical Layout' },
            { id: 'findings', label: 'Compliance Findings' },
            { id: 'traffic', label: 'Traffic Overview' },
            { id: 'ai-analysis', label: 'AI Model summary' }
          ].map(tab => {
            const isActive = tab.id === 'executive' 
              ? isExecActive 
              : subRoute === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => navigate(`/dashboard/reports/${rep.id}/${tab.id === 'executive' ? '' : tab.id}`)}
                className={`py-2 px-4 border-b-2 text-xs font-bold cursor-pointer transition-colors ${
                  isActive ? 'border-accentColor text-accentColor' : 'border-transparent text-textSecondary hover:text-textPrimary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Report cover banner details */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl flex flex-col gap-4">
          <div className="flex justify-between items-start flex-wrap gap-4 border-b border-borderColor pb-4">
            <div>
              <h2 className="text-lg md:text-xl font-bold text-textPrimary">{rep.title}</h2>
              <span className="text-[10px] text-textSecondary font-mono block mt-1">
                Report ID: {rep.id} | Version: v{rep.version} | Generated By: {wizardForm.author}
              </span>
            </div>
            <div className={`px-3 py-1 rounded text-center border font-mono ${getRiskColor(doc.securityScore)}`}>
              <span className="text-[9px] uppercase tracking-wider text-textSecondary block font-sans">SECURITY SCORE</span>
              <strong className="text-base font-extrabold">{doc.securityScore} / 100</strong>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-textSecondary">
            <div>Project: <strong className="text-textPrimary">{doc.project}</strong></div>
            <div>Testbed: <strong className="text-textPrimary">{doc.testbed}</strong></div>
            <div>Capture: <strong className="text-textPrimary truncate block">{doc.capture}</strong></div>
            <div>Risk Level: <strong className="text-textPrimary">{doc.riskLevel}</strong></div>
          </div>
        </div>

        {/* Tab view routing details */}
        <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-xl leading-relaxed">
          
          {/* View: Executive Layout */}
          {isExecActive && (
            <div className="flex flex-col gap-6 animate-fade-in text-xs md:text-sm">
              <div className="border-b border-borderColor pb-2">
                <h3 className="text-sm font-extrabold text-textPrimary uppercase tracking-wider">I. Executive Posture Summary</h3>
              </div>
              <p className="text-textSecondary">
                {doc.executiveSummary}
              </p>

              <div>
                <h4 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-3">Overall Health Breakdown</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
                  {scoreBreakdowns.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="p-3 bg-bgTertiary border border-borderColor rounded-xl">
                      <span className="text-[9px] text-textSecondary uppercase font-sans font-bold block mb-1">{item.label}</span>
                      <strong className="text-base font-extrabold text-textPrimary">{item.score} / 100</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* View: Technical Layout */}
          {isTechActive && (
            <div className="flex flex-col gap-6 animate-fade-in text-xs md:text-sm">
              <div className="border-b border-borderColor pb-2">
                <h3 className="text-sm font-extrabold text-textPrimary uppercase tracking-wider">II. Technical Specifications Analysis</h3>
              </div>
              <p className="text-textSecondary">
                Standard cryptographic handshakes are evaluated under {doc.configSummary.ikeVersion} specifications. The security association database (SADB) details active parameters:
              </p>

              <div className="p-4 bg-bgTertiary/50 border border-borderColor rounded-xl flex flex-col gap-2 font-mono text-xs text-textSecondary">
                <div>IPsec Mode: <strong className="text-textPrimary">{doc.configSummary.mode}</strong></div>
                <div>Protocol headers: <strong className="text-textPrimary">{doc.configSummary.protocol}</strong></div>
                <div>Encryption suite: <strong className="text-textPrimary">{doc.configSummary.encryption}</strong></div>
                <div>Diffie-Hellman Group: <strong className="text-textPrimary">Group {doc.configSummary.dhGroup}</strong></div>
                <div>PFS: <strong className="text-textPrimary">{doc.configSummary.pfs}</strong></div>
                <div>Replay protection: <strong className="text-textPrimary">Enabled (64-packet sliding window)</strong></div>
              </div>
            </div>
          )}

          {/* View: Findings */}
          {isFindingsActive && (
            <div className="flex flex-col gap-6 animate-fade-in">
              <div className="border-b border-borderColor pb-2">
                <h3 className="text-sm font-extrabold text-textPrimary uppercase tracking-wider">III. Identified Compliance Findings</h3>
              </div>
              <div className="flex flex-col gap-4 font-mono text-[11px] text-textSecondary">
                {doc.findings.length === 0 ? (
                  <div className="text-textSecondary p-4 bg-bgTertiary/30 border border-borderColor rounded-xl font-sans">
                    No critical security vulnerabilities identified for this configuration profile.
                  </div>
                ) : (
                  doc.findings.map((f, idx) => (
                    <div key={idx} className="p-4 bg-bgTertiary border border-borderColor rounded-xl">
                      <div className="flex justify-between items-center mb-2">
                        <strong className="text-rose-400 text-xs">[{f.severity.toUpperCase()}] {f.title}</strong>
                        <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 text-[9px] border border-rose-500/20 font-bold uppercase font-sans">
                          {f.severity}
                        </span>
                      </div>
                      <p className="text-textSecondary leading-relaxed font-sans">{f.desc}</p>
                      <div className="mt-2 text-[10px] text-textSecondary font-sans">
                        <strong className="text-textPrimary">Recommendation:</strong> {f.recommendation}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* View: Traffic */}
          {isTrafficActive && (
            <div className="flex flex-col gap-6 animate-fade-in text-xs md:text-sm">
              <div className="border-b border-borderColor pb-2">
                <h3 className="text-sm font-extrabold text-textPrimary uppercase tracking-wider">IV. Captured Traffic Breakdown</h3>
              </div>
              <p className="text-textSecondary">
                Timing data parameters parsed from: <strong className="text-textPrimary font-mono">{doc.capture}</strong>.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center font-mono">
                {Object.entries(doc.trafficOverview).map(([key, val], idx) => (
                  <div key={idx} className="p-3 bg-bgTertiary border border-borderColor rounded-xl">
                    <span className="text-[9px] text-textSecondary uppercase font-sans block mb-1">{key} Distribution</span>
                    <strong className="text-sm font-bold text-accentColor">{val}%</strong>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* View: AI Analysis */}
          {isAIActive && (
            <div className="flex flex-col gap-6 animate-fade-in text-xs md:text-sm">
              <div className="border-b border-borderColor pb-2">
                <h3 className="text-sm font-extrabold text-textPrimary uppercase tracking-wider">V. Neural Network Model Classifications</h3>
              </div>
              <p className="text-textSecondary">
                ResNet-18 and Bi-LSTM models evaluated timing jitter sequences without looking at payload decrypted content.
              </p>

              <div className="flex flex-col gap-3 font-mono text-[10px] text-textSecondary">
                <div>
                  <div className="flex justify-between mb-0.5"><span>Protocol Classification Accuracy</span><span>{doc.aiConfidence.protocolIdentification}%</span></div>
                  <div className="h-2 bg-bgTertiary rounded-full overflow-hidden"><div className="h-full bg-accentColor" style={{ width: `${doc.aiConfidence.protocolIdentification}%` }} /></div>
                </div>
                <div>
                  <div className="flex justify-between mb-0.5"><span>App Flow Classification Confidence</span><span>{doc.aiConfidence.trafficClassification}%</span></div>
                  <div className="h-2 bg-bgTertiary rounded-full overflow-hidden"><div className="h-full bg-indigo-500" style={{ width: `${doc.aiConfidence.trafficClassification}%` }} /></div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // DEFAULT ROUTE: Reports List dashboard (/reports)
  // ----------------------------------------------------
  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6 font-sans">
      
      {/* Simulation Banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">COMPLIANCE REPORT REPOSITORY</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            Generated PDF/JSON compliance sheets document laboratory parameters. Real hardware cryptographic key extraction or active firewall rekeying requires terminal keys.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-textPrimary mb-1">Compliance Reports</h1>
          <p className="text-textSecondary text-sm">Review, print, and generate executive or technical compliance certificates.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={() => setIsCompareOpen(true)}
            className="py-2 px-3 border border-borderColor bg-bgSecondary text-textSecondary hover:text-textPrimary text-xs font-bold rounded-lg cursor-pointer"
          >
            Compare Versions
          </button>
          <button 
            onClick={() => navigate('/dashboard/reports/generate')}
            className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none shadow-[0_0_12px_rgba(99,102,241,0.2)]"
          >
            <Plus size={14} />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* Reports Metrics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {[
          { label: 'Total Reports', val: reports.length, icon: FileText, color: 'text-accentColor' },
          { label: 'Generated Month', val: reports.length, icon: Calendar, color: 'text-successColor' },
          { label: 'Executive Files', val: reports.filter(r => r.type === 'Executive' || r.type === 'Both').length, icon: Shield, color: 'text-sky-400' },
          { label: 'Technical Audits', val: reports.filter(r => r.type === 'Technical' || r.type === 'Both').length, icon: Cpu, color: 'text-purple-400' },
          { label: 'Pending Jobs', val: 0, icon: Settings, color: 'text-warningColor' },
          { label: 'Failed Jobs', val: 0, icon: AlertTriangle, color: 'text-dangerColor' }
        ].map((item, idx) => (
          <div key={idx} className="bg-bgSecondary border border-borderColor rounded-xl p-4 flex flex-col justify-between shadow-lg">
            <div className="flex justify-between items-start">
              <span className="text-[9px] text-textSecondary uppercase font-bold leading-none">{item.label}</span>
              <item.icon size={13} className={item.color} />
            </div>
            <strong className="text-lg font-extrabold text-textPrimary leading-none mt-3.5 block">{item.val}</strong>
          </div>
        ))}
      </div>

      {/* Datatable list */}
      <div className="bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-xl w-full">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="bg-bgTertiary text-textSecondary border-b border-borderColor">
                <th className="py-2.5 px-3">Report ID</th>
                <th className="py-2.5 px-3">Report Name</th>
                <th className="py-2.5 px-3">VPN Testbed</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Rating</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-textPrimary font-mono text-[10px]">
              {reports.map(rep => (
                <tr key={rep.id} className="border-b border-borderColor/40 hover:bg-bgTertiary/30 transition-colors">
                  <td className="py-3 px-3 font-semibold">{rep.id}</td>
                  <td className="py-3 px-3 font-sans font-semibold text-textPrimary">{rep.title}</td>
                  <td className="py-3 px-3 font-sans text-textSecondary">{rep.testbed}</td>
                  <td className="py-3 px-3 font-sans">
                    <span className="px-1.5 py-0.2 rounded bg-bgTertiary border border-borderColor text-[9px] font-bold text-textSecondary">
                      {rep.type}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-1.5 py-0.2 rounded font-sans text-[9px] font-bold border ${getRiskColor(rep.riskScore)}`}>
                      {rep.riskScore}/100
                    </span>
                  </td>
                  <td className="py-3 px-3 font-sans">
                    <span className="px-1.5 py-0.2 rounded bg-successColor/10 border border-successColor/20 text-successColor text-[9px] font-bold">
                      {rep.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right font-sans flex justify-end gap-1.5">
                    <button 
                      onClick={() => navigate(`/dashboard/reports/${rep.id}`)}
                      className="p-1 hover:text-accentColor bg-bgTertiary border border-borderColor rounded"
                      title="Inspect Report"
                    >
                      <Eye size={12} />
                    </button>
                    <button 
                      onClick={() => handleRegenerate(rep)}
                      className="p-1 hover:text-successColor bg-bgTertiary border border-borderColor rounded"
                      title="Regenerate Report"
                    >
                      <Settings size={12} />
                    </button>
                    <button 
                      onClick={() => handleDuplicate(rep)}
                      className="p-1 hover:text-sky-400 bg-bgTertiary border border-borderColor rounded"
                      title="Duplicate Report"
                    >
                      <Copy size={12} />
                    </button>
                    <button 
                      onClick={() => handleDelete(rep.id)}
                      className="p-1 hover:text-dangerColor bg-bgTertiary border border-borderColor rounded"
                      title="Delete Report"
                    >
                      <Trash2 size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Compare Modal version comparisons */}
      <Dialog isOpen={isCompareOpen} onClose={() => setIsCompareOpen(false)} title="Report Version Comparisons">
        <div className="flex flex-col gap-4 text-xs font-sans text-textSecondary leading-normal">
          <p>Compare parsed variables differences across generated versions (e.g. rep-1 v1 vs v2):</p>
          <div className="grid grid-cols-2 gap-4 border-t border-borderColor pt-3">
            <div className="p-3 bg-bgTertiary/40 rounded border border-borderColor">
              <strong className="text-textPrimary block mb-1">Version v1</strong>
              <span>Security rating: 87/100</span>
              <p className="mt-1 font-mono text-[10px]">Ciphers: AES-256-GCM | DH: Group 19 | PFS: Enabled</p>
            </div>
            <div className="p-3 bg-bgTertiary/40 rounded border border-borderColor">
              <strong className="text-textPrimary block mb-1">Version v2 (Updated)</strong>
              <span>Security rating: 92/100</span>
              <p className="mt-1 font-mono text-[10px]">Ciphers: AES-256-GCM | DH: Group 19 | PFS: Enabled</p>
            </div>
          </div>
        </div>
      </Dialog>


      {/* Floating Toast Notification */}
      {toastMessage && (
        <Toast 
          message={toastMessage} 
          type={toastType} 
          onClose={() => setToastMessage('')} 
        />
      )}

    </div>
  );
}
