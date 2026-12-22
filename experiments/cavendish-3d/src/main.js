/**
 * Main Application Controller — Cavendish Torsion Balance 3D Lab
 */

import {
  CavendishSimulator,
  computeErrorBudget,
  extractG,
  fitLogLogPowerLaw,
  fitNonCircularPowerLaw,
  opticalSpotPosition,
  solveEquilibriumTheta,
} from './physics.js';
import { drawLogLogPlot, drawOscilloscope } from './plots.js';
import { CavendishScene3D } from './scene3d.js';

const sim = new CavendishSimulator();
const scene3d = new CavendishScene3D(document.getElementById('canvas-container'));

// UI State
let paused = false;
let timeScale = 80;
let captured = {
  T0: null,
  periodMode: 'free',
  thetaA: null,
  thetaB: null,
};
let invSqRecords = []; // [{ r, dtheta, dthetaCorr, beta }]

// DOM refs
const el = {
  btnCutaway: document.getElementById('btn-cutaway'),
  btnErrorBudget: document.getElementById('btn-error-budget'),
  btnCloseBudget: document.getElementById('btn-close-budget'),
  drawerBudget: document.getElementById('error-budget-drawer'),
  budgetBody: document.getElementById('error-budget-body'),

  hudState: document.getElementById('hud-state'),
  hudTheta: document.getElementById('hud-theta'),
  hudSpot: document.getElementById('hud-spot'),
  hudTorque: document.getElementById('hud-torque'),
  hudTime: document.getElementById('hud-time'),

  btnPause: document.getElementById('btn-pause'),
  btnReset: document.getElementById('btn-reset'),
  btnKick: document.getElementById('btn-kick'),
  boomBtns: document.querySelectorAll('.boom-btn'),
  camBtns: document.querySelectorAll('.cam-btn'),
  tabBtns: document.querySelectorAll('.tab-btn'),

  sliderM: document.getElementById('slider-M'),
  sliderR: document.getElementById('slider-r'),
  sliderD: document.getElementById('slider-D'),
  sliderZeta: document.getElementById('slider-zeta'),
  sliderSpeed: document.getElementById('slider-speed'),

  valM: document.getElementById('val-M'),
  valR: document.getElementById('val-r'),
  valD: document.getElementById('val-D'),
  valZeta: document.getElementById('val-zeta'),
  valSpeed: document.getElementById('val-speed'),

  chkCrossPull: document.getElementById('chk-crosspull'),
  chkNoise: document.getElementById('chk-noise'),
  chkExaggerate: document.getElementById('chk-exaggerate'),
  chkApplyCorr: document.getElementById('chk-apply-corr'),

  scopeCanvas: document.getElementById('scope-canvas'),
  scopePeriod: document.getElementById('scope-period'),
  scopeEq: document.getElementById('scope-eq'),

  capT0: document.getElementById('cap-T0'),
  capA: document.getElementById('cap-A'),
  capB: document.getElementById('cap-B'),
  btnCapT0: document.getElementById('btn-cap-T0'),
  btnCapA: document.getElementById('btn-cap-A'),
  btnCapB: document.getElementById('btn-cap-B'),
  btnAutoRun: document.getElementById('btn-auto-run'),

  resDtheta: document.getElementById('res-dtheta'),
  resOffset: document.getElementById('res-offset'),
  resG: document.getElementById('res-G'),
  resErr: document.getElementById('res-err'),

  btnLogPoint: document.getElementById('btn-log-point'),
  btnRunSweep: document.getElementById('btn-run-sweep'),
  btnClearSweep: document.getElementById('btn-clear-sweep'),
  loglogCanvas: document.getElementById('loglog-canvas'),
  invsqSlope: document.getElementById('invsq-slope'),
  invsqSlopeCorr: document.getElementById('invsq-slope-corr'),
  invsqR2: document.getElementById('invsq-r2'),
};

function fmtSci(num, digits = 3) {
  if (!Number.isFinite(num)) return '—';
  if (Math.abs(num) < 1e-30) return '0.000';
  const exp = Math.floor(Math.log10(Math.abs(num)));
  const mant = num / Math.pow(10, exp);
  return `${mant.toFixed(digits)}×10^${exp}`;
}

function setActiveBoom(mode) {
  sim.setBoomMode(mode);
  el.boomBtns.forEach((b) => b.classList.toggle('active', b.dataset.pos === mode));
  const labels = { A: 'POSITION +A', '0': 'NEUTRAL (0)', B: 'POSITION −B' };
  el.hudState.textContent = labels[mode];
}

function updateExtractionUI() {
  el.capT0.textContent = captured.T0 ? `${captured.T0.toFixed(2)} s` : '—';
  el.capA.textContent = captured.thetaA !== null ? `${(captured.thetaA * 1000).toFixed(3)} mrad` : '—';
  el.capB.textContent = captured.thetaB !== null ? `${(captured.thetaB * 1000).toFixed(3)} mrad` : '—';

  if (captured.T0 && captured.thetaA !== null && captured.thetaB !== null) {
    const res = extractG({
      T_meas: captured.T0,
      thetaA: captured.thetaA,
      thetaB: captured.thetaB,
      p: sim.params,
      applyCorrections: el.chkApplyCorr.checked,
      periodMode: captured.periodMode,
    });
    if (res) {
      el.resDtheta.textContent = `${(res.deltaTheta * 1000).toFixed(4)} mrad`;
      el.resOffset.textContent = `${(res.zeroOffset * 1000).toFixed(4)} mrad`;
      el.resG.textContent = `${(res.G_est * 1e11).toFixed(4)} × 10⁻¹¹ m³/(kg·s²)`;
      const sign = res.relErrPct >= 0 ? '+' : '';
      el.resErr.textContent = `${sign}${res.relErrPct.toFixed(3)}%`;
      el.resErr.style.color = Math.abs(res.relErrPct) < 0.8 ? '#34d399' : '#fbbf24';
      return;
    }
  }
  el.resDtheta.textContent = '—';
  el.resOffset.textContent = '—';
  el.resG.textContent = '—';
  el.resErr.textContent = '—';
}

function updateInvSqUI() {
  const rawPts = invSqRecords.map((rec) => ({
    x: Math.log(rec.r),
    y: Math.log(rec.dtheta),
  }));
  const corrPts = invSqRecords.map((rec) => ({
    x: Math.log(rec.r),
    y: Math.log(rec.dthetaCorr),
  }));

  const fitRaw = fitLogLogPowerLaw(rawPts);
  const fitCorr = fitLogLogPowerLaw(corrPts);
  const fitFree = fitNonCircularPowerLaw(invSqRecords, sim.params.L, sim.params.includeCrossPull);

  drawLogLogPlot(el.loglogCanvas, invSqRecords, fitRaw, fitCorr);

  if (fitRaw && fitFree) {
    el.invsqSlope.textContent = `${fitRaw.slope.toFixed(4)} ± ${fitRaw.seSlope.toFixed(4)}`;
    el.invsqSlopeCorr.textContent = `${fitFree.p.toFixed(4)} ± ${fitFree.seP.toFixed(4)}`;
    el.invsqR2.textContent = `R² = ${fitFree.r2.toFixed(6)}  (N = ${fitFree.n})`;
  } else {
    el.invsqSlope.textContent = '—';
    el.invsqSlopeCorr.textContent = '—';
    el.invsqR2.textContent = `N = ${invSqRecords.length} (need ≥ 2)`;
  }
}

function renderErrorBudget() {
  const b = computeErrorBudget(sim.params);
  const d = b.derived;

  el.budgetBody.innerHTML = `
    <div class="budget-kpis">
      <div class="kpi-card">
        <div class="kpi-label">Earth g Orthogonal Rejection</div>
        <div class="kpi-val">${(b.orthoRejection / 1e8).toFixed(2)}×10⁸ (${b.orthoRejectionDb.toFixed(0)} dB)</div>
        <div class="kpi-sub">Vertical weight torque 2mgL vs horizontal τ_g</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Optical Lever 2θ Full Shift (+A↔−B)</div>
        <div class="kpi-val">${(b.spotShiftAB * 1000).toFixed(1)} mm</div>
        <div class="kpi-sub">s = D tan(2θ) at D = ${sim.params.D.toFixed(2)} m, θ_eq = ${(b.thetaEq * 1000).toFixed(3)} mrad</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Free / In-Position Period</div>
        <div class="kpi-val">${d.T0.toFixed(1)} s / ${d.TA.toFixed(1)} s</div>
        <div class="kpi-sub">Gravitational gradient softening: +${(((d.TA - d.T0) / d.T0) * 100).toFixed(2)}%</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">300 K Thermal Brownian Floor</div>
        <div class="kpi-val">${(b.thetaThermalRms * 1e6).toFixed(3)} μrad (${(b.thermalFracPct * 1e4).toFixed(0)} ppm)</div>
        <div class="kpi-sub">θ_th = √(k_B T / κ); far below air convection</div>
      </div>
    </div>

    <div class="formula-box">
      <strong>Self-Calibration Cancellation (L3 — eliminates unknown κ and primary small mass m):</strong><br/>
      I = 2mL² · η_I  (η_I = 1 + m_rod/(6m) + (2/5)(R_m/L)² = ${d.eta_I.toFixed(5)})<br/>
      κ − k_g = 4π² I / T_A²   &amp;   (κ − k_g) Δθ = (2 G M m L / r²) (1 − β),   β = (1 + 4L²/r²)⁻³/² = ${(d.beta * 100).toFixed(2)}%<br/>
      ⇒  <strong>G = [4π² L r² Δθ / (M T_A²)] · [η_I / (1 − β)]</strong>   (m and κ cancel identically!)
    </div>

    <table class="budget-table">
      <thead>
        <tr>
          <th>Error / Confounding Source</th>
          <th>Magnitude / Torque</th>
          <th>Uncorrected Bias in G</th>
          <th>Mitigation &amp; Residual</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Orthogonal Earth Gravity (2mgL)</strong></td>
          <td class="mono">${fmtSci(b.earthTorqueScale, 2)} N·m</td>
          <td class="tag-sys">2.25×10⁸× raw force ratio</td>
          <td>Vertical ribbon tension + differential +A/−B reversal ⇒ <span class="tag-ok">&lt; 0.01%</span></td>
        </tr>
        <tr>
          <td><strong>Far-Sphere Cross-Pull (β)</strong></td>
          <td class="mono">−${fmtSci(b.tauFar0, 2)} N·m</td>
          <td class="tag-sys">${b.crossPullBiasPct.toFixed(2)}%</td>
          <td>Analytic (1 − β)⁻¹ factor ⇒ <span class="tag-ok">&lt; 0.05%</span></td>
        </tr>
        <tr>
          <td><strong>Rod + Finite-Sphere Inertia (η_I)</strong></td>
          <td class="mono">η_I = ${d.eta_I.toFixed(5)}</td>
          <td class="tag-sys">${b.rodSphereBiasPct.toFixed(2)}%</td>
          <td>Explicit η_I = 1 + 0.0183 + 0.0097 ⇒ <span class="tag-ok">&lt; 0.10%</span></td>
        </tr>
        <tr>
          <td><strong>Gravitational Gradient (k_g / κ)</strong></td>
          <td class="mono">k_g = ${fmtSci(d.k_g, 2)} N·m/rad</td>
          <td class="tag-sys">+${b.gradShiftPct.toFixed(2)}% (if using T₀ &amp; raw r)</td>
          <td>Use in-position T_A or r_eff = r − L·Δθ ⇒ <span class="tag-ok">0.02%</span></td>
        </tr>
        <tr>
          <td><strong>Separation Metrology (±0.5 mm)</strong></td>
          <td class="mono">2 δr / r</td>
          <td class="tag-sys">±${b.rMetrologyPct.toFixed(2)}%</td>
          <td>Caliper jig alignment (±0.1 mm) ⇒ <span class="tag-ok">±${(b.rMetrologyPct / 5).toFixed(2)}%</span></td>
        </tr>
        <tr>
          <td><strong>Zero-Point Offset &amp; Creep</strong></td>
          <td class="mono">~0.7 mrad + 0.1 mrad/hr</td>
          <td class="tag-sys">~9% (one-sided)</td>
          <td>+A/−B cancels θ₀ identically; A-B-A cancels drift ⇒ <span class="tag-ok">0.1–0.2%</span></td>
        </tr>
        <tr>
          <td><strong>Air Convection / Drafts</strong></td>
          <td class="mono">~2.8×10⁻¹² N·m (soaked)</td>
          <td class="tag-sys">±1–15% (dominant noise)</td>
          <td>Sealed glass/Al housing + thermal soak ⇒ <span class="tag-ok">0.6–3%</span></td>
        </tr>
        <tr>
          <td><strong>Electrostatic Stray Charge</strong></td>
          <td class="mono">7×10⁻¹⁰ N·m (10 pC)</td>
          <td class="tag-sys">&gt; 400% if ungrounded</td>
          <td>Grounded Faraday case, ribbon &amp; ITO glass ⇒ <span class="tag-ok">&lt; 0.01%</span></td>
        </tr>
        <tr>
          <td><strong>Damped Period Bias (ζ = ${sim.params.zeta.toFixed(3)})</strong></td>
          <td class="mono">T_d = T / √(1 − ζ²)</td>
          <td class="tag-sys">${b.dampingBiasPct.toFixed(2)}%</td>
          <td>Recover undamped T via log decrement ⇒ <span class="tag-ok">&lt; 0.01%</span></td>
        </tr>
        <tr>
          <td><strong>300 K Thermal Brownian Limit</strong></td>
          <td class="mono">${fmtSci(b.tauThermalRms, 2)} N·m</td>
          <td class="tag-ok">${b.thermalFracPct.toFixed(4)}%</td>
          <td>Fundamental k_B T floor (external Act 5 reference)</td>
        </tr>
      </tbody>
    </table>
  `;
}

// === EVENT LISTENERS ===

el.btnCutaway.addEventListener('click', () => {
  const next = !scene3d.cutawayOn;
  scene3d.setCutaway(next);
  el.btnCutaway.classList.toggle('active', next);
  el.btnCutaway.textContent = `Inside Cutaway: ${next ? 'ON' : 'OFF'}`;
});

el.camBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    el.camBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    scene3d.setCameraPreset(btn.dataset.cam);
  });
});

function toggleBudgetDrawer(forceState) {
  const show = forceState !== undefined ? forceState : el.drawerBudget.classList.contains('hidden');
  el.drawerBudget.classList.toggle('hidden', !show);
  el.btnErrorBudget.classList.toggle('active', show);
  el.btnErrorBudget.setAttribute('aria-expanded', String(show));
  if (show) renderErrorBudget();
}

el.btnErrorBudget.addEventListener('click', () => toggleBudgetDrawer());
el.btnCloseBudget.addEventListener('click', () => toggleBudgetDrawer(false));

el.btnPause.addEventListener('click', () => {
  paused = !paused;
  el.btnPause.textContent = paused ? 'Resume' : 'Pause';
  el.btnPause.classList.toggle('active', paused);
});

el.btnReset.addEventListener('click', () => {
  sim.reset();
  captured = { T0: null, periodMode: 'free', thetaA: null, thetaB: null };
  updateExtractionUI();
});

el.btnKick.addEventListener('click', () => {
  sim.applyImpulse(1.25e-4);
});

el.boomBtns.forEach((btn) => {
  btn.addEventListener('click', () => setActiveBoom(btn.dataset.pos));
});

el.tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    el.tabBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    if (btn.dataset.tab === 'invsq') updateInvSqUI();
  });
});

// Sliders
el.sliderM.addEventListener('input', () => {
  const M = parseFloat(el.sliderM.value);
  el.valM.textContent = `${M.toFixed(2)} kg`;
  sim.updateParams({ M });
  if (!el.drawerBudget.classList.contains('hidden')) renderErrorBudget();
  updateExtractionUI();
});

el.sliderR.addEventListener('input', () => {
  const rCm = parseFloat(el.sliderR.value);
  el.valR.textContent = `${rCm.toFixed(2)} cm`;
  sim.updateParams({ r: rCm / 100 });
  if (!el.drawerBudget.classList.contains('hidden')) renderErrorBudget();
  updateExtractionUI();
});

el.sliderD.addEventListener('input', () => {
  const D = parseFloat(el.sliderD.value);
  el.valD.textContent = `${D.toFixed(2)} m`;
  sim.updateParams({ D });
  if (!el.drawerBudget.classList.contains('hidden')) renderErrorBudget();
});

el.sliderZeta.addEventListener('input', () => {
  const zeta = parseFloat(el.sliderZeta.value);
  el.valZeta.textContent = zeta.toFixed(3);
  sim.updateParams({ zeta });
  if (!el.drawerBudget.classList.contains('hidden')) renderErrorBudget();
  updateExtractionUI();
});

el.sliderSpeed.addEventListener('input', () => {
  timeScale = parseInt(el.sliderSpeed.value, 10);
  el.valSpeed.textContent = `${timeScale}×`;
});

el.chkCrossPull.addEventListener('change', () => {
  sim.updateParams({ includeCrossPull: el.chkCrossPull.checked });
  if (!el.drawerBudget.classList.contains('hidden')) renderErrorBudget();
  updateExtractionUI();
});

el.chkNoise.addEventListener('change', () => {
  sim.updateParams({ noiseEnabled: el.chkNoise.checked });
});

el.chkExaggerate.addEventListener('change', () => {
  scene3d.setExaggerate(el.chkExaggerate.checked);
});

el.chkApplyCorr.addEventListener('change', () => updateExtractionUI());

// Manual capture buttons
el.btnCapT0.addEventListener('click', () => {
  if (sim.measuredPeriod) {
    captured.T0 = sim.measuredPeriod;
    captured.periodMode = sim.boomMode === '0' ? 'free' : 'in_position';
  } else {
    // Fallback to damped theoretical period for current mode if user hasn't waited 2 half-cycles
    const baseT = sim.boomMode === '0' ? sim.derived.T0 : sim.derived.TA;
    captured.T0 = baseT / Math.sqrt(Math.max(1 - sim.params.zeta * sim.params.zeta, 1e-6));
    captured.periodMode = sim.boomMode === '0' ? 'free' : 'in_position';
  }
  updateExtractionUI();
});

el.btnCapA.addEventListener('click', () => {
  captured.thetaA = sim.theta;
  updateExtractionUI();
});

el.btnCapB.addEventListener('click', () => {
  captured.thetaB = sim.theta;
  updateExtractionUI();
});

// Automated +A / -B full RK4 sequence (measures in-position T_A during +A ringdown, matching modern Cavendish protocol)
el.btnAutoRun.addEventListener('click', () => {
  // 1. Run Position +A to settled equilibrium via RK4 and capture in-position period T_A from ringdown
  const probeA = new CavendishSimulator({ ...sim.params });
  probeA.setBoomMode('A');
  probeA.phi = probeA.targetPhi;
  probeA.step(16000);
  const thA = probeA.theta;
  const TA_meas = probeA.measuredPeriod || probeA.derived.TA / Math.sqrt(1 - probeA.params.zeta ** 2);

  // 2. Run Position -B to settled equilibrium via RK4
  const probeB = new CavendishSimulator({ ...sim.params });
  probeB.setBoomMode('B');
  probeB.phi = probeB.targetPhi;
  probeB.step(16000);
  const thB = probeB.theta;

  captured = {
    T0: TA_meas,
    periodMode: 'in_position',
    thetaA: thA,
    thetaB: thB,
  };
  updateExtractionUI();

  // Also switch live 3D scene to Position +A so the user watches the live transition
  setActiveBoom('A');
});

// 1/r^2 Log-Log Proof actions
function addInvSqRecord(r, dtheta) {
  const beta = sim.params.includeCrossPull
    ? Math.pow(1 + (4 * sim.params.L * sim.params.L) / (r * r), -1.5)
    : 0;
  const rEff = r - sim.params.L * dtheta;
  // Remove cross-pull (1 - beta) and finite-deflection separation contraction (r/rEff)^2
  const dthetaCorr = (dtheta / (1 - beta)) * ((rEff * rEff) / (r * r));

  // Replace existing point at same r if present
  const idx = invSqRecords.findIndex((rec) => Math.abs(rec.r - r) < 1e-4);
  const entry = { r, dtheta, dthetaCorr, beta };
  if (idx >= 0) invSqRecords[idx] = entry;
  else invSqRecords.push(entry);
  invSqRecords.sort((a, b) => a.r - b.r);
  updateInvSqUI();
}

el.btnLogPoint.addEventListener('click', () => {
  const dtheta = Math.abs(sim.theta - sim.currentZeroOffset());
  if (dtheta < 1e-6) return;
  addInvSqRecord(sim.params.r, dtheta);
});

el.btnRunSweep.addEventListener('click', () => {
  invSqRecords = [];
  const radiiCm = [4.65, 5.5, 6.5, 8.0, 9.8, 12.0];
  for (const rCm of radiiCm) {
    const r = rCm / 100;
    const pTest = { ...sim.params, r, noiseEnabled: false };
    // Run exact nonlinear equilibrium (+A and -B differential)
    const thA = solveEquilibriumTheta(pTest, 'A', 0);
    const thB = solveEquilibriumTheta(pTest, 'B', 0);
    const dtheta = (thA - thB) / 2;
    addInvSqRecord(r, dtheta);
  }
});

el.btnClearSweep.addEventListener('click', () => {
  invSqRecords = [];
  updateInvSqUI();
});

// === INITIALIZATION & ANIMATION LOOP ===

// Start with a subtle impulse in Position +A so the user immediately sees live RK4 dynamics on load!
setActiveBoom('A');
sim.phi = sim.targetPhi;
renderErrorBudget();
updateExtractionUI();
updateInvSqUI();

let lastFrameTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dtReal = Math.min((now - lastFrameTime) / 1000, 0.05);
  lastFrameTime = now;

  if (!paused) {
    sim.step(dtReal * timeScale);
  }

  scene3d.syncFromSim(sim);
  scene3d.render();

  // Live HUD updates
  const thetaMrad = sim.theta * 1000;
  const spotMm = opticalSpotPosition(sim.theta, sim.params.D) * 1000;
  const tau = sim.getInstantGravTorque();
  const thetaEq = solveEquilibriumTheta(sim.params, sim.boomMode, sim.currentZeroOffset());

  el.hudTheta.textContent = `${thetaMrad >= 0 ? '+' : ''}${thetaMrad.toFixed(3)} mrad`;
  el.hudSpot.textContent = `${spotMm >= 0 ? '+' : ''}${spotMm.toFixed(2)} mm`;
  el.hudTorque.textContent = `${(tau * 1e10).toFixed(3)}×10⁻¹⁰ N·m`;
  el.hudTime.textContent = `${sim.t.toFixed(0)} s (${timeScale}×)`;
  el.scopeEq.textContent = `θ_eq (theory): ${(thetaEq * 1000).toFixed(3)} mrad`;
  el.scopePeriod.textContent = sim.measuredPeriod
    ? `T (meas): ${sim.measuredPeriod.toFixed(1)} s`
    : `T (theory): ${(sim.boomMode === '0' ? sim.derived.T0 : sim.derived.TA).toFixed(1)} s`;

  drawOscilloscope(el.scopeCanvas, sim.history, thetaEq, sim.boomMode, sim.params.D);
}

requestAnimationFrame(animate);
