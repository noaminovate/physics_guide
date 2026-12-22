/**
 * Cavendish Torsion Balance — Exact SI Physics Engine & RK4 Integrator
 * Modeled on a PASCO AP-8215A / Leybold 332 101 tabletop apparatus.
 * All units strictly SI (m, kg, s, rad, N, N·m).
 */

export const CODATA_G = 6.67430e-11; // m^3 kg^-1 s^-2
export const EARTH_G = 9.80665;      // m/s^2
export const K_BOLTZMANN = 1.380649e-23; // J/K

export const DEFAULT_PARAMS = {
  G: CODATA_G,
  m: 0.0383,         // kg (each tungsten small test sphere)
  R_m: 0.007802,     // m
  L: 0.0500,         // m (beam half-length)
  m_rod: 0.00420,    // kg (uniform aluminum crossbar, total length 2L)
  M: 1.500,          // kg (each lead large source sphere)
  R_M: 0.031608,     // m
  r: 0.0465,         // m (nominal center-to-center separation at theta = 0)
  kappa: 2.160e-8,   // N·m/rad (BeCu torsion ribbon)
  zeta: 0.045,       // natural laminar air-drag damping ratio
  D: 5.00,           // m (mirror-to-screen optical lever distance)
  T_K: 300,          // K (ambient room temperature for Brownian reference)
  thetaWall: 0.082,  // rad (mechanical glass enclosure stop)
  includeCrossPull: true,
  noiseEnabled: false,
};

/**
 * Compute derived mechanical, geometric, and perturbative parameters.
 */
export function computeDerived(p) {
  const I_pts = 2 * p.m * p.L * p.L;
  const I_rod = (1 / 3) * p.m_rod * p.L * p.L;
  const I_sph = (4 / 5) * p.m * p.R_m * p.R_m;
  const I = I_pts + I_rod + I_sph;
  const eta_I = I / I_pts;

  const omega0 = Math.sqrt(p.kappa / I);
  const T0 = (2 * Math.PI) / omega0;
  const Td0 = T0 / Math.sqrt(Math.max(1 - p.zeta * p.zeta, 1e-6));
  const c = 2 * p.zeta * Math.sqrt(p.kappa * I);

  const R_b = Math.hypot(p.L, p.r);
  const phiA = Math.atan2(p.r, p.L);
  const phi0 = Math.PI / 2;
  const phiB = Math.PI - phiA;

  const beta = Math.pow(1 + (4 * p.L * p.L) / (p.r * p.r), -1.5);
  const betaActive = p.includeCrossPull ? beta : 0;

  // Gravitational negative spring stiffness k_g = d(tau_grav)/d(theta) at (0, phiA)
  const k_g =
    ((2 * p.G * p.M * p.m * p.L * p.L) / Math.pow(p.r, 3)) *
    (2 + betaActive * (1 + (3 * p.r * p.r) / (p.r * p.r + 4 * p.L * p.L)));

  const kappaEffA = Math.max(p.kappa - k_g, p.kappa * 0.1);
  const TA = 2 * Math.PI * Math.sqrt(I / kappaEffA);

  return {
    I_pts,
    I_rod,
    I_sph,
    I,
    eta_I,
    omega0,
    T0,
    Td0,
    TA,
    c,
    R_b,
    phiA,
    phi0,
    phiB,
    beta,
    betaActive,
    k_g,
  };
}

/**
 * Exact 2D/3D z-axis gravitational torque on the suspended dumbbell.
 * Relative angle alpha = phi - theta.
 * In neutral mode (boomMode === '0'), if cross-pull is disabled, return 0
 * so the neutral calibration state remains symmetrically balanced.
 */
export function computeGravTorque(theta, phi, p, derived, boomMode = 'A') {
  if (boomMode === '0' && !p.includeCrossPull) {
    return 0;
  }
  const alpha = phi - theta;
  const R_b = derived.R_b;
  const sumSq = R_b * R_b + p.L * p.L;
  const cross = 2 * R_b * p.L * Math.cos(alpha);
  const minDistSq = Math.pow(p.R_m + p.R_M, 2);

  const dNear = Math.sqrt(Math.max(sumSq - cross, minDistSq));
  const dFar = Math.sqrt(Math.max(sumSq + cross, minDistSq));
  const pref = 2 * p.G * p.M * p.m * p.L * R_b * Math.sin(alpha);

  if (p.includeCrossPull) {
    return pref * (1 / (dNear * dNear * dNear) - 1 / (dFar * dFar * dFar));
  }

  // Educational single-pair mode (near sphere only, omitting opposite cross-pull)
  if (dNear <= dFar) {
    return pref / (dNear * dNear * dNear);
  }
  return -pref / (dFar * dFar * dFar);
}

/**
 * Solve exact nonlinear static equilibrium kappa * (theta - thetaZero) = tau_grav(theta, phi).
 */
export function solveEquilibriumTheta(p, boomMode, thetaZero = 0) {
  const d = computeDerived(p);
  if (boomMode === '0') return thetaZero;
  const phi = boomMode === 'A' ? d.phiA : d.phiB;

  let theta = thetaZero;
  for (let i = 0; i < 20; i++) {
    const tau = computeGravTorque(theta, phi, p, d, boomMode);
    const next = thetaZero + tau / p.kappa;
    if (Math.abs(next - theta) < 1e-12) {
      theta = next;
      break;
    }
    theta = next;
  }
  return Math.max(-p.thetaWall, Math.min(p.thetaWall, theta));
}

/**
 * Optical lever spot displacement on a flat screen at distance D: s = D * tan(2*theta).
 */
export function opticalSpotPosition(theta, D) {
  return D * Math.tan(2 * theta);
}

/**
 * Self-calibrated G extraction from measured period T and differential deflection (+A / -B).
 * Cancels both unknown torsion constant kappa and primary test mass m.
 */
export function extractG({
  T_meas,
  thetaA,
  thetaB,
  p,
  applyCorrections = true,
  periodMode = 'free', // 'free' (T0) or 'in_position' (TA)
}) {
  const d = computeDerived(p);
  const deltaTheta = (thetaA - thetaB) / 2;
  const zeroOffset = (thetaA + thetaB) / 2;

  if (!T_meas || T_meas <= 0 || !Number.isFinite(deltaTheta)) {
    return null;
  }

  // Undamped period recovery from damped period T_d = T / sqrt(1 - zeta^2)
  const T_undamped = applyCorrections
    ? T_meas * Math.sqrt(Math.max(1 - p.zeta * p.zeta, 1e-6))
    : T_meas;

  // Ideal textbook formula (point masses, no cross-pull, no gravitational gradient)
  let G_est =
    (4 * Math.PI * Math.PI * p.L * p.r * p.r * deltaTheta) /
    (p.M * T_undamped * T_undamped);

  if (applyCorrections) {
    // 1. Finite rod + small sphere self-inertia factor eta_I
    G_est *= d.eta_I;
    // 2. Far-sphere cross-pull correction (1 - beta)^-1 if active in apparatus
    if (p.includeCrossPull) {
      G_est /= 1 - d.beta;
    }
    // 3. Gravitational gradient (negative spring constant k_g) correction when using source-removed free period T0:
    // Exact geometry-only torque ratio tau_grav(0, phiA) / tau_grav(deltaTheta, phiA) cancels G and m identically!
    if (periodMode === 'free') {
      const tau0 = computeGravTorque(0, d.phiA, p, d, 'A');
      const tauEq = computeGravTorque(Math.abs(deltaTheta), d.phiA, p, d, 'A');
      if (Math.abs(tauEq) > 1e-30) {
        G_est *= tau0 / tauEq;
      }
    }
  }

  const relErrPct = ((G_est - p.G) / p.G) * 100;
  return {
    deltaTheta,
    zeroOffset,
    T_undamped,
    G_est,
    relErrPct,
  };
}

/**
 * Ordinary Least Squares (OLS) linear regression on log-log data: y = p * x + c.
 */
export function fitLogLogPowerLaw(points) {
  const n = points.length;
  if (n < 2) return null;

  let sx = 0;
  let sy = 0;
  for (const pt of points) {
    sx += pt.x;
    sy += pt.y;
  }
  const mx = sx / n;
  const my = sy / n;

  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (const pt of points) {
    const dx = pt.x - mx;
    const dy = pt.y - my;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  if (sxx < 1e-18) return null;

  const slope = sxy / sxx;
  const intercept = my - slope * mx;
  let sse = 0;
  for (const pt of points) {
    const pred = slope * pt.x + intercept;
    const err = pt.y - pred;
    sse += err * err;
  }
  const r2 = syy > 1e-18 ? 1 - sse / syy : 1;
  const seSlope = n > 2 ? Math.sqrt(Math.max(sse, 0) / ((n - 2) * sxx)) : 0;

  return { slope, intercept, seSlope, r2, n };
}

/**
 * Genuinely non-circular 2-parameter power-law fit over (A, p) without pre-assuming p = -2:
 *   Delta_theta(r) = A * r^p * [1 - (1 + 4 L^2 / r^2)^((p - 1)/2)]
 * Uses golden-section profile least squares in log space over p in [-4.5, -0.5].
 */
export function fitNonCircularPowerLaw(records, L, includeCrossPull = true) {
  const n = records.length;
  if (n < 2) return null;

  // Use finite-deflection separation r_eff = r - L * dtheta (geometric, independent of force law exponent)
  const evalSSR = (pExp) => {
    const diffs = [];
    for (const rec of records) {
      const rEff = rec.r - L * rec.dtheta;
      const crossFactor = includeCrossPull
        ? 1 - Math.pow(1 + (4 * L * L) / (rEff * rEff), (pExp - 1) / 2)
        : 1;
      if (crossFactor <= 1e-9) return { ssr: 1e30, logA: 0 };
      const modelShape = pExp * Math.log(rEff) + Math.log(crossFactor);
      diffs.push(Math.log(rec.dtheta) - modelShape);
    }
    const logA = diffs.reduce((a, b) => a + b, 0) / n;
    let ssr = 0;
    for (const d of diffs) {
      const e = d - logA;
      ssr += e * e;
    }
    return { ssr, logA };
  };

  let a = -4.5;
  let b = -0.5;
  const gr = (Math.sqrt(5) - 1) / 2;
  let c = b - gr * (b - a);
  let d = a + gr * (b - a);
  let fc = evalSSR(c).ssr;
  let fd = evalSSR(d).ssr;

  for (let i = 0; i < 60; i++) {
    if (fc < fd) {
      b = d;
      d = c;
      fd = fc;
      c = b - gr * (b - a);
      fc = evalSSR(c).ssr;
    } else {
      a = c;
      c = d;
      fc = fd;
      d = a + gr * (b - a);
      fd = evalSSR(d).ssr;
    }
  }

  const pBest = 0.5 * (a + b);
  const { ssr, logA } = evalSSR(pBest);

  // Compute R^2 on log(dtheta) and numerical Hessian-based standard error of p
  const ys = records.map((rec) => Math.log(rec.dtheta));
  const my = ys.reduce((acc, v) => acc + v, 0) / n;
  const syy = ys.reduce((acc, v) => acc + (v - my) * (v - my), 0);
  const r2 = syy > 1e-18 ? 1 - ssr / syy : 1;

  const dp = 1e-4;
  const d2 = (evalSSR(pBest + dp).ssr - 2 * ssr + evalSSR(pBest - dp).ssr) / (dp * dp);
  const sigma2 = n > 2 ? ssr / (n - 2) : 0;
  const seP = n > 2 && d2 > 1e-12 ? Math.sqrt((2 * sigma2) / d2) : 0;

  return { p: pBest, seP, logA, r2, n };
}

/**
 * Compute live quantitative Resolution & Error Budget metrics for current apparatus settings.
 */
export function computeErrorBudget(p) {
  const d = computeDerived(p);
  const thetaEq = solveEquilibriumTheta(p, 'A', 0);
  const tauSig = computeGravTorque(thetaEq, d.phiA, p, d, 'A');
  const tauNear0 = (2 * p.G * p.M * p.m * p.L) / (p.r * p.r);
  const tauFar0 = tauNear0 * d.beta;
  const earthTorqueScale = 2 * p.m * EARTH_G * p.L;
  const orthoRejection = earthTorqueScale / Math.max(Math.abs(tauSig), 1e-30);
  const orthoRejectionDb = 20 * Math.log10(orthoRejection);
  // Full +A to -B shift: s(+A) - s(-B) = 2 * D * tan(2*thetaEq) ~ 4*D*thetaEq
  const spotShiftAB = opticalSpotPosition(thetaEq, p.D) - opticalSpotPosition(-thetaEq, p.D);
  const thetaThermalRms = Math.sqrt((K_BOLTZMANN * p.T_K) / p.kappa);
  const tauThermalRms = Math.sqrt(p.kappa * K_BOLTZMANN * p.T_K);
  const thermalFracPct = (thetaThermalRms / Math.max(Math.abs(thetaEq), 1e-12)) * 100;
  const dampingBiasPct = -(p.zeta * p.zeta) * 100; // T_d^2 vs T^2 bias: -zeta^2
  const gradShiftPct = (d.k_g / p.kappa) * 100;
  const rodSphereBiasPct = (1 / d.eta_I - 1) * 100;
  const crossPullBiasPct = -d.beta * 100;
  const rMetrologyPct = (2 * 0.0005 / p.r) * 100; // +-0.5 mm error

  return {
    derived: d,
    thetaEq,
    tauSig,
    tauNear0,
    tauFar0,
    earthTorqueScale,
    orthoRejection,
    orthoRejectionDb,
    spotShiftAB,
    thetaThermalRms,
    tauThermalRms,
    thermalFracPct,
    dampingBiasPct,
    gradShiftPct,
    rodSphereBiasPct,
    crossPullBiasPct,
    rMetrologyPct,
  };
}

/**
 * Stateful Cavendish RK4 Simulator with smooth boom slewing, period detection,
 * and optional convection noise + zero-point drift.
 */
export class CavendishSimulator {
  constructor(initialParams = {}) {
    this.params = { ...DEFAULT_PARAMS, ...initialParams };
    this.derived = computeDerived(this.params);

    this.t = 0;
    this.theta = 0;
    this.omega = 0;
    this.boomMode = '0'; // 'A' | '0' | 'B'
    this.phi = this.derived.phi0;
    this.targetPhi = this.derived.phi0;

    // Noise & drift state (active only when params.noiseEnabled === true)
    this.staticZeroOffset = 0.00072; // +0.72 mrad static offset (cancelled by +A/-B!)
    this.driftRate = 0.00010 / 3600; // +0.10 mrad/hr slow thermal creep
    this.convectionTorque = 0;       // Ornstein-Uhlenbeck low-pass filtered air draft

    // Oscilloscope ring buffer
    this.history = [];
    this.maxHistorySeconds = 2600;
    this.sampleAccumulator = 0;

    // Period detector (tracks oscillation turning points where omega changes sign)
    this.lastOmegaSign = 0;
    this.extremaTimes = [];
    this.measuredPeriod = null;
  }

  updateParams(patch) {
    Object.assign(this.params, patch);
    this.derived = computeDerived(this.params);
    this.targetPhi = this.getModePhi(this.boomMode);
    if (this.boomMode === '0') {
      this.phi = this.derived.phi0;
    }
  }

  getModePhi(mode) {
    if (mode === 'A') return this.derived.phiA;
    if (mode === 'B') return this.derived.phiB;
    return this.derived.phi0;
  }

  setBoomMode(mode) {
    this.boomMode = mode;
    this.targetPhi = this.getModePhi(mode);
    this.extremaTimes = [];
  }

  reset() {
    this.t = 0;
    this.theta = 0;
    this.omega = 0;
    this.convectionTorque = 0;
    this.phi = this.targetPhi;
    this.history = [];
    this.extremaTimes = [];
    this.measuredPeriod = null;
    this.lastOmegaSign = 0;
  }

  applyImpulse(deltaOmega = 1.1e-4) {
    this.omega += deltaOmega;
  }

  currentZeroOffset(time = this.t) {
    if (!this.params.noiseEnabled) return 0;
    return this.staticZeroOffset + this.driftRate * time;
  }

  /**
   * Instantaneous angular acceleration d(omega)/dt.
   */
  acceleration(theta, omega, phi, time) {
    const p = this.params;
    const d = this.derived;
    const tauGrav = computeGravTorque(theta, phi, p, d, this.boomMode);
    const thetaZero = this.currentZeroOffset(time);
    const tauRestore = -p.kappa * (theta - thetaZero);
    const tauDamp = -d.c * omega;
    const tauNoise = p.noiseEnabled ? this.convectionTorque : 0;
    return (tauGrav + tauRestore + tauDamp + tauNoise) / d.I;
  }

  /**
   * Advance simulation by simDt seconds using fixed-step 4th-order Runge-Kutta (RK4).
   */
  step(simDt) {
    const maxStep = 0.25; // s (dt / T0 < 4.2e-4 => machine-precision RK4 accuracy)
    let remaining = Math.max(0, simDt);

    while (remaining > 1e-9) {
      const h = Math.min(remaining, maxStep);

      // Smoothly slew source boom toward target angle (max 0.08 rad/s in sim time)
      const phiDiff = this.targetPhi - this.phi;
      if (Math.abs(phiDiff) > 1e-6) {
        const maxSlew = 0.08 * h;
        this.phi += Math.sign(phiDiff) * Math.min(Math.abs(phiDiff), maxSlew);
      } else {
        this.phi = this.targetPhi;
      }

      // Update Ornstein-Uhlenbeck air-convection torque if noise enabled
      if (this.params.noiseEnabled) {
        const tauCorr = 45.0; // s correlation time of enclosure thermal eddy
        const sigmaTau = 2.8e-12; // N·m RMS (~1.7% of signal, typical tabletop soak)
        const alphaOU = Math.exp(-h / tauCorr);
        const u1 = Math.max(Math.random(), 1e-12);
        const u2 = Math.random();
        const gauss = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        this.convectionTorque =
          alphaOU * this.convectionTorque +
          sigmaTau * Math.sqrt(1 - alphaOU * alphaOU) * gauss;
      } else {
        this.convectionTorque = 0;
      }

      const prevOmega = this.omega;

      // Classic RK4 on state (theta, omega)
      const th0 = this.theta;
      const om0 = this.omega;
      const t0 = this.t;

      const k1_th = om0;
      const k1_om = this.acceleration(th0, om0, this.phi, t0);

      const k2_th = om0 + 0.5 * h * k1_om;
      const k2_om = this.acceleration(th0 + 0.5 * h * k1_th, k2_th, this.phi, t0 + 0.5 * h);

      const k3_th = om0 + 0.5 * h * k2_om;
      const k3_om = this.acceleration(th0 + 0.5 * h * k2_th, k3_th, this.phi, t0 + 0.5 * h);

      const k4_th = om0 + h * k3_om;
      const k4_om = this.acceleration(th0 + h * k3_th, k4_th, this.phi, t0 + h);

      this.theta = th0 + (h / 6) * (k1_th + 2 * k2_th + 2 * k3_th + k4_th);
      this.omega = om0 + (h / 6) * (k1_om + 2 * k2_om + 2 * k3_om + k4_om);
      this.t = t0 + h;

      // Mechanical glass-case stops
      if (this.theta > this.params.thetaWall) {
        this.theta = this.params.thetaWall;
        if (this.omega > 0) this.omega *= -0.25;
      } else if (this.theta < -this.params.thetaWall) {
        this.theta = -this.params.thetaWall;
        if (this.omega < 0) this.omega *= -0.25;
      }

      // Detect oscillation turning points (omega sign flips) for live period readout
      if (
        Math.abs(phiDiff) < 1e-4 &&
        prevOmega * this.omega <= 0 &&
        Math.abs(prevOmega - this.omega) > 1e-10
      ) {
        const frac = Math.abs(prevOmega) / (Math.abs(prevOmega) + Math.abs(this.omega) + 1e-18);
        const tCross = t0 + frac * h;
        const lastT = this.extremaTimes[this.extremaTimes.length - 1];
        if (!lastT || tCross - lastT > 50) {
          this.extremaTimes.push(tCross);
          if (this.extremaTimes.length > 8) this.extremaTimes.shift();
          if (this.extremaTimes.length >= 3) {
            // Average full period across consecutive half-cycles
            let sumHalf = 0;
            for (let i = 1; i < this.extremaTimes.length; i++) {
              sumHalf += this.extremaTimes[i] - this.extremaTimes[i - 1];
            }
            this.measuredPeriod = (2 * sumHalf) / (this.extremaTimes.length - 1);
          }
        }
      }

      // Downsample oscilloscope trace every ~2.5 sim seconds
      this.sampleAccumulator += h;
      if (this.sampleAccumulator >= 2.5) {
        this.sampleAccumulator = 0;
        this.history.push({
          t: this.t,
          theta: this.theta,
          spot: opticalSpotPosition(this.theta, this.params.D),
          mode: this.boomMode,
        });
        const cutoff = this.t - this.maxHistorySeconds;
        while (this.history.length > 2 && this.history[0].t < cutoff) {
          this.history.shift();
        }
      }

      remaining -= h;
    }
  }

  getInstantGravTorque() {
    return computeGravTorque(this.theta, this.phi, this.params, this.derived, this.boomMode);
  }
}
