/**
 * Automated SI Physics & Metrology Verification Suite for cavendish-3d.
 * Run with: npm test
 */

import assert from 'node:assert/strict';
import {
  CavendishSimulator,
  CODATA_G,
  computeDerived,
  computeErrorBudget,
  extractG,
  fitNonCircularPowerLaw,
  opticalSpotPosition,
  solveEquilibriumTheta,
} from '../src/physics.js';

const sim = new CavendishSimulator();
const d = computeDerived(sim.params);

// 1. Hardware parameters & derived period self-consistency
assert(Math.abs(d.T0 - 599.843) < 0.05, `Expected T0 ~ 599.84 s, got ${d.T0}`);
assert(Math.abs(d.TA - 605.522) < 0.05, `Expected TA ~ 605.52 s, got ${d.TA}`);
assert(Math.abs(d.beta - 0.07496) < 1e-4, `Expected beta ~ 0.07496, got ${d.beta}`);
assert(Math.abs(d.eta_I - 1.02802) < 1e-4, `Expected eta_I ~ 1.02802, got ${d.eta_I}`);

// 2. Nonlinear equilibrium & optical lever 2*theta spot shift (+A to -B)
const thA = solveEquilibriumTheta(sim.params, 'A', 0);
const thB = solveEquilibriumTheta(sim.params, 'B', 0);
assert(Math.abs(thA * 1000 - 7.7404) < 0.005, `Expected theta_eq(+A) ~ 7.740 mrad, got ${thA * 1000}`);
assert(Math.abs(thA + thB) < 1e-12, 'Exact antisymmetry theta(+A) = -theta(-B) failed');

const spotShiftMm = (opticalSpotPosition(thA, sim.params.D) - opticalSpotPosition(thB, sim.params.D)) * 1000;
assert(Math.abs(spotShiftMm - 154.82) < 0.1, `Expected +A/-B spot shift ~ 154.8 mm, got ${spotShiftMm}`);

// 3. RK4 in-position period T_A & differential +A/-B self-calibration (including static zero offset!)
const sA = new CavendishSimulator({ noiseEnabled: false });
sA.setBoomMode('A');
sA.phi = sA.targetPhi;
sA.step(16000);
const TA_meas = sA.measuredPeriod;
assert(TA_meas && Math.abs(TA_meas - d.TA / Math.sqrt(1 - sA.params.zeta ** 2)) < 0.5, `RK4 in-position period mismatch: ${TA_meas}`);

const sB = new CavendishSimulator({ noiseEnabled: false });
sB.setBoomMode('B');
sB.phi = sB.targetPhi;
sB.step(16000);

// Inject a +2.5 mrad static zero offset to prove +A/-B cancels it identically
const offset = 0.0025;
const extInPos = extractG({
  T_meas: TA_meas,
  thetaA: sA.theta + offset,
  thetaB: sB.theta + offset,
  p: sA.params,
  applyCorrections: true,
  periodMode: 'in_position',
});
assert(Math.abs(extInPos.zeroOffset - offset) < 1e-6, 'Zero offset cancellation failed');
assert(Math.abs(extInPos.relErrPct) < 0.05, `Expected |err| < 0.05% using in-position T_A, got ${extInPos.relErrPct}%`);

// 4. Verify source-removed free period T_0 extraction (exact geometry torque ratio cancels k_g!)
const extFreeExact = extractG({
  T_meas: d.Td0,
  thetaA: thA + offset,
  thetaB: thB + offset,
  p: sA.params,
  applyCorrections: true,
  periodMode: 'free',
});
assert(Math.abs(extFreeExact.relErrPct) < 1e-4, `Expected |err| < 0.0001% at exact eq using free T_0, got ${extFreeExact.relErrPct}%`);

const extFree = extractG({
  T_meas: d.Td0,
  thetaA: sA.theta + offset,
  thetaB: sB.theta + offset,
  p: sA.params,
  applyCorrections: true,
  periodMode: 'free',
});
assert(Math.abs(extFree.relErrPct) < 0.06, `Expected |err| < 0.06% after 7.5 tau_d ringdown, got ${extFree.relErrPct}%`);

// 5. Genuinely Non-Circular 2-Parameter Power-Law Fit (without pre-assuming p = -2!)
const radii = [0.0465, 0.055, 0.065, 0.080, 0.098, 0.120];
const records = radii.map((r) => {
  const pT = { ...sim.params, r };
  const dtheta = (solveEquilibriumTheta(pT, 'A', 0) - solveEquilibriumTheta(pT, 'B', 0)) / 2;
  return { r, dtheta };
});
const fitFree = fitNonCircularPowerLaw(records, sim.params.L, true);
assert(Math.abs(fitFree.p + 2.0) < 0.005, `Expected non-circular 2-param p ~ -2.000, got ${fitFree.p}`);
assert(fitFree.r2 > 0.99999, `Expected R^2 > 0.99999, got ${fitFree.r2}`);

// 6. Error budget sanity
const budget = computeErrorBudget(sim.params);
assert(budget.orthoRejection > 2e8 && budget.orthoRejection < 2.5e8, 'Earth g orthogonal rejection out of range');
assert(Math.abs(budget.rodSphereBiasPct - (-2.725)) < 0.05, `Expected rod+sphere bias ~ -2.73%, got ${budget.rodSphereBiasPct}`);

console.log('✓ All Cavendish RK4 physics & metrology assertions passed!');
console.log(`  In-position T_A = ${TA_meas.toFixed(2)} s | G_est = ${extInPos.G_est.toExponential(5)} (err ${extInPos.relErrPct.toFixed(3)}%)`);
console.log(`  Source-removed T_0 = ${d.Td0.toFixed(2)} s | G_est = ${extFree.G_est.toExponential(5)} (err ${extFree.relErrPct.toFixed(4)}%)`);
console.log(`  Non-circular 2-param 1/r^2 fit: p = ${fitFree.p.toFixed(5)} ± ${fitFree.seP.toFixed(5)} (R^2 = ${fitFree.r2.toFixed(6)})`);
