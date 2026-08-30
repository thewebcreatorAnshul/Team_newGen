import { securityRepository } from '../repositories/securityRepository.js';
import { testbedRepository } from '../repositories/testbedRepository.js';

export const securityService = {
  async performAssessment(testbedId, orgId) {
    const testbed = await testbedRepository.findById(testbedId, orgId);
    if (!testbed) {
      throw new Error(`Testbed not found: ${testbedId}`);
    }

    const { encryption, ikeVersion, dhGroup, pfs, replayProtection } = testbed.config;
    let score = 100;
    const findings = [];
    const recommendations = [];

    // 1. Check encryption strength
    if (encryption === 'DES' || encryption === '3DES') {
      score -= 30;
      findings.push({
        projectId: testbed.projectId,
        testbedId: testbed.id,
        severity: 'Critical',
        title: 'Legacy Block Cipher (DES/3DES) Detected',
        desc: 'The testbed connection is using obsolete DES/3DES. These ciphers have short block sizes (64-bit) and are highly susceptible to collision attacks (e.g., Sweet32).',
        affectedConfig: `Encryption Algorithm: ${encryption}`,
        recommendation: 'Upgrade configuration to AES-GCM (256-bit) immediately.'
      });
      recommendations.push('Replace DES/3DES with AES-256-GCM.');
    } else if (encryption === 'AES-128-CBC' || encryption === 'AES-256-CBC' || encryption === 'AES-CBC') {
      score -= 5;
      findings.push({
        projectId: testbed.projectId,
        testbedId: testbed.id,
        severity: 'Low',
        title: 'CBC Encryption Cipher Mode Active',
        desc: 'AES-CBC provides encryption but requires a separate hash verification function, leaving it vulnerable to padding oracle attacks if not configured correctly.',
        affectedConfig: `Encryption Cipher Mode: CBC`,
        recommendation: 'Transition to authenticated encryption with associated data (AEAD) ciphers like AES-GCM.'
      });
      recommendations.push('Transition connection profile from AES-CBC to AES-GCM (AEAD).');
    }

    // 2. Check IKE version
    if (ikeVersion === 'IKEv1') {
      score -= 20;
      findings.push({
        projectId: testbed.projectId,
        testbedId: testbed.id,
        severity: 'High',
        title: 'Deprecating IKEv1 Negotiation Protocol',
        desc: 'IKEv1 negotiation does not support public key authentication, is susceptible to main/aggressive mode fingerprinting, and lacks modern performance features.',
        affectedConfig: `Key Exchange Protocol: ${ikeVersion}`,
        recommendation: 'Upgrade StrongSwan/Libreswan configurations to enforce IKEv2 policies.'
      });
      recommendations.push('Upgrade connection proposal definitions to IKEv2.');
    }

    // 3. Check DH Group strength
    const groupNum = parseInt(dhGroup);
    if (groupNum < 14) {
      score -= 25;
      findings.push({
        projectId: testbed.projectId,
        testbedId: testbed.id,
        severity: 'Critical',
        title: `Outdated Diffie-Hellman Prime Group (${dhGroup})`,
        desc: `The key negotiation uses DH Group ${dhGroup} (under 2048-bit prime size), which is vulnerable to state-sponsored precomputation attacks.`,
        affectedConfig: `IKE DH Proposal: Group ${dhGroup}`,
        recommendation: 'Specify DH groups of 14 (2048-bit MODP) or higher, preferably Group 19 (ECDH 256).'
      });
      recommendations.push(`Deactivate DH Group ${dhGroup}. Configure Group 19 (ECDH 256) or Group 14 minimum.`);
    }

    // 4. Check Perfect Forward Secrecy (PFS)
    if (!pfs) {
      score -= 15;
      findings.push({
        projectId: testbed.projectId,
        testbedId: testbed.id,
        severity: 'High',
        title: 'Perfect Forward Secrecy Deactivated',
        desc: 'Keys derived for child SAs reuse parent SA entropy without doing fresh Diffie-Hellman key exchanges. Compromising the master secret compromises all past session keys.',
        affectedConfig: 'ESP SA PFS Parameter: Disabled',
        recommendation: 'Enable PFS within ESP security definitions.'
      });
      recommendations.push('Enable Perfect Forward Secrecy in tunnel parameters.');
    }

    // 5. Check replay protection
    if (!replayProtection) {
      score -= 10;
      findings.push({
        projectId: testbed.projectId,
        testbedId: testbed.id,
        severity: 'Medium',
        title: 'Anti-Replay Protection Disabled',
        desc: 'The IPSec stack is not validating sequence numbers of decrypted packets, allowing an attacker to capture and re-inject packets to trigger system exploits.',
        affectedConfig: 'ESP SA Replay Protection: Disabled',
        recommendation: 'Set replay protection window sizes to 64 or 128.'
      });
      recommendations.push('Activate anti-replay protection window in configuration definitions.');
    }

    // Ensure score doesn't drop below 0
    score = Math.max(0, score);
    let risk = 'LOW';
    if (score < 50) risk = 'HIGH';
    else if (score < 85) risk = 'MEDIUM';

    // Persist findings in database
    for (const f of findings) {
      await securityRepository.createFinding(f, orgId);
    }

    return {
      score,
      risk,
      testbedId,
      projectId: testbed.projectId,
      categories: {
        cryptography: score >= 90 ? 'Strong' : score >= 70 ? 'Moderate' : 'Weak',
        compliance: score >= 85 ? 'Compliant' : 'Non-Compliant',
        pfs: pfs ? 'Active' : 'Deactivated',
        replay: replayProtection ? 'Enabled' : 'Disabled'
      },
      findings,
      recommendations
    };
  }
};
