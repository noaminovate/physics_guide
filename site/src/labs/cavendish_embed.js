/**
 * Embedded Interactive 3D Cavendish Torsion Balance Lab
 * Reuses the exact SI-verified RK4 physics engine and Three.js scene from experiments/cavendish-3d/.
 */

import {
  CavendishSimulator,
  extractG,
  fitLogLogPowerLaw,
  fitNonCircularPowerLaw,
  opticalSpotPosition,
  solveEquilibriumTheta,
} from '../../../experiments/cavendish-3d/src/physics.js';
import { drawLogLogPlot, drawOscilloscope } from '../../../experiments/cavendish-3d/src/plots.js';
import { CavendishScene3D } from '../../../experiments/cavendish-3d/src/scene3d.js';

export function mountCavendishLab(container) {
  container.innerHTML = `
    <div class="lab-shell">
      <div class="lab-header">
        <div class="lab-title-group">
          <span class="lab-kicker">INTERACTIVE 3D LABORATORY · RK4 RIGID-BODY ODE</span>
          <h3 class="lab-title">Cavendish Torsion Balance — Inside Cutaway, 2θ Laser Lever &amp; Self-Calibrated G</h3>
        </div>
        <div class="lab-btn-row">
          <button class="lab-btn active" data-act="cutaway">Cutaway: ON</button>
          <button class="lab-btn" data-cam="overview">Overview</button>
          <button class="lab-btn" data-cam="cutaway">Interior</button>
          <button class="lab-btn" data-cam="optical">2θ Screen</button>
        </div>
      </div>

      <div class="lab-body">
        <div class="lab-grid">
          <div>
            <div class="lab-stage cavendish-3d-viewport" data-role="viewport"></div>
            <div style="margin-top: 10px;">
              <canvas data-role="scope" width="520" height="145" style="width:100%; border-radius:7px; border:1px solid #263348;"></canvas>
            </div>
          </div>

          <div class="lab-controls">
            <div class="lab-btn-row">
              <button class="lab-btn active" data-boom="A">Position +A</button>
              <button class="lab-btn" data-boom="0">Neutral (0)</button>
              <button class="lab-btn" data-boom="B">Position −B</button>
            </div>

            <div class="lab-readouts">
              <div class="lab-stat">
                <div class="lab-stat-label">Deflection θ(t)</div>
                <div class="lab-stat-val" data-out="theta">+0.000 mrad</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Laser Spot s = D tan(2θ)</div>
                <div class="lab-stat-val" style="color:#fb5668;" data-out="spot">+0.00 mm</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Extracted Ĝ (Self-Cal)</div>
                <div class="lab-stat-val" style="color:#34d399;" data-out="G">Click Auto-Extract</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Non-Circular 1/r² Fit p</div>
                <div class="lab-stat-val" style="color:#fbbf24;" data-out="p">Click 1/r² Sweep</div>
              </div>
            </div>

            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Source Mass M (each)</span><strong data-val="M">1.50 kg</strong></div>
              <input type="range" data-sl="M" min="0.5" max="4.0" step="0.1" value="1.5" />
            </label>

            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Separation r (center-to-center)</span><strong data-val="r">4.65 cm</strong></div>
              <input type="range" data-sl="r" min="4.65" max="12.0" step="0.05" value="4.65" />
            </label>

            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Time Scale (RK4 Speed)</span><strong data-val="speed">80×</strong></div>
              <input type="range" data-sl="speed" min="10" max="220" step="5" value="80" />
            </label>

            <div class="lab-btn-row">
              <button class="lab-btn primary" data-act="autoG">Run +A/−B Self-Calibrated G</button>
              <button class="lab-btn" data-act="sweep">Run 6-Point 1/r² Fit</button>
            </div>

            <canvas data-role="loglog" width="380" height="135" style="width:100%; border-radius:7px; border:1px solid #263348;"></canvas>

            <div class="lab-note" data-out="note">
              Drag to orbit 3D view. Toggle <strong>+A / −B</strong> to watch the 2θ optical lever swing, or run the self-calibrated Ĝ extraction (cancelling unknown κ and primary test mass m via T_A).
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const viewport = container.querySelector('[data-role="viewport"]');
  const scopeCanvas = container.querySelector('[data-role="scope"]');
  const loglogCanvas = container.querySelector('[data-role="loglog"]');

  const sim = new CavendishSimulator();
  sim.setBoomMode('A');
  sim.phi = sim.targetPhi;

  const scene3d = new CavendishScene3D(viewport);
  let speed = 80;
  let rafId = 0;
  let lastT = performance.now();

  const outTheta = container.querySelector('[data-out="theta"]');
  const outSpot = container.querySelector('[data-out="spot"]');
  const outG = container.querySelector('[data-out="G"]');
  const outP = container.querySelector('[data-out="p"]');
  const outNote = container.querySelector('[data-out="note"]');

  // Cutaway toggle
  const btnCut = container.querySelector('[data-act="cutaway"]');
  btnCut.addEventListener('click', () => {
    const next = !scene3d.cutawayOn;
    scene3d.setCutaway(next);
    btnCut.classList.toggle('active', next);
    btnCut.textContent = `Cutaway: ${next ? 'ON' : 'OFF'}`;
  });

  // Camera presets
  container.querySelectorAll('[data-cam]').forEach((b) => {
    b.addEventListener('click', () => scene3d.setCameraPreset(b.dataset.cam));
  });

  // Boom selector
  const boomBtns = container.querySelectorAll('[data-boom]');
  boomBtns.forEach((b) => {
    b.addEventListener('click', () => {
      boomBtns.forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      sim.setBoomMode(b.dataset.boom);
    });
  });

  // Sliders
  container.querySelector('[data-sl="M"]').addEventListener('input', (e) => {
    const M = parseFloat(e.target.value);
    container.querySelector('[data-val="M"]').textContent = `${M.toFixed(2)} kg`;
    sim.updateParams({ M });
  });

  container.querySelector('[data-sl="r"]').addEventListener('input', (e) => {
    const rCm = parseFloat(e.target.value);
    container.querySelector('[data-val="r"]').textContent = `${rCm.toFixed(2)} cm`;
    sim.updateParams({ r: rCm / 100 });
  });

  container.querySelector('[data-sl="speed"]').addEventListener('input', (e) => {
    speed = parseInt(e.target.value, 10);
    container.querySelector('[data-val="speed"]').textContent = `${speed}×`;
  });

  // Auto +A/-B Self-Calibrated G Extraction
  container.querySelector('[data-act="autoG"]').addEventListener('click', () => {
    const pA = new CavendishSimulator({ ...sim.params });
    pA.setBoomMode('A');
    pA.phi = pA.targetPhi;
    pA.step(16000);
    const TA = pA.measuredPeriod || pA.derived.TA / Math.sqrt(1 - pA.params.zeta ** 2);

    const pB = new CavendishSimulator({ ...sim.params });
    pB.setBoomMode('B');
    pB.phi = pB.targetPhi;
    pB.step(16000);

    const res = extractG({
      T_meas: TA,
      thetaA: pA.theta,
      thetaB: pB.theta,
      p: sim.params,
      applyCorrections: true,
      periodMode: 'in_position',
    });
    if (res) {
      outG.textContent = `${(res.G_est * 1e11).toFixed(4)}×10⁻¹¹ (${res.relErrPct >= 0 ? '+' : ''}${res.relErrPct.toFixed(2)}%)`;
      outNote.innerHTML = `Self-calibrated from in-position period <strong>T_A = ${TA.toFixed(1)} s</strong> and differential <strong>Δθ = ${(res.deltaTheta * 1000).toFixed(3)} mrad</strong>. Both unknown κ and primary small mass m cancelled identically.`;
    }
  });

  // Non-Circular 6-Point 1/r^2 Sweep
  function runSweep() {
    const radii = [0.0465, 0.055, 0.065, 0.08, 0.098, 0.12];
    const records = radii.map((r) => {
      const pT = { ...sim.params, r };
      const dtheta = (solveEquilibriumTheta(pT, 'A', 0) - solveEquilibriumTheta(pT, 'B', 0)) / 2;
      const beta = Math.pow(1 + (4 * pT.L * pT.L) / (r * r), -1.5);
      const rEff = r - pT.L * dtheta;
      const dthetaCorr = (dtheta / (1 - beta)) * ((rEff * rEff) / (r * r));
      return { r, dtheta, dthetaCorr, beta };
    });

    const fitRaw = fitLogLogPowerLaw(records.map((x) => ({ x: Math.log(x.r), y: Math.log(x.dtheta) })));
    const fitCorr = fitLogLogPowerLaw(records.map((x) => ({ x: Math.log(x.r), y: Math.log(x.dthetaCorr) })));
    const fitFree = fitNonCircularPowerLaw(records, sim.params.L, true);

    drawLogLogPlot(loglogCanvas, records, fitRaw, fitCorr);
    if (fitFree && fitRaw) {
      outP.textContent = `${fitFree.p.toFixed(4)} (raw: ${fitRaw.slope.toFixed(2)})`;
      outNote.innerHTML = `Non-circular 2-parameter fit extracts <strong>p = ${fitFree.p.toFixed(4)} ± ${fitFree.seP.toFixed(4)}</strong> (R² = ${fitFree.r2.toFixed(6)}) without pre-assuming p = −2. Raw slope is ${fitRaw.slope.toFixed(2)} because cross-pull β(r) grows from 7.5% to 45.3% at 12 cm.`;
    }
  }

  container.querySelector('[data-act="sweep"]').addEventListener('click', runSweep);
  drawLogLogPlot(loglogCanvas, [], null, null);

  function loop(now) {
    rafId = requestAnimationFrame(loop);
    const dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;

    sim.step(dt * speed);
    scene3d.syncFromSim(sim);
    scene3d.render();

    const thMrad = sim.theta * 1000;
    const spotMm = opticalSpotPosition(sim.theta, sim.params.D) * 1000;
    outTheta.textContent = `${thMrad >= 0 ? '+' : ''}${thMrad.toFixed(3)} mrad`;
    outSpot.textContent = `${spotMm >= 0 ? '+' : ''}${spotMm.toFixed(1)} mm`;

    const thEq = solveEquilibriumTheta(sim.params, sim.boomMode, 0);
    drawOscilloscope(scopeCanvas, sim.history, thEq, sim.boomMode, sim.params.D);
  }
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    scene3d.dispose();
  };
}
