import React, { useState, useEffect } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { 
  ShieldAlert, Server, Network, Terminal, Cpu, FileText, 
  Settings, Users, History, Activity, Database, Key, HelpCircle, 
  Layers, HardDrive, ShieldCheck, Check, AlertTriangle 
} from 'lucide-react';
import Dialog from '../../components/common/Dialog';

export default function DynamicRouteViewer() {
  const location = useLocation();
  const params = useParams();
  const navigate = useNavigate();
  const path = location.pathname;

  const [logs, setLogs] = useState([]);
  const [jobs, setJobs] = useState([]);

  // Load audit logs and system status details
  useEffect(() => {
    fetch('/api/v1/system/logs')
      .then(res => res.json())
      .then(data => setLogs(data))
      .catch(() => {
        // Fallback for Demo Mode
        setLogs([
          { id: 'log-1', timestamp: new Date().toISOString(), userId: 'usr-1', action: 'USER_LOGIN', resource: 'Auth', result: 'Success' },
          { id: 'log-2', timestamp: new Date().toISOString(), userId: 'usr-2', action: 'PROJECT_CREATED', resource: 'Projects', result: 'Success' },
          { id: 'log-3', timestamp: new Date().toISOString(), userId: 'usr-2', action: 'TESTBED_STARTED', resource: 'Testbeds', result: 'Success' }
        ]);
      });

    fetch('/api/v1/system/jobs')
      .then(res => res.json())
      .then(data => setJobs(data))
      .catch(() => {
        setJobs([
          { id: 'job-1', name: 'PCAP Flow parsing task', status: 'Completed', progress: 100 },
          { id: 'job-2', name: 'AI Sequence Traffic estimation', status: 'Running', progress: 68 },
          { id: 'job-3', name: 'NIST Compliance Audit runner', status: 'Queued', progress: 0 }
        ]);
      });
  }, [path]);

  // Render Sub-Views based on path pattern matches
  const renderContent = () => {
    // --------------------------------------------------------
    // ADMIN SECTION ROUTES
    // --------------------------------------------------------
    if (path.startsWith('/admin')) {
      if (path.includes('system/health')) {
        return (
          <div className="flex flex-col gap-6">
            <h2 className="text-lg font-bold text-textPrimary uppercase tracking-wider">System Components Health</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 font-mono text-xs">
              {[
                { name: 'API Server Gateway', status: 'Healthy', color: 'text-successColor border-successColor/20 bg-successColor/10' },
                { name: 'Relational Store (Memory/SQLite)', status: 'Healthy', color: 'text-successColor border-successColor/20 bg-successColor/10' },
                { name: 'PCAP Storage Bucket', status: 'Healthy', color: 'text-successColor border-successColor/20 bg-successColor/10' },
                { name: 'AI Classification Worker', status: 'Healthy', color: 'text-successColor border-successColor/20 bg-successColor/10' },
                { name: 'Report Generation Engine', status: 'Healthy', color: 'text-successColor border-successColor/20 bg-successColor/10' },
                { name: 'Job Scheduling Queue', status: 'Healthy', color: 'text-successColor border-successColor/20 bg-successColor/10' }
              ].map((item, idx) => (
                <div key={idx} className={`p-4 border rounded-xl flex justify-between items-center ${item.color}`}>
                  <span>{item.name}</span>
                  <strong className="uppercase">{item.status}</strong>
                </div>
              ))}
            </div>
          </div>
        );
      }

      if (path.includes('system/logs')) {
        return (
          <div className="flex flex-col gap-6">
            <h2 className="text-lg font-bold text-textPrimary uppercase tracking-wider">Security Access logs</h2>
            <div className="bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs font-mono">
                  <thead>
                    <tr className="bg-bgTertiary text-textSecondary border-b border-borderColor">
                      <th className="py-2.5 px-3">Timestamp</th>
                      <th className="py-2.5 px-3">Operator ID</th>
                      <th className="py-2.5 px-3">Action</th>
                      <th className="py-2.5 px-3">Target Scope</th>
                      <th className="py-2.5 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-textPrimary text-[10px]">
                    {logs.map((log, idx) => (
                      <tr key={idx} className="border-b border-borderColor/40 hover:bg-bgTertiary/30">
                        <td className="py-3 px-3">{log.timestamp}</td>
                        <td className="py-3 px-3">{log.userId}</td>
                        <td className="py-3 px-3 font-semibold text-accentColor">{log.action}</td>
                        <td className="py-3 px-3">{log.resource}</td>
                        <td className="py-3 px-3"><span className="px-1.5 py-0.2 rounded bg-successColor/10 text-successColor border border-successColor/20 text-[9px]">Success</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
      }

      if (path.includes('jobs')) {
        return (
          <div className="flex flex-col gap-6">
            <h2 className="text-lg font-bold text-textPrimary uppercase tracking-wider">Background Ingestion Jobs</h2>
            <div className="grid grid-cols-1 gap-4 font-mono text-xs text-textSecondary">
              {jobs.map((job, idx) => (
                <div key={idx} className="p-4 bg-bgSecondary border border-borderColor rounded-xl flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <strong className="text-textPrimary text-xs block mb-1">{job.name}</strong>
                    <span>Job ID: {job.id} | Status: <span className="text-accentColor">{job.status}</span></span>
                  </div>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="w-32 bg-bgTertiary rounded-full h-2 overflow-hidden">
                      <div className="bg-accentColor h-full" style={{ width: `${job.progress}%` }}></div>
                    </div>
                    <strong>{job.progress}%</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      // Default Admin page overview
      return (
        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-extrabold text-textPrimary uppercase tracking-wider">System Administration Console</h2>
          <p className="text-xs text-textSecondary">Monitor system resources, background classification jobs, and audit logs.</p>
          <div className="grid grid-cols-3 gap-4 text-xs font-mono">
            <button onClick={() => navigate('/admin/system/health')} className="p-4 bg-bgSecondary border border-borderColor hover:border-accentColor/40 text-left rounded-xl">
              <span className="block text-textSecondary mb-2 uppercase text-[9px]">System Health</span>
              <strong className="text-successColor font-bold">ALL SYSTEMS OPERATIONAL</strong>
            </button>
            <button onClick={() => navigate('/admin/jobs')} className="p-4 bg-bgSecondary border border-borderColor hover:border-accentColor/40 text-left rounded-xl">
              <span className="block text-textSecondary mb-2 uppercase text-[9px]">Active Jobs</span>
              <strong className="text-textPrimary font-bold">{jobs.filter(j => j.status === 'Running').length} Running</strong>
            </button>
            <button onClick={() => navigate('/admin/system/logs')} className="p-4 bg-bgSecondary border border-borderColor hover:border-accentColor/40 text-left rounded-xl">
              <span className="block text-textSecondary mb-2 uppercase text-[9px]">Access Logs</span>
              <strong className="text-textPrimary font-bold">{logs.length} Total Logs</strong>
            </button>
          </div>
        </div>
      );
    }

    // --------------------------------------------------------
    // SETTINGS SECTION ROUTES
    // --------------------------------------------------------
    if (path.startsWith('/dashboard/settings')) {
      return (
        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-bold text-textPrimary uppercase tracking-wider">Operator Settings & Credentials</h2>
          <div className="p-5 bg-bgSecondary border border-borderColor rounded-xl flex flex-col gap-4 text-xs">
            {path.includes('profile') && (
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-textPrimary uppercase">Operator Profile Details</span>
                <p className="text-textSecondary">Manage profile names, validation email addresses, and metadata references.</p>
              </div>
            )}
            {path.includes('security') && (
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-textPrimary uppercase">Credentials & Multi-Factor Auth</span>
                <p className="text-textSecondary">Setup 2FA authenticator secret keys, rotate login credentials, and inspect sessions.</p>
              </div>
            )}
            {path.includes('api') && (
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-textPrimary uppercase">REST API Keys Manager</span>
                <p className="text-textSecondary">Generate secure tokens to interface with compliance decoders automatically.</p>
              </div>
            )}
            {!path.includes('profile') && !path.includes('security') && !path.includes('api') && (
              <div>Select a configuration page from the operator preferences.</div>
            )}
          </div>
        </div>
      );
    }

    // --------------------------------------------------------
    // ORGANIZATION SECTION ROUTES
    // --------------------------------------------------------
    if (path.startsWith('/dashboard/organization')) {
      return (
        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-bold text-textPrimary uppercase tracking-wider">Organization Console</h2>
          <div className="p-5 bg-bgSecondary border border-borderColor rounded-xl flex flex-col gap-4 text-xs">
            {path.includes('overview') && (
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-textPrimary uppercase">Organization Overview</span>
                <p className="text-textSecondary">Enterprise Name: <strong className="text-textPrimary">new gen security systems</strong></p>
                <p className="text-textSecondary">Status: <strong className="text-successColor">Active</strong> | Members count: <strong className="text-textPrimary">5</strong></p>
              </div>
            )}
            {path.includes('members') && (
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-textPrimary uppercase">Members Directory</span>
                <p className="text-textSecondary">Manage operator permission scopes, invite team members, and rotate security roles.</p>
              </div>
            )}
            {path.includes('billing') && (
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold text-textPrimary uppercase">Usage & Billing parameters</span>
                <p className="text-textSecondary">Current plan: <strong className="text-accentColor">Enterprise Pro (Lab Tier)</strong></p>
              </div>
            )}
            {!path.includes('overview') && !path.includes('members') && !path.includes('billing') && (
              <div>Organization configurations interface.</div>
            )}
          </div>
        </div>
      );
    }

    // Fallback page
    return (
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-bold text-textPrimary uppercase tracking-wider">CipherScope Diagnostic View</h2>
        <p className="text-xs text-textSecondary">
          Active Endpoint Path: <strong className="text-textPrimary font-mono">{path}</strong>
        </p>
        <div className="p-4 bg-bgSecondary border border-borderColor rounded-xl text-xs text-textSecondary leading-relaxed">
          This page represents the technical layout of the CipherScope network intelligence module, referencing mock databases.
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 md:p-8 max-w-[1200px] mx-auto w-full box-border">
      {renderContent()}
    </div>
  );
}
