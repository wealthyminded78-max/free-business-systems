/**
 * Wealthy Minded — Automated Self-Tests for 1099-threshold-checker-2026
 * Website: https://wealthyminded.co | Contact: info@wealthyminded.co
 *
 * Runs zero-dependency Node.js assertions directly against the embedded script
 * inside index.html to verify every 2026 federal boundary, state override,
 * TPSO vs. recipient 1099-K e-file counting, 10+ combined e-file trigger,
 * 2027 late penalty tiers, override resolution, and offline guarantee.
 */

'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const htmlPath = path.join(__dirname, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

// Extract embedded <script> block and execute in an isolated VM without DOM
const match = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(match, 'index.html must contain an embedded <script> block');

const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(
  match[1] +
    '\nthis.__exports = { RULES_2026, evaluatePayee, evaluate1099K, evaluateFilingBatch, estimateLatePenalties, resolvePenaltyReturnCount };',
  sandbox
);

const {
  RULES_2026,
  evaluatePayee,
  evaluate1099K,
  evaluateFilingBatch,
  estimateLatePenalties,
  resolvePenaltyReturnCount,
} = sandbox.__exports;

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
}

// 1. Offline / zero-dependency / branding / disclaimer / unchecked TPSO default checks
test('HTML contains zero external script/stylesheet/CDN requests and TPSO checkbox defaults unchecked', () => {
  assert.doesNotMatch(html, /<script[^>]+src=/i, 'No external <script src>');
  assert.doesNotMatch(html, /<link[^>]+rel=["']stylesheet["']/i, 'No external CSS');
  assert.doesNotMatch(html, /fonts\.googleapis\.com|cdn\.jsdelivr|unpkg\.com/i, 'No CDN URLs');
  assert.match(html, /https:\/\/wealthyminded\.co/);
  assert.match(html, /info@wealthyminded\.co/);
  assert.match(html, /not tax.*legal advice/i);
  assert.match(html, /<input id="k-is-tpso" type="checkbox">/);
  assert.doesNotMatch(html, /<input id="k-is-tpso"[^>]*checked/i, 'TPSO checkbox must default unchecked');
});

// 2. Form 1099-NEC Box 1a ($2,000 threshold, Feb 1, 2027 hard deadline)
test('1099-NEC Box 1a boundary: $1,999.99 below vs $2,000.00 triggered + Feb 1, 2027 deadline', () => {
  const below = evaluatePayee('nec_box1a', 1999.99, 'Designer');
  assert.equal(below.valid, true);
  assert.equal(below.triggered, false);
  assert.equal(below.countsTowardEFile, false);
  assert.equal(below.deltaCents, -1);

  const exact = evaluatePayee('nec_box1a', 2000.0, 'Attorney Services');
  assert.equal(exact.valid, true);
  assert.equal(exact.triggered, true);
  assert.equal(exact.countsTowardEFile, true);
  assert.equal(exact.deltaCents, 0);
  assert.equal(exact.hardFeb1Deadline, true);
  assert.match(exact.deadline, /Feb 1, 2027/i);
  assert.match(exact.deadline, /no automatic extension/i);
});

// 3. Form 1099-MISC Box 1 (Rents) & Box 3 (Prizes/awards/other): $2,000 threshold
test('1099-MISC Box 1 & Box 3 boundaries: $1,999.99 below vs $2,000.00 triggered', () => {
  for (const cat of ['misc_box1', 'misc_box3']) {
    assert.equal(evaluatePayee(cat, 1999.99).triggered, false);
    assert.equal(evaluatePayee(cat, 2000).triggered, true);
    assert.equal(evaluatePayee(cat, 2000).hardFeb1Deadline, false);
  }
});

// 4. Form 1099-MISC Box 2 (Royalties) & Box 8: $10 threshold
test('1099-MISC Box 2 & Box 8 boundaries: $9.99 below vs $10.00 triggered', () => {
  for (const cat of ['misc_box2', 'misc_box8']) {
    assert.equal(evaluatePayee(cat, 9.99).triggered, false);
    assert.equal(evaluatePayee(cat, 10).triggered, true);
  }
});

// 5. Form 1099-MISC Box 10 (Gross proceeds paid to an attorney): $600 threshold
test('1099-MISC Box 10 boundary: $599.99 below vs $600.00 triggered', () => {
  assert.equal(evaluatePayee('misc_box10', 599.99).triggered, false);
  assert.equal(evaluatePayee('misc_box10', 600).triggered, true);
});

// 6. Form 1099-K Federal strictly >$20,000 AND >200 transactions (non-TPSO default)
test('1099-K federal strict dual threshold: >$20,000 AND >200 tx; defaults to non-TPSO recipient check', () => {
  assert.equal(evaluate1099K(20000, 200).federalTriggered, false);
  assert.equal(evaluate1099K(20000.01, 200).federalTriggered, false);
  assert.equal(evaluate1099K(20000, 201).federalTriggered, false);

  const sellerCheck = evaluate1099K(20000.01, 201);
  assert.equal(sellerCheck.valid, true);
  assert.equal(sellerCheck.federalTriggered, true);
  assert.equal(sellerCheck.triggered, true);
  assert.equal(sellerCheck.isTpsoFiler, false);
  assert.equal(sellerCheck.countsTowardEFile, false);

  const tpsoCheck = evaluate1099K(20000.01, 201, { enabled: false }, true);
  assert.equal(tpsoCheck.isTpsoFiler, true);
  assert.equal(tpsoCheck.countsTowardEFile, true);
});

// 7. Form 1099-K optional user-entered state override with txMin & note
test('1099-K optional state override triggers cleanly with txMin and note', () => {
  const belowTx = evaluate1099K(1200, 3, {
    enabled: true,
    stateName: 'IL',
    dollarThreshold: 1000,
    txMin: 4,
    note: 'State $1,000 and 4+ tx rule',
  });
  assert.equal(belowTx.stateOverride.triggered, false);

  const res = evaluate1099K(1200, 5, {
    enabled: true,
    stateName: 'MA',
    dollarThreshold: 600,
    txMin: 0,
    note: 'State $600 rule regardless of tx count',
  });
  assert.equal(res.valid, true);
  assert.equal(res.federalTriggered, false);
  assert.equal(res.stateOverride.triggered, true);
  assert.equal(res.triggered, true);
  assert.equal(res.isTpsoFiler, false);
  assert.equal(res.countsTowardEFile, false);
  assert.equal(res.stateOverride.stateName, 'MA');
  assert.equal(res.stateOverride.note, 'State $600 rule regardless of tx count');
});

// 8. E-file mandate trigger excludes recipient 1099-K checks & counts TPSO 1099-K filings
test('E-file mandate (10+): excludes seller recipient 1099-K, counts explicit TPSO 1099-K', () => {
  const sellerBatch = [
    evaluatePayee('nec_box1a', 2500),              // triggered (NEC Feb 1) -> counts (1)
    evaluatePayee('nec_box1a', 1500),              // below -> ignored
    evaluatePayee('misc_box2', 12),                // triggered -> counts (2)
    evaluatePayee('misc_box10', 600),              // triggered -> counts (3)
    evaluate1099K(25000, 250, { enabled: false }, false), // recipient check -> MUST NOT count
  ];

  // 3 filer returns + 6 other = 9 -> paper eligible (recipient 1099-K excluded!)
  const nine = evaluateFilingBatch(sellerBatch, 6);
  assert.equal(nine.triggeredInBatch, 3);
  assert.equal(nine.recipient1099KAlerts, 1);
  assert.equal(nine.combinedTotalReturns, 9);
  assert.equal(nine.eFileRequired, false);
  assert.equal(nine.returnsUntilEFile, 1);
  assert.equal(nine.feb1HardCount, 1);

  // If the same 1099-K IS filed by a TPSO, 4 filer returns + 6 other = 10 -> e-file REQUIRED
  const tpsoBatch = [
    ...sellerBatch.slice(0, 4),
    evaluate1099K(25000, 250, { enabled: false }, true),
  ];
  const ten = evaluateFilingBatch(tpsoBatch, 6);
  assert.equal(ten.triggeredInBatch, 4);
  assert.equal(ten.recipient1099KAlerts, 0);
  assert.equal(ten.combinedTotalReturns, 10);
  assert.equal(ten.eFileRequired, true);
  assert.equal(ten.returnsUntilEFile, 0);
});

// 9. 2027 Late Penalty tiers ($60, $130, $340, $690) + custom penalty count override resolution
test('2027 late penalty tiers and custom penalty count override resolve accurately', () => {
  const rates = Array.from(RULES_2026.latePenalties2027, (t) => t.rateDollars);
  assert.deepEqual(rates, [60, 130, 340, 690]);

  const synced = resolvePenaltyReturnCount(10, null);
  assert.equal(synced.count, 10);
  assert.equal(synced.isOverride, false);

  const overridden = resolvePenaltyReturnCount(10, 25);
  assert.equal(overridden.count, 25);
  assert.equal(overridden.isOverride, true);

  const est = estimateLatePenalties(overridden.count);
  assert.deepEqual(
    Array.from(est, (r) => r.totalDollars),
    [1500, 3250, 8500, 17250]
  );
});

// 10. Input validation guards
test('Invalid negative / NaN / non-integer inputs are rejected safely', () => {
  assert.equal(evaluatePayee('nec_box1a', -1).valid, false);
  assert.equal(evaluatePayee('nec_box1a', Number.NaN).valid, false);
  assert.equal(evaluatePayee('invalid_cat', 500).valid, false);
  assert.equal(evaluate1099K(-10, 5).valid, false);
  assert.equal(evaluate1099K(100, 1.5).valid, false);
  assert.equal(evaluate1099K(100, -1).valid, false);
});

console.log(`PASS: ${passed} / ${passed} automated tests passed for 1099-threshold-checker-2026.`);
