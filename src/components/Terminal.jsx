import React, { useState, useEffect, useRef } from 'react';

export default function Terminal({ config, setConfig, onAddPackets, onTriggerScan, setActiveTab }) {
  const [history, setHistory] = useState([]);
  const [inputVal, setInputVal] = useState('');
  const consoleEndRef = useRef(null);

  // Initial welcome message with ASCII art matching the NetHunter/Zphisher screenshots
  useEffect(() => {
    const welcome = [
      "#############################################",
      "##                                         ##",
      "##   88      a8P       db      88     88   ##",
      "##   88    .88'       d88b     88     88   ##",
      "##   88   88'        d8''8b    88     88   ##",
      "##   88 d88         d8'  '8b   88     88   ##",
      "##   8888'88.      d8YaaaaY8b  88     88   ##",
      "##   88P   Y8b    d8'      '8b 88     88   ##",
      "##   88     '88. d8'        '8b88     88   ##",
      "##   88       Y8bd8'        '8b888888888  ##",
      "##                                         ##",
      "#### ############### NetHunter ##############",
      "",
      "[*] VPN Security Testbed CLI Shell - Version 2.3.5",
      "[-] Custom tool created to generate, capture, & assess IPsec",
      "Type 'help' to see list of standard shell commands.",
      "",
      "[::] SELECT AN OPERATIONAL MODE [::]",
      " [1] Quick VPN Testbed Generation (AES-256 + PFS)",
      " [2] Advanced IPsec Custom Configurator Mode",
      " [3] Live Wireshark-Compatible Capture Trigger",
      " [4] AI Protocol Classification & Traffic Model",
      " [5] Automated Cryptographic Security Audit",
      " [6] PDF executive & technical report generation",
      " [7] Launch Web Dashboard overview",
      " [99] About / Developer Information",
      " [00] Clear Screen / Reset Terminal",
      ""
    ];
    setHistory(welcome);
  }, []);

  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  const addLine = (line) => {
    setHistory(prev => [...prev, line]);
  };

  const addLines = (lines) => {
    setHistory(prev => [...prev, ...lines]);
  };

  const handleCommand = (cmdText) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    addLine(`guest@nethunter:~$ ${trimmed}`);

    // Check menu mode input vs command input
    const num = parseInt(trimmed);
    if (!isNaN(num)) {
      handleMenuSelection(num);
      setInputVal('');
      return;
    }

    const args = trimmed.split(' ');
    const command = args[0].toLowerCase();

    switch (command) {
      case 'help':
        addLines([
          "Available Commands:",
          "  help                  Show list of console commands",
          "  config                Display current IPsec VPN config",
          "  config --mode [t|tr]  Set Tunnel (t) or Transport (tr) mode",
          "  config --enc [gcm|cbc]Set Encryption: GCM or CBC+HMAC",
          "  capture --start       Trigger packet trace collection",
          "  analyze               Run AI Protocol Classification on captured stream",
          "  report                Show short Executive Summary and risk scoring",
          "  dashboard             Switch view to main Web Dashboard Overview",
          "  clear                 Clear console logs",
          "  about                 About the VPN Testbed platform"
        ]);
        break;
      
      case 'clear':
        setHistory([]);
        break;

      case 'about':
        addLines([
          "=== VPN-AI Security Assessment & Testbed Generator ===",
          "Developed for secure compliance validation. Generates dual-use",
          "IPsec VPN topologies (Tunnel/Transport mode), captures IKEv2",
          "negotiation parameters, and predicts encrypted packet contents",
          "using deep neural networks (CNN/LSTM) trained on metadata signatures."
        ]);
        break;

      case 'config':
        if (args[1] === '--mode') {
          const modeVal = args[2] === 't' ? 'Tunnel' : 'Transport';
          setConfig(prev => ({ ...prev, mode: modeVal }));
          addLine(`[+] Mode updated to: ${modeVal}`);
        } else if (args[1] === '--enc') {
          const encVal = args[2] === 'gcm' ? 'AES-256-GCM' : 'AES-CBC-HMAC';
          setConfig(prev => ({ ...prev, encryption: encVal }));
          addLine(`[+] Encryption algorithm set to: ${encVal}`);
        } else {
          addLines([
            `Current VPN Configuration Parameters:`,
            `  Mode:             ${config.mode}`,
            `  IP Version:       ${config.ipVersion}`,
            `  Encryption:       ${config.encryption}`,
            `  Key Length:       ${config.keyLength} bits`,
            `  DH Group:         Group ${config.dhGroup}`,
            `  PFS:              ${config.pfs ? 'Enabled' : 'Disabled'}`,
            `  Traffic Profile:  ${config.trafficProfile}`
          ]);
        }
        break;

      case 'capture':
        if (args[1] === '--start') {
          addLine("[*] Opening raw sockets & configuring iptables...");
          addLine("[*] Activating PCAP trace on interface ipsec0...");
          let count = 0;
          const interval = setInterval(() => {
            if (count >= 5) {
              clearInterval(interval);
              addLine("[+] Capture Complete. 35 packets stored to buffer. Run 'analyze' or check 'Trace Inspector'.");
              onAddPackets();
            } else {
              addLine(`[+] CAPTURED: ESP packet from 192.168.1.100 -> 10.0.0.2 SPI=0x${Math.floor(Math.random()*1000000).toString(16)} len=1420`);
              count++;
            }
          }, 350);
        } else {
          addLine("Usage: capture --start");
        }
        break;

      case 'analyze':
        addLine("[*] Extracting packet flow dimensions & time intervals...");
        addLine("[*] Feeding tensors to VPN-AI Classification Engine...");
        setTimeout(() => {
          onTriggerScan();
          addLines([
            "[+] Prediction Complete:",
            "    IPsec Protocol: ESP (100% confidence)",
            "    Tunnel Mode:    Tunnel (98% confidence)",
            "    Payload Stream: WhatsApp VoIP (94.2% confidence)",
            "    Encryption:     AES-256-GCM (100% confidence)"
          ]);
        }, 1000);
        break;

      case 'report':
        addLines([
          "=== executive compliance & security report ===",
          `Risk Score: 18/100 (LOW RISK)`,
          "Key Audit Findings:",
          "  - Perfect Forward Secrecy: ENABLED (Group 19 ECDH)",
          "  - Cipher Strength: EXCELLENT (AES-256-GCM)",
          "  - Key Lifetime: Compliant (28800s limit)",
          "  - Replay Protection: Enabled (Sequence counter validation)"
        ]);
        break;

      case 'dashboard':
        addLine("[*] Launching Modern UI Web Dashboard...");
        setActiveTab('overview');
        break;

      default:
        addLine(`[-] Command not recognized: '${command}'. Type 'help' for standard options.`);
        break;
    }

    setInputVal('');
  };

  const handleMenuSelection = (option) => {
    switch (option) {
      case 1:
        setConfig({
          mode: 'Tunnel',
          ipVersion: 'IPv4',
          encryption: 'AES-256-GCM',
          keyLength: 256,
          dhGroup: 19,
          pfs: true,
          trafficProfile: 'WhatsApp',
          lifetime: 28800,
          replayProtection: true
        });
        addLines([
          "[+] Fast configuration generated successfully!",
          "    Mode: Tunnel | AES-256-GCM | DH Group 19 | PFS Enabled",
          "[*] Type 'capture --start' to simulate connection traffic."
        ]);
        break;
      
      case 2:
        addLines([
          "[::] ENTER VPN CONFIGURATION PARAMETERS [::]",
          "Type one of the following interactive commands:",
          "  config --mode [t|tr]   - Set Tunnel (t) or Transport (tr) mode",
          "  config --enc [gcm|cbc] - Set GCM or CBC cipher suites"
        ]);
        break;

      case 3:
        handleCommand('capture --start');
        break;

      case 4:
        handleCommand('analyze');
        break;

      case 5:
        addLines([
          "[*] Loading Security Compliance Framework...",
          `[+] PFS validation: PASS (Diffie-Hellman Group ${config.dhGroup} enabled)`,
          `[+] Cipher check: PASS (${config.encryption} selected)`,
          `[+] Compliance Rating: 94/100 (HIGH STRENGTH)`
        ]);
        break;

      case 6:
        handleCommand('report');
        break;

      case 7:
        handleCommand('dashboard');
        break;

      case 99:
        addLines([
          "=========================================",
          "  VPN.AI Lab Environment & Classifier v2.3",
          "  Built for cybersecurity research labs.",
          "  Implements modern VPN network audits.",
          "========================================="
        ]);
        break;

      case 0:
        setHistory([]);
        break;

      default:
        addLine("[-] Invalid menu choice. Select between 0 and 7.");
        break;
    }
  };

  return (
    <div className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full box-border">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-textPrimary mb-1">Retro CLI Interface</h1>
        <p className="text-textSecondary text-sm">A NetHunter/Zphisher inspired console simulation for low-level IPsec tunnel auditing.</p>
      </div>

      <div 
        className="crt-effect bg-[#05080c] text-[#38bdf8] font-mono p-6 rounded-xl border border-sky-950 h-[calc(100vh-240px)] min-h-[500px] flex flex-col shadow-2xl shadow-sky-950/20 relative overflow-hidden cursor-text"
        onClick={() => document.getElementById('term-input').focus()}
      >
        <div className="flex-1 overflow-y-auto mb-4 text-xs md:text-sm leading-relaxed whitespace-pre-wrap">
          {history.map((line, idx) => {
            let colorClass = '';
            if (line.startsWith('[+]')) colorClass = 'text-successColor';
            else if (line.startsWith('[-]')) colorClass = 'text-dangerColor';
            else if (line.startsWith('[*]')) colorClass = 'text-sky-400';
            else if (line.startsWith('##') || line.startsWith('####')) colorClass = 'text-indigo-400';
            
            return (
              <div key={idx} className={colorClass}>
                {line}
              </div>
            );
          })}
          <div ref={consoleEndRef} />
        </div>

        <form onSubmit={(e) => { e.preventDefault(); handleCommand(inputVal); }} className="flex items-center gap-2 text-xs md:text-sm relative z-20">
          <span className="text-successColor font-bold">guest@nethunter:~$</span>
          <input
            id="term-input"
            type="text"
            className="flex-1 bg-transparent border-none outline-none text-[#38bdf8] font-mono text-xs md:text-sm focus:ring-0"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            autoComplete="off"
            autoFocus
          />
        </form>
      </div>
    </div>
  );
}
