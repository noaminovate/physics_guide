/**
 * Interactive Physics Experiment Laboratories for Acts 0, 1 Beat 2, 2, 3 (NMR Echo), and 4 (Tunneling)
 * Every lab returns a clean teardown function () => void to stop animation frames on navigation.
 */

/* =========================================================================
   1. ACT 0 — SCALING & REGIME EXPLORER (Bond Number Bo, Capillary l_c, Re)
   ========================================================================= */
export function mountScalingLab(container) {
  container.innerHTML = `
    <div class="lab-shell">
      <div class="lab-header">
        <div class="lab-title-group">
          <span class="lab-kicker">INTERACTIVE SCALING LAB · ACT 0</span>
          <h3 class="lab-title">Capillary Length ℓ_c, Bond Number (Bo) &amp; Reynolds Number (Re)</h3>
        </div>
        <div class="lab-btn-row">
          <button class="lab-btn active" data-preset="needle">Steel Needle (Clean Water)</button>
          <button class="lab-btn" data-preset="soap">Add Surfactant (Soap!)</button>
          <button class="lab-btn" data-preset="ship">Steel Sphere (15 mm)</button>
        </div>
      </div>
      <div class="lab-body">
        <div class="lab-grid">
          <div class="lab-stage">
            <canvas data-role="canvas" width="520" height="275"></canvas>
          </div>
          <div class="lab-controls">
            <div class="lab-readouts">
              <div class="lab-stat">
                <div class="lab-stat-label">Capillary Length ℓ_c</div>
                <div class="lab-stat-val" data-out="lc">2.72 mm</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Bond Number (L/ℓ_c)²</div>
                <div class="lab-stat-val" data-out="bo">0.012</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Reynolds Re = ρvL/η</div>
                <div class="lab-stat-val" data-out="re">3.0</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Interface Outcome</div>
                <div class="lab-stat-val" data-out="verdict" style="color:#34d399;">FLOATS (Capillarity)</div>
              </div>
            </div>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Object Radius R (Steel, ρ = 7800 kg/m³)</span><strong data-val="R">0.30 mm</strong></div>
              <input type="range" data-sl="R" min="0.15" max="15.0" step="0.05" value="0.30" />
            </label>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Surface Tension γ (Water → Soapy Water)</span><strong data-val="gamma">72.8 mN/m</strong></div>
              <input type="range" data-sl="gamma" min="20" max="75" step="0.5" value="72.8" />
            </label>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Flow Speed v (for Re drag regime)</span><strong data-val="v">0.005 m/s</strong></div>
              <input type="range" data-sl="v" min="0.0005" max="1.0" step="0.005" value="0.005" />
            </label>
            <div class="lab-note" data-out="note">
              Even though steel is 7.8× denser than water, for R ≪ ℓ_c (Bo ≪ 1) perimeter surface tension 2γL supports weight πR²ρ_s g L. Lower γ with soap and watch Bo jump past the threshold!
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-role="canvas"]');
  const ctx = canvas.getContext('2d');
  const slR = container.querySelector('[data-sl="R"]');
  const slG = container.querySelector('[data-sl="gamma"]');
  const slV = container.querySelector('[data-sl="v"]');

  let state = { Rmm: 0.3, gammaMn: 72.8, v: 0.005, sinkY: 0, phase: 0 };
  let rafId = 0;

  function syncUI() {
    slR.value = state.Rmm;
    slG.value = state.gammaMn;
    slV.value = state.v;
    container.querySelector('[data-val="R"]').textContent = `${state.Rmm.toFixed(2)} mm`;
    container.querySelector('[data-val="gamma"]').textContent = `${state.gammaMn.toFixed(1)} mN/m`;
    container.querySelector('[data-val="v"]').textContent = `${state.v.toFixed(3)} m/s`;
  }

  container.querySelectorAll('[data-preset]').forEach((b) => {
    b.addEventListener('click', () => {
      container.querySelectorAll('[data-preset]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      if (b.dataset.preset === 'needle') state = { ...state, Rmm: 0.3, gammaMn: 72.8, sinkY: 0 };
      if (b.dataset.preset === 'soap') state = { ...state, Rmm: 0.65, gammaMn: 24.0, sinkY: 0 };
      if (b.dataset.preset === 'ship') state = { ...state, Rmm: 12.0, gammaMn: 72.8, sinkY: 0 };
      syncUI();
    });
  });

  slR.addEventListener('input', () => { state.Rmm = parseFloat(slR.value); syncUI(); });
  slG.addEventListener('input', () => { state.gammaMn = parseFloat(slG.value); syncUI(); });
  slV.addEventListener('input', () => { state.v = parseFloat(slV.value); syncUI(); });

  function draw() {
    rafId = requestAnimationFrame(draw);
    state.phase += 0.04;

    const R = state.Rmm * 1e-3;
    const gamma = state.gammaMn * 1e-3;
    const rhoW = 998;
    const rhoS = 7800;
    const g = 9.81;
    const eta = 1.002e-3;

    const lc = Math.sqrt(gamma / (rhoW * g));
    const Bo = (R / lc) ** 2;
    const Re = (rhoW * state.v * (2 * R)) / eta;

    // Max capillary support per unit length for cylinder ~ 2*gamma vs weight pi*R^2*(rhoS-rhoW)*g
    const capRatio = (2 * gamma) / (Math.PI * R * R * (rhoS - rhoW) * g);
    const floats = capRatio >= 1.0;

    container.querySelector('[data-out="lc"]').textContent = `${(lc * 1000).toFixed(2)} mm`;
    container.querySelector('[data-out="bo"]').textContent = Bo < 0.1 ? Bo.toFixed(4) : Bo.toFixed(2);
    container.querySelector('[data-out="re"]').textContent = Re < 10 ? Re.toFixed(2) : Math.round(Re).toLocaleString();
    const vEl = container.querySelector('[data-out="verdict"]');
    vEl.textContent = floats ? `FLOATS (Cap/Wt = ${capRatio.toFixed(2)})` : `SINKS (Cap/Wt = ${capRatio.toFixed(2)})`;
    vEl.style.color = floats ? '#34d399' : '#fb5668';

    // Animate sink depth
    const targetSink = floats ? Math.min(24, 18 / Math.max(capRatio, 1)) : 128;
    state.sinkY += (targetSink - state.sinkY) * 0.08;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#090f19';
    ctx.fillRect(0, 0, w, h);

    // Water body
    const waterY = 108;
    const cx = w / 2;
    const visR = 14 + Math.min(34, Math.sqrt(state.Rmm) * 8.5);
    const objY = waterY + state.sinkY - (floats ? visR * 0.35 : 0);

    // Draw meniscus depression if floating
    ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, waterY);
    if (floats) {
      const dip = Math.min(26, 22 / Math.max(capRatio, 1));
      ctx.bezierCurveTo(cx - 110, waterY, cx - visR - 18, waterY + dip, cx, waterY + dip + 6);
      ctx.bezierCurveTo(cx + visR + 18, waterY + dip, cx + 110, waterY, w, waterY);
    } else {
      for (let x = 0; x <= w; x += 12) {
        const wave = Math.sin(x * 0.05 + state.phase) * 2.5;
        ctx.lineTo(x, waterY + wave);
      }
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Water surface highlight
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (floats) {
      const dip = Math.min(26, 22 / Math.max(capRatio, 1));
      ctx.moveTo(0, waterY);
      ctx.bezierCurveTo(cx - 110, waterY, cx - visR - 18, waterY + dip, cx, waterY + dip + 6);
      ctx.bezierCurveTo(cx + visR + 18, waterY + dip, cx + 110, waterY, w, waterY);
    } else {
      ctx.moveTo(0, waterY);
      for (let x = 0; x <= w; x += 12) {
        ctx.lineTo(x, waterY + Math.sin(x * 0.05 + state.phase) * 2.5);
      }
    }
    ctx.stroke();

    // Steel cross-section cylinder
    ctx.fillStyle = '#94a3b8';
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, objY, visR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Force vectors
    ctx.font = '11px "JetBrains Mono", monospace';
    // Weight arrow down
    ctx.strokeStyle = '#fb5668';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx, objY);
    ctx.lineTo(cx, objY + 42);
    ctx.stroke();
    ctx.fillStyle = '#fb5668';
    ctx.fillText('mg (∝ R²)', cx + 8, objY + 38);

    // Capillary pull arrows if floating
    if (floats) {
      ctx.strokeStyle = '#34d399';
      ctx.beginPath();
      ctx.moveTo(cx - visR, objY);
      ctx.lineTo(cx - visR - 26, objY - 26);
      ctx.moveTo(cx + visR, objY);
      ctx.lineTo(cx + visR + 26, objY - 26);
      ctx.stroke();
      ctx.fillStyle = '#34d399';
      ctx.fillText('γ (perimeter)', cx + visR + 14, objY - 30);
    }

    // Reynolds regime bar at bottom
    const reRegime = Re < 1 ? 'STOKES LINEAR DRAG (Re ≪ 1)' : Re < 1000 ? 'TRANSITIONAL WAKE (1 < Re < 10³)' : 'INERTIAL QUADRATIC DRAG (Re ≫ 1)';
    ctx.fillStyle = '#93a4bc';
    ctx.fillText(`Fluid Drag Regime: ${reRegime}`, 14, h - 14);
  }

  syncUI();
  rafId = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(rafId);
}

/* =========================================================================
   2. ACT 1 BEAT 2 — GYROSCOPIC PRECESSION & FAST-SPIN BREAKDOWN SIMULATOR
   ========================================================================= */
export function mountGyroLab(container) {
  container.innerHTML = `
    <div class="lab-shell">
      <div class="lab-header">
        <div class="lab-title-group">
          <span class="lab-kicker">INTERACTIVE EULER–LAGRANGE LAB · ACT 1 BEAT 2</span>
          <h3 class="lab-title">Gyroscopic Precession vs. L4 Fast-Spin Breakdown (ε = I_⊥ Ω_p / I_s ω_s)</h3>
        </div>
        <div class="lab-btn-row">
          <button class="lab-btn active" data-mode="fast">Fast Spin (ε ≪ 1)</button>
          <button class="lab-btn" data-mode="nutate">Moderate (Nutation)</button>
          <button class="lab-btn" data-mode="drop">ω_s → 0 (Falls!)</button>
        </div>
      </div>
      <div class="lab-body">
        <div class="lab-grid">
          <div class="lab-stage">
            <canvas data-role="canvas" width="520" height="310"></canvas>
          </div>
          <div class="lab-controls">
            <div class="lab-readouts">
              <div class="lab-stat">
                <div class="lab-stat-label">Fast-Spin Param ε</div>
                <div class="lab-stat-val" data-out="eps">0.025</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Precession Ω_p</div>
                <div class="lab-stat-val" data-out="omegaP">1.20 rad/s</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Tilt Angle θ(t)</div>
                <div class="lab-stat-val" data-out="theta">72.0°</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Regime Status</div>
                <div class="lab-stat-val" data-out="status" style="color:#34d399;">L4 VALID (Steady)</div>
              </div>
            </div>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Spin Speed ω_s</span><strong data-val="ws">40 rad/s</strong></div>
              <input type="range" data-sl="ws" min="0" max="60" step="1" value="40" />
            </label>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Initial Tilt θ₀ (from vertical)</span><strong data-val="th0">70°</strong></div>
              <input type="range" data-sl="th0" min="25" max="105" step="1" value="70" />
            </label>
            <div class="lab-btn-row">
              <button class="lab-btn primary" data-act="release">Re-Release Rotor</button>
            </div>
            <div class="lab-note">
              Integrates the exact axisymmetric Euler–Lagrange ODE (keeping <strong>L_prec = I_⊥(n̂ × ṅ)</strong>). At high ω_s, the tip traces a crisp horizontal circle (so(3) precession). Drop ω_s toward 0 to watch L4 break into cusped nutation loops and a falling pendulum!
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-role="canvas"]');
  const ctx = canvas.getContext('2d');
  const slWs = container.querySelector('[data-sl="ws"]');
  const slTh0 = container.querySelector('[data-sl="th0"]');

  const Is = 0.04;
  const Iperp = 0.06;
  const mgl = 1.92;

  let ws = 40;
  let th0Deg = 70;
  let theta = (th0Deg * Math.PI) / 180;
  let dtheta = 0;
  let phi = 0;
  let L3 = Is * ws;
  let Lz = L3 * Math.cos(theta);
  let trail = [];
  let rafId = 0;

  function resetSim() {
    theta = (th0Deg * Math.PI) / 180;
    dtheta = 0;
    phi = 0;
    L3 = Is * ws;
    Lz = L3 * Math.cos(theta); // Released from rest in azimuth -> cusped nutation / fast-spin precession
    trail = [];
  }

  function setPreset(mode) {
    if (mode === 'fast') { ws = 45; th0Deg = 72; }
    if (mode === 'nutate') { ws = 11; th0Deg = 68; }
    if (mode === 'drop') { ws = 0; th0Deg = 60; }
    slWs.value = ws;
    slTh0.value = th0Deg;
    container.querySelector('[data-val="ws"]').textContent = `${ws} rad/s`;
    container.querySelector('[data-val="th0"]').textContent = `${th0Deg}°`;
    resetSim();
  }

  container.querySelectorAll('[data-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      container.querySelectorAll('[data-mode]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      setPreset(b.dataset.mode);
    });
  });

  slWs.addEventListener('input', () => {
    ws = parseFloat(slWs.value);
    container.querySelector('[data-val="ws"]').textContent = `${ws} rad/s`;
    resetSim();
  });
  slTh0.addEventListener('input', () => {
    th0Deg = parseFloat(slTh0.value);
    container.querySelector('[data-val="th0"]').textContent = `${th0Deg}°`;
    resetSim();
  });
  container.querySelector('[data-act="release"]').addEventListener('click', resetSim);

  function stepODE(dt) {
    // Exact Euler-Lagrange ODE for heavy symmetric top with conserved L3 and Lz:
    // dphi = (Lz - L3 cos(theta)) / (Iperp sin^2(theta))
    // ddtheta = sin(theta)cos(theta)*dphi^2 - (L3/Iperp)*sin(theta)*dphi + (mgl/Iperp)*sin(theta)
    const sub = 8;
    const h = dt / sub;
    for (let i = 0; i < sub; i++) {
      const sinT = Math.max(Math.sin(theta), 0.04);
      const cosT = Math.cos(theta);
      const dphi = (Lz - L3 * cosT) / (Iperp * sinT * sinT);
      const ddtheta =
        sinT * cosT * dphi * dphi -
        (L3 / Iperp) * sinT * dphi +
        (mgl / Iperp) * sinT -
        0.12 * dtheta; // tiny pivot damping
      dtheta += ddtheta * h;
      theta += dtheta * h;
      phi += dphi * h;
      if (theta > Math.PI - 0.12) {
        theta = Math.PI - 0.12;
        dtheta *= -0.5;
      }
      if (theta < 0.08) {
        theta = 0.08;
        dtheta *= -0.5;
      }
    }
  }

  function project(x, y, z) {
    // Clean isometric-style 3D projection (z up)
    const cx = canvas.width * 0.5;
    const cy = canvas.height * 0.56;
    const scale = 120;
    const sx = cx + (x * 0.92 - y * 0.38) * scale;
    const sy = cy - (z * 0.88 - y * 0.34 - x * 0.16) * scale;
    return [sx, sy];
  }

  function draw() {
    rafId = requestAnimationFrame(draw);
    stepODE(0.016);

    const nx = Math.sin(theta) * Math.cos(phi);
    const ny = Math.sin(theta) * Math.sin(phi);
    const nz = Math.cos(theta);

    trail.push([nx, ny, nz]);
    if (trail.length > 260) trail.shift();

    const omegaP = ws > 0.5 ? mgl / (Is * ws) : Infinity;
    const eps = ws > 0.5 ? (Iperp * omegaP) / (Is * ws) : Infinity;

    container.querySelector('[data-out="eps"]').textContent = Number.isFinite(eps) ? eps.toFixed(3) : '∞';
    container.querySelector('[data-out="omegaP"]').textContent = Number.isFinite(omegaP) ? `${omegaP.toFixed(2)} rad/s` : 'Undefined';
    container.querySelector('[data-out="theta"]').textContent = `${((theta * 180) / Math.PI).toFixed(1)}°`;
    const st = container.querySelector('[data-out="status"]');
    if (eps < 0.15) { st.textContent = 'L4 VALID (Steady so(3))'; st.style.color = '#34d399'; }
    else if (eps < 1.0) { st.textContent = 'NUTATION (ε ~ O(1))'; st.style.color = '#fbbf24'; }
    else { st.textContent = 'L4 FAILED (Pendulum)'; st.style.color = '#fb5668'; }

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#090f19';
    ctx.fillRect(0, 0, w, h);

    // Reference sphere wireframe (horizontal equator + vertical axis)
    const [ox, oy] = project(0, 0, 0);
    const [zx1, zy1] = project(0, 0, -1.05);
    const [zx2, zy2] = project(0, 0, 1.15);
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(zx1, zy1);
    ctx.lineTo(zx2, zy2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Equator circle
    ctx.strokeStyle = 'rgba(148,163,184,0.18)';
    ctx.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.1) {
      const [px, py] = project(Math.cos(a), Math.sin(a), 0);
      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Tip locus trail (shows steady circle vs nutation cusps vs pendulum drop!)
    if (trail.length > 2) {
      ctx.strokeStyle = eps < 0.15 ? '#34d399' : eps < 1 ? '#fbbf24' : '#fb5668';
      ctx.lineWidth = 2;
      ctx.beginPath();
      trail.forEach(([tx, ty, tz], idx) => {
        const [px, py] = project(tx, ty, tz);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }

    // Pivot stand
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.arc(ox, oy, 5, 0, Math.PI * 2);
    ctx.fill();

    // Rotor axle & disc
    const [tipX, tipY] = project(nx, ny, nz);
    const [midX, midY] = project(nx * 0.72, ny * 0.72, nz * 0.72);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();

    // Spinning flywheel ring
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(midX, midY, 24, 0, Math.PI * 2);
    ctx.stroke();

    // Torque vector tau = r x mg (horizontal, tangent to phi!)
    const tx = -Math.sin(phi) * 0.48;
    const ty = Math.cos(phi) * 0.48;
    const [tauX, tauY] = project(nx + tx, ny + ty, nz);
    ctx.strokeStyle = '#fb5668';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tauX, tauY);
    ctx.stroke();

    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('L_s', tipX + 8, tipY - 6);
    ctx.fillStyle = '#fb5668';
    ctx.fillText('τ = r×mg', tauX + 6, tauY);
    ctx.fillStyle = '#93a4bc';
    ctx.fillText('ẑ', zx2 + 6, zy2 + 4);
  }

  resetSim();
  rafId = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(rafId);
}

/* =========================================================================
   3. ACT 2 — MAGNETIC DIPOLE PRECESSION & STERN–GERLACH GRADIENT LAB
   ========================================================================= */
export function mountDipoleLab(container) {
  container.innerHTML = `
    <div class="lab-shell">
      <div class="lab-header">
        <div class="lab-title-group">
          <span class="lab-kicker">INTERACTIVE ELECTROMAGNETISM LAB · ACT 2</span>
          <h3 class="lab-title">Magnetic Dipole: Uniform B₀ (Larmor + Faraday EMF) vs. Stern–Gerlach Gradient (∂B_z/∂z)</h3>
        </div>
        <div class="lab-btn-row">
          <button class="lab-btn active" data-regime="uniform">Uniform B₀ (F = 0)</button>
          <button class="lab-btn" data-regime="classical">Gradient (Classical Band)</button>
          <button class="lab-btn" data-regime="quantum">Gradient (Act 3 Quantum ±½)</button>
        </div>
      </div>
      <div class="lab-body">
        <div class="lab-grid">
          <div class="lab-stage">
            <canvas data-role="canvas" width="520" height="275"></canvas>
          </div>
          <div class="lab-controls">
            <div class="lab-readouts">
              <div class="lab-stat">
                <div class="lab-stat-label">Field Gradient ∂B_z/∂z</div>
                <div class="lab-stat-val" data-out="grad">0.0 T/m</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Larmor Freq f_L = γB₀/2π</div>
                <div class="lab-stat-val" data-out="fL">63.9 MHz</div>
              </div>
            </div>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Static Field B₀</span><strong data-val="B0">1.50 T</strong></div>
              <input type="range" data-sl="B0" min="0.5" max="4.0" step="0.1" value="1.5" />
            </label>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Gradient Strength ∂B_z/∂z</span><strong data-val="G">0 T/m</strong></div>
              <input type="range" data-sl="G" min="0" max="100" step="2" value="0" />
            </label>
            <div class="lab-note" data-out="note">
              In uniform B₀ (∂B_z/∂z = 0), every dipole precesses in place (inducing sinusoidal Faraday EMF in the pickup coil) with <strong>zero vertical deflection</strong>. Switch to Gradient mode to watch F_z = μ_z ∂B_z/∂z split the beam!
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-role="canvas"]');
  const ctx = canvas.getContext('2d');
  const slB0 = container.querySelector('[data-sl="B0"]');
  const slG = container.querySelector('[data-sl="G"]');

  let regime = 'uniform';
  let B0 = 1.5;
  let grad = 0;
  let particles = [];
  let hits = new Array(36).fill(0);
  let t = 0;
  let rafId = 0;

  function resetBeam() {
    particles = [];
    hits = new Array(36).fill(0);
  }

  container.querySelectorAll('[data-regime]').forEach((b) => {
    b.addEventListener('click', () => {
      container.querySelectorAll('[data-regime]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      regime = b.dataset.regime;
      if (regime === 'uniform') grad = 0;
      else if (grad < 20) grad = 70;
      slG.value = grad;
      container.querySelector('[data-val="G"]').textContent = `${grad} T/m`;
      resetBeam();
    });
  });

  slB0.addEventListener('input', () => {
    B0 = parseFloat(slB0.value);
    container.querySelector('[data-val="B0"]').textContent = `${B0.toFixed(2)} T`;
  });
  slG.addEventListener('input', () => {
    grad = parseFloat(slG.value);
    container.querySelector('[data-val="G"]').textContent = `${grad} T/m`;
    if (grad > 0 && regime === 'uniform') regime = 'classical';
    resetBeam();
  });

  function draw() {
    rafId = requestAnimationFrame(draw);
    t += 0.035;

    container.querySelector('[data-out="grad"]').textContent = `${grad.toFixed(1)} T/m`;
    container.querySelector('[data-out="fL"]').textContent = `${(42.5775 * B0).toFixed(1)} MHz`;

    // Emit dipole particles from oven
    if (Math.random() < 0.42) {
      const muz =
        regime === 'quantum'
          ? Math.random() < 0.5
            ? 1
            : -1
          : Math.random() * 2 - 1;
      particles.push({ x: 54, y: 138, vy: 0, muz, phi: Math.random() * Math.PI * 2 });
    }

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#090f19';
    ctx.fillRect(0, 0, w, h);

    // Magnet region x in [120, 310]
    ctx.fillStyle = 'rgba(56, 189, 248, 0.09)';
    ctx.fillRect(120, 34, 190, 206);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(120, 34, 190, 206);

    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#93a4bc';
    ctx.fillText(grad > 0 ? 'Inhomogeneous Magnet (∂B_z/∂z ≠ 0)' : 'Uniform Magnet (∂B_z/∂z = 0)', 128, 24);

    // Oven
    ctx.fillStyle = '#475569';
    ctx.fillRect(14, 118, 40, 40);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Oven', 20, 142);

    // Detector screen at x = 445
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(445, 30);
    ctx.lineTo(445, 246);
    ctx.stroke();

    // Update & render particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += 3.2;
      if (p.x >= 120 && p.x <= 310) {
        p.vy += -p.muz * (grad * 0.00055);
        p.phi += B0 * 0.22;
      }
      p.y += p.vy;

      // Draw dipole marker
      const col = p.muz > 0 ? '#34d399' : '#fb5668';
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
      ctx.fill();

      if (p.x >= 445) {
        const bin = Math.floor(((p.y - 30) / 216) * hits.length);
        if (bin >= 0 && bin < hits.length) hits[bin]++;
        particles.splice(i, 1);
      }
    }

    // Draw detector histogram
    const maxHit = Math.max(8, ...hits);
    hits.forEach((cnt, idx) => {
      const barW = (cnt / maxHit) * 58;
      const by = 30 + (idx / hits.length) * 216;
      ctx.fillStyle = regime === 'quantum' ? '#38bdf8' : '#fbbf24';
      ctx.fillRect(448, by, barW, 5);
    });

    // Live Faraday pickup sine wave preview at bottom-left when uniform
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let x = 0; x < 100; x++) {
      const amp = 14 * (B0 / 2.5);
      const y = 242 + Math.sin(x * 0.25 * B0 - t * 3 * B0) * amp;
      if (x === 0) ctx.moveTo(14 + x, y);
      else ctx.lineTo(14 + x, y);
    }
    ctx.stroke();
    ctx.fillStyle = '#34d399';
    ctx.fillText('Faraday EMF ∝ ω_L', 14, 218);
  }

  rafId = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(rafId);
}

/* =========================================================================
   4. ACT 3 — UNLOCK #1: NMR HAHN SPIN ECHO & BLOCH ENSEMBLE SIMULATOR
   ========================================================================= */
export function mountNmrEchoLab(container) {
  container.innerHTML = `
    <div class="lab-shell">
      <div class="lab-header">
        <div class="lab-title-group">
          <span class="lab-kicker">UNLOCK #1 INTERACTIVE SIMULATOR · ACT 3 (NMR &amp; MRI)</span>
          <h3 class="lab-title">Hahn Spin Echo (90° − τ − 180° − τ) — Refocusing T₂* Inhomogeneity in the Rotating Frame</h3>
        </div>
        <div class="lab-btn-row">
          <button class="lab-btn primary" data-act="auto">Run Hahn Spin Echo</button>
          <button class="lab-btn" data-act="p90">Fire 90°_x</button>
          <button class="lab-btn" data-act="p180">Fire 180°_y</button>
          <button class="lab-btn" data-act="reset">Reset</button>
        </div>
      </div>
      <div class="lab-body">
        <div class="lab-grid">
          <div class="lab-stage">
            <canvas data-role="canvas" width="520" height="310"></canvas>
          </div>
          <div class="lab-controls">
            <div class="lab-readouts">
              <div class="lab-stat">
                <div class="lab-stat-label">Transverse |M_⊥| / M₀</div>
                <div class="lab-stat-val" data-out="mperp" style="color:#34d399;">0.000</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">True T₂ Envelope</div>
                <div class="lab-stat-val" data-out="env">1.000</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Elapsed Time t</div>
                <div class="lab-stat-val" data-out="time">0.0 ms</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Sequence State</div>
                <div class="lab-stat-val" data-out="phase" style="color:#fbbf24;">EQUILIBRIUM</div>
              </div>
            </div>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Intrinsic Tissue T₂ (irreversible)</span><strong data-val="T2">90 ms</strong></div>
              <input type="range" data-sl="T2" min="30" max="250" step="5" value="90" />
            </label>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Magnet Inhomogeneity ΔB₀ (T₂* dephasing)</span><strong data-val="inhom">High (T₂* ≈ 10 ms)</strong></div>
              <input type="range" data-sl="inhom" min="0.5" max="4.0" step="0.1" value="2.2" />
            </label>
            <div class="lab-note">
              <strong>Left dial:</strong> 25 spin isochromats in the rotating xy-plane (blue = slow, red = fast). <strong>Right trace:</strong> Faraday pickup signal |M_⊥(t)|. Watch the <strong>180° pulse at τ = 35 ms</strong> flip every phase φ → −φ so all spins re-align into a sharp <strong>Spin Echo at 2τ = 70 ms</strong> touching the true e⁻ᵗ/ᵀ² curve!
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-role="canvas"]');
  const ctx = canvas.getContext('2d');
  const slT2 = container.querySelector('[data-sl="T2"]');
  const slInhom = container.querySelector('[data-sl="inhom"]');

  const N = 25;
  let T2 = 90; // ms
  let inhom = 2.2;
  let tMs = 0;
  let active = false;
  let autoEcho = true;
  let fired180 = false;
  const tauMs = 35;
  let spins = [];
  let trace = [];
  let rafId = 0;

  function initSpins(tipped) {
    spins = [];
    for (let i = 0; i < N; i++) {
      const frac = (i / (N - 1)) * 2 - 1; // [-1, +1]
      spins.push({
        frac,
        phi: 0, // angle from +y' axis in rotating frame
        amp: tipped ? 1 : 0,
      });
    }
    tMs = 0;
    trace = [];
    fired180 = false;
  }

  function startAuto() {
    autoEcho = true;
    active = true;
    initSpins(true);
    container.querySelector('[data-out="phase"]').textContent = '90° FIRED → FID';
  }

  function fire180() {
    if (!active) return;
    for (const s of spins) {
      s.phi = -s.phi; // 180_y flips phase across y' axis!
    }
    fired180 = true;
    container.querySelector('[data-out="phase"]').textContent = '180° REFOCUSING!';
  }

  container.querySelector('[data-act="auto"]').addEventListener('click', startAuto);
  container.querySelector('[data-act="p90"]').addEventListener('click', () => {
    autoEcho = false;
    active = true;
    initSpins(true);
    container.querySelector('[data-out="phase"]').textContent = 'MANUAL 90° FID';
  });
  container.querySelector('[data-act="p180"]').addEventListener('click', fire180);
  container.querySelector('[data-act="reset"]').addEventListener('click', () => {
    active = false;
    initSpins(false);
    container.querySelector('[data-out="phase"]').textContent = 'EQUILIBRIUM';
  });

  slT2.addEventListener('input', () => {
    T2 = parseFloat(slT2.value);
    container.querySelector('[data-val="T2"]').textContent = `${T2} ms`;
  });
  slInhom.addEventListener('input', () => {
    inhom = parseFloat(slInhom.value);
    container.querySelector('[data-val="inhom"]').textContent = `Spread ${inhom.toFixed(1)}×`;
  });

  function draw() {
    rafId = requestAnimationFrame(draw);

    if (active) {
      const dtMs = 0.42;
      tMs += dtMs;
      if (autoEcho && !fired180 && tMs >= tauMs) {
        fire180();
      }
      const env = Math.exp(-tMs / T2);
      let sx = 0;
      let sy = 0;
      for (const s of spins) {
        const dOmega = s.frac * inhom * 0.14; // rad/ms
        s.phi += dOmega * dtMs;
        s.amp = env;
        sx += s.amp * Math.sin(s.phi);
        sy += s.amp * Math.cos(s.phi);
      }
      const mPerp = Math.hypot(sx, sy) / N;
      trace.push({ t: tMs, m: mPerp, env });
      if (tMs >= 115) {
        active = false;
        container.querySelector('[data-out="phase"]').textContent = 'ECHO COMPLETE';
      }

      container.querySelector('[data-out="mperp"]').textContent = mPerp.toFixed(3);
      container.querySelector('[data-out="env"]').textContent = env.toFixed(3);
      container.querySelector('[data-out="time"]').textContent = `${tMs.toFixed(1)} ms`;
    }

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#090f19';
    ctx.fillRect(0, 0, w, h);

    // LEFT: Rotating-frame xy Bloch disc
    const cx = 122;
    const cy = 156;
    const R = 88;
    ctx.strokeStyle = 'rgba(148,163,184,0.28)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = '10.5px "JetBrains Mono", monospace';
    ctx.fillStyle = '#93a4bc';
    ctx.fillText('Rotating Frame (x′, y′)', 44, 24);
    ctx.fillText("+y' (Echo Axis)", cx - 44, cy - R - 8);

    let netX = 0;
    let netY = 0;
    for (const s of spins) {
      const rLen = s.amp * R;
      const vx = Math.sin(s.phi) * rLen;
      const vy = -Math.cos(s.phi) * rLen;
      netX += vx / N;
      netY += vy / N;
      const hue = 200 - ((s.frac + 1) / 2) * 190; // cyan (slow) -> red (fast)
      ctx.strokeStyle = `hsla(${hue}, 85%, 62%, 0.65)`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + vx, cy + vy);
      ctx.stroke();
    }

    // Net magnetization M_perp thick white-green arrow
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + netX, cy + netY);
    ctx.stroke();

    // RIGHT: Faraday Coil Signal |M_perp(t)| vs Time
    const px = 248;
    const py = 44;
    const pw = 252;
    const ph = 220;
    ctx.strokeStyle = '#263348';
    ctx.strokeRect(px, py, pw, ph);
    ctx.fillStyle = '#93a4bc';
    ctx.fillText('Faraday Coil Envelope |M_⊥(t)|', px + 4, 24);

    // 180° & 2*tau vertical markers
    const xOfT = (ms) => px + (ms / 115) * pw;
    const yOfM = (val) => py + ph - val * (ph - 16) - 6;

    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(xOfT(tauMs), py);
    ctx.lineTo(xOfT(tauMs), py + ph);
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('180° (τ)', xOfT(tauMs) - 22, py + ph + 15);

    ctx.strokeStyle = '#34d399';
    ctx.beginPath();
    ctx.moveTo(xOfT(2 * tauMs), py);
    ctx.lineTo(xOfT(2 * tauMs), py + ph);
    ctx.stroke();
    ctx.fillStyle = '#34d399';
    ctx.fillText('Echo (2τ)', xOfT(2 * tauMs) - 26, py + ph + 15);
    ctx.setLineDash([]);

    // True T2 decay curve
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.5)';
    ctx.setLineDash([5, 3]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let ms = 0; ms <= 115; ms += 2) {
      const xx = xOfT(ms);
      const yy = yOfM(Math.exp(-ms / T2));
      if (ms === 0) ctx.moveTo(xx, yy);
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Live signal trace
    if (trace.length > 1) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      trace.forEach((pt, idx) => {
        const xx = xOfT(pt.t);
        const yy = yOfM(pt.m);
        if (idx === 0) ctx.moveTo(xx, yy);
        else ctx.lineTo(xx, yy);
      });
      ctx.stroke();
    }
  }

  startAuto();
  rafId = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(rafId);
}

/* =========================================================================
   5. ACT 4 — QUANTUM BARRIER TUNNELING & FOURIER UNCERTAINTY LAB
   ========================================================================= */
export function mountTunnelingLab(container) {
  container.innerHTML = `
    <div class="lab-shell">
      <div class="lab-header">
        <div class="lab-title-group">
          <span class="lab-kicker">INTERACTIVE SCHRÖDINGER SOLVER · ACT 4</span>
          <h3 class="lab-title">Exact 1D Barrier Tunneling T(E) &amp; Evanescent Wave Matching</h3>
        </div>
        <div class="lab-btn-row">
          <button class="lab-btn active" data-preset="tunnel">Sub-Barrier (E &lt; V₀)</button>
          <button class="lab-btn" data-preset="thin">Thin Barrier (STM / Flash)</button>
          <button class="lab-btn" data-preset="over">Over-Barrier Resonance (E &gt; V₀)</button>
        </div>
      </div>
      <div class="lab-body">
        <div class="lab-grid">
          <div class="lab-stage">
            <canvas data-role="canvas" width="520" height="275"></canvas>
          </div>
          <div class="lab-controls">
            <div class="lab-readouts">
              <div class="lab-stat">
                <div class="lab-stat-label">Transmission T(E)</div>
                <div class="lab-stat-val" data-out="T" style="color:#34d399;">14.2%</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Reflection R = 1 − T</div>
                <div class="lab-stat-val" data-out="R" style="color:#fb5668;">85.8%</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">Decay κ (or k_in)</div>
                <div class="lab-stat-val" data-out="kappa">7.24 nm⁻¹</div>
              </div>
              <div class="lab-stat">
                <div class="lab-stat-label">WKB Approx e⁻²ᴷᵈ</div>
                <div class="lab-stat-val" data-out="wkb">12.1%</div>
              </div>
            </div>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Electron Energy E</span><strong data-val="E">3.0 eV</strong></div>
              <input type="range" data-sl="E" min="0.4" max="11.0" step="0.1" value="3.0" />
            </label>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Barrier Height V₀</span><strong data-val="V0">5.0 eV</strong></div>
              <input type="range" data-sl="V0" min="1.0" max="10.0" step="0.1" value="5.0" />
            </label>
            <label class="lab-ctrl">
              <div class="lab-ctrl-row"><span>Barrier Width d</span><strong data-val="d">0.20 nm</strong></div>
              <input type="range" data-sl="d" min="0.05" max="0.80" step="0.01" value="0.20" />
            </label>
            <div class="lab-note">
              Exact stationary Schrödinger boundary-matching solution. Double barrier width d and watch T(E) plummet exponentially—the exact mechanism behind Scanning Tunneling Microscopes and 3D NAND Flash!
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('[data-role="canvas"]');
  const ctx = canvas.getContext('2d');
  const slE = container.querySelector('[data-sl="E"]');
  const slV = container.querySelector('[data-sl="V0"]');
  const slD = container.querySelector('[data-sl="d"]');

  // Electron constant: 2*m_e / hbar^2 in (eV^-1 nm^-2) = 26.2468
  const C_ELECTRON = 26.2468;
  let E = 3.0;
  let V0 = 5.0;
  let d = 0.2;
  let phase = 0;
  let rafId = 0;

  function syncLabels() {
    slE.value = E;
    slV.value = V0;
    slD.value = d;
    container.querySelector('[data-val="E"]').textContent = `${E.toFixed(1)} eV`;
    container.querySelector('[data-val="V0"]').textContent = `${V0.toFixed(1)} eV`;
    container.querySelector('[data-val="d"]').textContent = `${d.toFixed(2)} nm`;
  }

  container.querySelectorAll('[data-preset]').forEach((b) => {
    b.addEventListener('click', () => {
      container.querySelectorAll('[data-preset]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      if (b.dataset.preset === 'tunnel') { E = 3.0; V0 = 5.0; d = 0.22; }
      if (b.dataset.preset === 'thin') { E = 2.5; V0 = 5.0; d = 0.12; }
      if (b.dataset.preset === 'over') { E = 7.4; V0 = 5.0; d = 0.35; }
      syncLabels();
    });
  });

  slE.addEventListener('input', () => { E = parseFloat(slE.value); syncLabels(); });
  slV.addEventListener('input', () => { V0 = parseFloat(slV.value); syncLabels(); });
  slD.addEventListener('input', () => { d = parseFloat(slD.value); syncLabels(); });

  function draw() {
    rafId = requestAnimationFrame(draw);
    phase += 0.06;

    const k = Math.sqrt(C_ELECTRON * E);
    let T = 1;
    let kappaLabel = '';
    let wkbText = '— (E > V₀)';
    const subBarrier = E < V0 - 1e-4;

    if (subBarrier) {
      const kap = Math.sqrt(C_ELECTRON * (V0 - E));
      const sh = Math.sinh(kap * d);
      T = 1 / (1 + (V0 * V0 * sh * sh) / (4 * E * (V0 - E)));
      const wkb = Math.exp(-2 * kap * d);
      kappaLabel = `κ = ${kap.toFixed(2)} nm⁻¹`;
      wkbText = wkb < 0.001 ? `${(wkb * 100).toExponential(2)}%` : `${(wkb * 100).toFixed(2)}%`;
    } else if (Math.abs(E - V0) <= 1e-4) {
      T = 1 / (1 + (C_ELECTRON * V0 * d * d) / 4);
      kappaLabel = 'κ = 0 (E = V₀)';
    } else {
      const k2 = Math.sqrt(C_ELECTRON * (E - V0));
      const sn = Math.sin(k2 * d);
      T = 1 / (1 + (V0 * V0 * sn * sn) / (4 * E * (E - V0)));
      kappaLabel = `k_in = ${k2.toFixed(2)} nm⁻¹`;
    }

    container.querySelector('[data-out="T"]').textContent = T < 0.001 ? `${(T * 100).toExponential(2)}%` : `${(T * 100).toFixed(2)}%`;
    container.querySelector('[data-out="R"]').textContent = `${((1 - T) * 100).toFixed(2)}%`;
    container.querySelector('[data-out="kappa"]').textContent = kappaLabel;
    container.querySelector('[data-out="wkb"]').textContent = wkbText;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#090f19';
    ctx.fillRect(0, 0, w, h);

    // Coordinate mapping: x in [-1.2, +1.6] nm
    const xMin = -1.2;
    const xMax = 1.6;
    const xPx = (x) => ((x - xMin) / (xMax - xMin)) * w;
    const eY = (ev) => h - 28 - (ev / 11.5) * (h - 56);

    // Draw Potential Barrier
    const bx1 = xPx(0);
    const bx2 = xPx(d);
    const byTop = eY(V0);
    const byBot = eY(0);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
    ctx.fillRect(bx1, byTop, bx2 - bx1, byBot - byTop);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(bx1, byTop, bx2 - bx1, byBot - byTop);

    // Energy level line
    const yE = eY(E);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(0, yE);
    ctx.lineTo(w, yE);
    ctx.stroke();
    ctx.setLineDash([]);

    // Plot animated Re(psi(x,t)) around yE
    const ampScale = 34;
    const rAmp = Math.sqrt(Math.max(0, 1 - T));
    const tAmp = Math.sqrt(Math.max(0, T));

    ctx.lineWidth = 2.2;
    // Region I: x < 0 (incident + reflected)
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    for (let px = 0; px <= bx1; px += 2) {
      const x = xMin + (px / w) * (xMax - xMin);
      const val = Math.cos(k * x - phase) + rAmp * Math.cos(-k * x - phase + 0.4);
      const y = yE - val * ampScale * 0.62;
      if (px === 0) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();

    // Region II: inside barrier [0, d]
    ctx.strokeStyle = subBarrier ? '#fb5668' : '#fbbf24';
    ctx.beginPath();
    const leftVal = Math.cos(-phase) + rAmp * Math.cos(-phase + 0.4);
    const rightVal = tAmp * Math.cos(k * d - phase);
    for (let px = bx1; px <= bx2; px += 2) {
      const u = (px - bx1) / Math.max(bx2 - bx1, 1);
      const x = u * d;
      let val;
      if (subBarrier) {
        const kap = Math.sqrt(C_ELECTRON * (V0 - E));
        // Smooth exact-envelope evanescent interpolation matching endpoints
        const decay = Math.exp(-kap * x);
        const endDecay = Math.exp(-kap * d);
        val = (leftVal * (decay - endDecay) + rightVal * (1 - decay)) / Math.max(1 - endDecay, 1e-6);
      } else {
        const k2 = Math.sqrt(C_ELECTRON * Math.max(E - V0, 0.01));
        val = Math.cos(k2 * x - phase);
      }
      const y = yE - val * ampScale * 0.62;
      if (px === bx1) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();

    // Region III: x > d (transmitted)
    ctx.strokeStyle = '#34d399';
    ctx.beginPath();
    for (let px = bx2; px <= w; px += 2) {
      const x = xMin + (px / w) * (xMax - xMin);
      const val = tAmp * Math.cos(k * x - phase);
      const y = yE - val * ampScale * 0.62;
      if (px === bx2) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();

    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('Incident + Reflected', 12, 22);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`V₀ = ${V0.toFixed(1)} eV`, bx1 + 4, Math.max(22, byTop - 6));
    ctx.fillStyle = '#34d399';
    ctx.fillText(`Transmitted (T = ${(T * 100).toFixed(1)}%)`, Math.min(w - 165, bx2 + 10), 22);
  }

  syncLabels();
  rafId = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(rafId);
}
