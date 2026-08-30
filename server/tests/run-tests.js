/* global process */
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { runMigrations } from '../db/migrations.js';
import { authService } from '../services/authService.js';
import { securityService } from '../services/securityService.js';
import { reportService } from '../services/reportService.js';
import { testbedRepository } from '../repositories/testbedRepository.js';

console.log('[Tests] Starting CipherScope Server Integration Tests...');

// Clean and rebuild schema
const DATA_DIR = path.resolve('server/data');
if (fs.existsSync(DATA_DIR)) {
  fs.rmSync(DATA_DIR, { recursive: true, force: true });
}

// 1. Boot database environment
runMigrations();

async function runTests() {
  try {
    // --------------------------------------------------------
    // TEST 1: Authentication & User Registration
    // --------------------------------------------------------
    console.log('[Tests] Running Test 1: User Registration & Validation...');
    const email = `test-${Date.now()}@example.com`;
    const registration = await authService.register('Test Operator', email, 'test organization', 'testpassword');
    assert.ok(registration.user.id, 'User ID should be generated');
    assert.strictEqual(registration.user.email, email, 'Email should match');
    assert.strictEqual(registration.user.role, 'Member', 'Default role should be Member');
    assert.strictEqual(registration.organization.name, 'TEST ORGANIZATION', 'Organization name should be capitalized');
    console.log('✔ Test 1 passed: User registered successfully.');

    // --------------------------------------------------------
    // TEST 2: User Login Session Verification
    // --------------------------------------------------------
    console.log('[Tests] Running Test 2: User Login Session...');
    const session = await authService.login(email, 'testpassword');
    assert.ok(session.token, 'Login should return a session token');
    assert.strictEqual(session.user.email, email, 'Session user email should match');
    console.log('✔ Test 2 passed: Login session verified.');

    // --------------------------------------------------------
    // TEST 3: Cryptographic Scoring Engine (PFS Penalties)
    // --------------------------------------------------------
    console.log('[Tests] Running Test 3: Security Scoring Engine & DH/PFS Penalties...');
    
    // Set tb-1 as compliant in database
    await testbedRepository.update('tb-1', {
      config: {
        mode: 'Tunnel',
        protocol: 'ESP',
        encryption: 'AES-256-GCM',
        authentication: 'AEAD',
        ikeVersion: 'IKEv2',
        dhGroup: 19,
        pfs: true,
        lifetime: 28800,
        replayProtection: true
      }
    }, 'org-1');
    
    const secureAssessment = await securityService.performAssessment('tb-1', 'org-1');
    assert.ok(secureAssessment.score >= 85, `Score should be compliant (Score: ${secureAssessment.score})`);

    // Set tb-2 as legacy (PFS disabled, DH group 2, AES-CBC, replayProtection off)
    await testbedRepository.update('tb-2', {
      config: {
        mode: 'Tunnel',
        protocol: 'ESP',
        encryption: 'AES-CBC',
        authentication: 'HMAC-SHA256',
        ikeVersion: 'IKEv1',
        dhGroup: 2,
        pfs: false,
        lifetime: 28800,
        replayProtection: false
      }
    }, 'org-1');

    const legacyAssessment = await securityService.performAssessment('tb-2', 'org-1');
    // Calculations: 100 - 5 (AES-CBC) - 20 (IKEv1) - 25 (DH Group 2) - 15 (PFS off) - 10 (Replay off) = 25 score
    assert.strictEqual(legacyAssessment.score, 25, `Score should be penalized to 25 (Calculated: ${legacyAssessment.score})`);
    assert.strictEqual(legacyAssessment.risk, 'HIGH', 'Risk level should flag HIGH');
    assert.ok(legacyAssessment.findings.length >= 4, 'Findings array should record compliance violations');
    console.log('✔ Test 3 passed: Cryptographic assessment penalties calculated accurately.');

    // --------------------------------------------------------
    // TEST 4: Report Generation & Versioning pipeline
    // --------------------------------------------------------
    console.log('[Tests] Running Test 4: Report Compilation & Versioning pipeline...');
    const report1 = await reportService.generateReport('proj-1', 'tb-1', 'cap-1', 'org-1', 'usr-2');
    assert.ok(report1.reportId, 'Report ID should be generated');
    assert.strictEqual(report1.version, 2, 'Next generated report should start at version 2 (since rep-1 seeded is v1)');
    assert.ok(report1.summary.includes('compliance'), 'Prose summary should match secure baseline');

    const report2 = await reportService.generateReport('proj-1', 'tb-2', 'cap-1', 'org-1', 'usr-2');
    assert.strictEqual(report2.version, 3, 'Consecutive report compilation should increment version to 3');
    assert.ok(report2.summary.includes('WARNING'), 'Prose summary should match insecure warning baseline');
    console.log('✔ Test 4 passed: Versioning and data-driven summary compilation verified.');

    console.log('\n[Tests] ALL CIPHERSCOPE BACKEND CORE INTEGRATION TESTS PASSED SUCCESSFULLY! (4/4)');
  } catch (err) {
    console.error('\n❌ [Tests] TEST SUITE FAILURE:', err);
    process.exit(1);
  }
}

runTests();
