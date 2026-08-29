import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal as TermIcon, Play, Square, Trash2, Download, 
  Cpu, Activity, Shield, Award, AlertTriangle, Key, Terminal 
} from 'lucide-react';

export default function CommandCenter() {
  const [isRunning, setIsRunning] = useState(false);
  const [packetsCount, setPacketsCount] = useState(48291);
  const [cpuUsage, setCpuUsage] = useState(12);
  const [memoryUsage, setMemoryUsage] = useState(2.4);
  const [progress, setProgress] = useState(100);
  const [commandInput, setCommandInput] = useState('');
  
  const terminalEndRef = useRef(null);

  // Initial simulated logs
  const [logs, setLogs] = useState([
    { time: '00:01:10', mod: 'cipherscope', txt: 'initializing analysis engine...', type: 'info' },
    { time: '00:01:12', mod: 'capture', txt: 'loading capture trace: IPsec_Audit_Trace_1.pcap...', type: 'info' },
    { time: '00:01:13', mod: 'parser', txt: 'packets parsed: 48,291 frames ingested successfully.', type: 'success' },
    { time: '00:01:15', mod: 'ike', txt: 'IKEv2 negotiation detected (SA_INIT payload resolved).', type: 'info' },
    { time: '00:01:15', mod: 'esp', txt: 'ESP encrypted packet stream identified.', type: 'info' },
    { time: '00:01:16', mod: 'crypto', txt: 'cryptographic parameters: AES-256-GCM cipher mapped.', type: 'success' },
    { time: '00:01:18', mod: 'ai', txt: 'side-channel traffic classification started (LSTM models).', type: 'info' },
    { time: '00:01:19', mod: 'ai', txt: 'predictions completed. overall classification confidence: 97.8%.', type: 'success' },
    { time: '00:01:21', mod: 'security', txt: 'compliance assessment completed against NIST guidelines.', type: 'info' },
    { time: '00:01:22', mod: 'risk', txt: 'audit alerts triggered: 3 high-severity vectors detected.', type: 'warn' }
  ]);

  // Handle auto-scroll terminal console to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Fluctuate CPU metrics & packet count when running
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setPacketsCount(prev => prev + Math.floor(Math.random() * 45) + 5);
      setCpuUsage(prev => Math.max(10, Math.min(85, prev + Math.floor(Math.random() * 20) - 10)));
      setMemoryUsage(prev => Math.max(2.1, Math.min(3.8, prev + (Math.random() * 0.2 - 0.1))));
      
      // Randomly inject simulated events
      const eventChance = Math.random();
      const timeStr = new Date().toTimeString().split(' ')[0];
      if (eventChance > 0.7) {
        const mockEvents = [
          { mod: 'parser', txt: 'ingested fresh raw encapsulation frame', type: 'info' },
          { mod: 'ai', txt: 'extracted packet timing delta vector', type: 'info' },
          { mod: 'security', txt: 'anti-replay sequence window validation checks: OK', type: 'success' },
          { mod: 'cipherscope', txt: 're-evaluating metrics thresholds...', type: 'info' }
        ];
        const chosen = mockEvents[Math.floor(Math.random() * mockEvents.length)];
        setLogs(prev => [...prev, { time: timeStr, ...chosen }]);
      }
    }, 1200);

    return () => clearInterval(timer);
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
    setProgress(35);
    const timeStr = new Date().toTimeString().split(' ')[0];
    setLogs(prev => [...prev, { time: timeStr, mod: 'cipherscope', txt: 'continuous pipeline auditing initiated.', type: 'success' }]);
  };

  const handleStop = () => {
    setIsRunning(false);
    setProgress(100);
    const timeStr = new Date().toTimeString().split(' ')[0];
    setLogs(prev => [...prev, { time: timeStr, mod: 'cipherscope', txt: 'continuous pipeline auditing paused.', type: 'warn' }]);
  };

  const handleClear = () => {
    setLogs([]);
  };

  const handleExport = () => {
    const text = logs.map(l => `[${l.time}] [${l.mod}] ${l.txt}`).join('\n');
    const element = document.createElement("a");
    const file = new Blob([text], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `cipherscope-console-${new Date().getTime()}.log`;
    document.body.appendChild(element);
    element.click();
  };

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    if (!commandInput.trim()) return;

    const cmd = commandInput.toLowerCase().trim();
    const timeStr = new Date().toTimeString().split(' ')[0];
    const userLog = { time: timeStr, mod: 'operator', txt: `$ ${commandInput}`, type: 'info' };
    
    let replyLog = null;
    if (cmd === 'help') {
      replyLog = { time: timeStr, mod: 'console', txt: 'Available commands: analyze, clear, status, stats, help', type: 'success' };
    } else if (cmd === 'analyze') {
      handleStart();
      replyLog = { time: timeStr, mod: 'cipherscope', txt: 'running audits sequence...', type: 'info' };
    } else if (cmd === 'clear') {
      handleClear();
    } else if (cmd === 'status') {
      replyLog = { time: timeStr, mod: 'console', txt: `System state: ${isRunning ? 'Auditing active' : 'Idle'} | Database node online.`, type: 'info' };
    } else if (cmd === 'stats') {
      replyLog = { time: timeStr, mod: 'console', txt: `Packets: ${packetsCount} | CPU: ${cpuUsage.toFixed(1)}% | RAM: ${memoryUsage.toFixed(2)} GB`, type: 'success' };
    } else {
      replyLog = { time: timeStr, mod: 'console', txt: `Unknown command: "${cmd}". Type "help" for syntax list.`, type: 'warn' };
    }

    setLogs(prev => {
      const next = [...prev, userLog];
      if (replyLog) next.push(replyLog);
      return next;
    });
    setCommandInput('');
  };

  const getLogColor = (type) => {
    if (type === 'success') return 'text-emerald-400';
    if (type === 'warn') return 'text-rose-400 font-bold';
    return 'text-sky-400';
  };

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border flex flex-col gap-6">
      
      {/* Simulation sandbox warning banner */}
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex gap-3 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 h-full w-1.5 bg-amber-500"></div>
        <AlertTriangle className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div>
          <h4 className="text-xs font-bold text-textPrimary uppercase tracking-wider">AUDITING COMMAND CENTER</h4>
          <p className="text-[11px] text-textSecondary leading-relaxed mt-1">
            Console log streams, CPU usage, and network counters represent synthesized laboratory parameters. This terminal is a prototype layout to query active compliance checks.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary">Operations Command Center</h1>
          <p className="text-xs text-textSecondary">Console shell to query active pipeline scans and monitor interface stats.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Terminal Console */}
        <div className="lg:col-span-2 bg-bgSecondary border border-borderColor rounded-xl overflow-hidden flex flex-col shadow-2xl h-[500px]">
          {/* Console Header bar */}
          <div className="bg-bgTertiary border-b border-borderColor px-4 py-2 flex justify-between items-center text-[10px] text-textSecondary font-mono uppercase">
            <div className="flex items-center gap-2">
              <TermIcon size={12} className="text-accentColor" />
              <span>operator@cipherscope:~/audit-logs</span>
            </div>
            <span className="flex items-center gap-1.5 leading-none">
              <span className={`w-1.5 h-1.5 rounded-full ${isRunning ? 'bg-successColor animate-pulse' : 'bg-gray-600'}`}></span>
              <span>{isRunning ? 'PIPELINE ACTIVE' : 'CONSOLE PAUSED'}</span>
            </span>
          </div>

          {/* Rolling logs viewport */}
          <div className="flex-1 p-4 overflow-y-auto font-mono text-[11px] leading-relaxed flex flex-col gap-1.5 bg-bgPrimary/60">
            {logs.map((log, idx) => (
              <div key={idx} className="flex gap-2 items-start select-text">
                <span className="text-textSecondary/40 shrink-0">[{log.time}]</span>
                <span className={`shrink-0 ${getLogColor(log.type)}`}>[{log.mod}]</span>
                <span className="text-textPrimary">{log.txt}</span>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Console CLI Input form */}
          <form onSubmit={handleCommandSubmit} className="border-t border-borderColor bg-bgTertiary flex items-center px-3 py-2">
            <span className="text-accentColor font-mono text-xs shrink-0 select-none mr-2">guest@cipherscope:~$</span>
            <input 
              type="text"
              className="flex-1 bg-transparent border-none outline-none text-textPrimary font-mono text-xs focus:ring-0 p-0"
              placeholder='Type "help" for a list of system shell triggers...'
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
            />
          </form>
        </div>

        {/* Right Column: System metrics and diagnostics dials */}
        <div className="flex flex-col gap-6">
          {/* Action buttons */}
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-4 flex gap-2 flex-wrap shadow-xl">
            <button 
              onClick={handleStart}
              disabled={isRunning}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-successColor text-white text-xs font-bold rounded-lg hover:bg-emerald-600 border-none transition-colors cursor-pointer disabled:opacity-50"
            >
              <Play size={12} fill="currentColor" />
              <span>Start</span>
            </button>
            <button 
              onClick={handleStop}
              disabled={!isRunning}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-dangerColor text-white text-xs font-bold rounded-lg hover:bg-red-600 border-none transition-colors cursor-pointer disabled:opacity-50"
            >
              <Square size={12} fill="currentColor" />
              <span>Pause</span>
            </button>
            <button 
              onClick={handleClear}
              className="flex items-center justify-center p-2 border border-borderColor bg-bgTertiary hover:bg-borderColor rounded-lg transition-colors cursor-pointer"
              title="Clear Console Buffer"
            >
              <Trash2 size={13} className="text-textSecondary" />
            </button>
            <button 
              onClick={handleExport}
              className="flex items-center justify-center p-2 border border-borderColor bg-bgTertiary hover:bg-borderColor rounded-lg transition-colors cursor-pointer"
              title="Export Output log"
            >
              <Download size={13} className="text-textSecondary" />
            </button>
          </div>

          {/* Metrics card indicators */}
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex flex-col gap-4 shadow-xl text-xs">
            <h3 className="text-xs font-bold text-textSecondary uppercase tracking-wider mb-2">SOC Diagnostic Metrics</h3>
            
            <div className="flex flex-col gap-3 font-mono text-[10px] text-textSecondary">
              {/* CPU */}
              <div>
                <div className="flex justify-between mb-0.5"><span>CPU Utilization</span><span>{cpuUsage.toFixed(1)}%</span></div>
                <div className="h-2 bg-bgTertiary rounded-full overflow-hidden">
                  <div className="h-full bg-accentColor transition-all duration-500" style={{ width: `${cpuUsage}%` }} />
                </div>
              </div>

              {/* RAM */}
              <div>
                <div className="flex justify-between mb-0.5"><span>Memory usage</span><span>{memoryUsage.toFixed(2)} GB / 8.00 GB</span></div>
                <div className="h-2 bg-bgTertiary rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${(memoryUsage / 8) * 100}%` }} />
                </div>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex justify-between mb-0.5"><span>Scan Pipeline Progress</span><span>{progress}%</span></div>
                <div className="h-2 bg-bgTertiary rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>

            {/* Dials value grid */}
            <div className="grid grid-cols-2 gap-3.5 font-mono text-[10px] border-t border-borderColor pt-4 mt-2 text-textSecondary">
              <div>
                <span>Packets Ingested</span>
                <p className="text-xs font-bold text-textPrimary mt-0.5">{packetsCount.toLocaleString()}</p>
              </div>
              <div>
                <span>Security Grade</span>
                <p className="text-xs font-bold text-successColor mt-0.5">A- (87/100)</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
