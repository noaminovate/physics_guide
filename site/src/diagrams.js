/**
 * Precision Technical SVG Illustrations for Acts 0–4
 * Clean editorial scientific line art with semantic color coding.
 */

export const DIAGRAMS = {
  'act0-phase-map': {
    caption:
      'Figure 0.1 — Orthogonality of Geometric Quasi-Statics (Π_qs = L/λ) and Constitutive Linearity (Π_nl = δu/u_char). Devices populate all four quadrants independently.',
    svg: `
      <svg viewBox="0 0 740 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
        <defs>
          <marker id="arr-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#161b24"/>
          </marker>
        </defs>
        <!-- Quadrant shading -->
        <rect x="75" y="24" width="305" height="118" fill="#fcebe8" opacity="0.55"/>
        <rect x="380" y="24" width="305" height="118" fill="#f3efe6" opacity="0.8"/>
        <rect x="75" y="142" width="305" height="118" fill="#e6f4f1" opacity="0.65"/>
        <rect x="380" y="142" width="305" height="118" fill="#e8f1f6" opacity="0.65"/>

        <!-- Threshold dashed lines -->
        <line x1="380" y1="24" x2="380" y2="260" stroke="#9f6315" stroke-width="1.6" stroke-dasharray="6,4"/>
        <line x1="75" y1="142" x2="685" y2="142" stroke="#9f6315" stroke-width="1.6" stroke-dasharray="6,4"/>

        <!-- Axes -->
        <line x1="75" y1="260" x2="700" y2="260" stroke="#161b24" stroke-width="1.8" marker-end="url(#arr-ink)"/>
        <line x1="75" y1="260" x2="75" y2="14" stroke="#161b24" stroke-width="1.8" marker-end="url(#arr-ink)"/>

        <!-- Axis labels -->
        <text x="380" y="294" text-anchor="middle" font-size="13" font-weight="600" fill="#161b24">Geometric / Propagation Scale  Π_qs = L / λ   (log scale)</text>
        <text x="22" y="142" text-anchor="middle" font-size="13" font-weight="600" fill="#161b24" transform="rotate(-90 22 142)">Constitutive Nonlinearity  Π_nl = δu / u_char</text>
        <text x="380" y="275" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#9f6315">L / λ ≈ 0.1</text>
        <text x="69" y="146" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" fill="#9f6315">~0.1</text>

        <!-- Quadrant Labels & Concrete Devices -->
        <text x="92" y="47" font-size="12" font-weight="700" fill="#b53a26">QUASI-STATIC &amp; NONLINEAR</text>
        <circle cx="155" cy="84" r="5" fill="#b53a26"/>
        <text x="167" y="88" font-size="12" fill="#161b24">1 cm Diode @ 1 kHz (L/λ ~ 10⁻⁸)</text>
        <circle cx="155" cy="112" r="5" fill="#b53a26"/>
        <text x="167" y="116" font-size="12" fill="#161b24">Yielded Steel Spring (ε &gt; ε_y)</text>

        <text x="398" y="47" font-size="12" font-weight="700" fill="#525b6c">DISTRIBUTED PDE &amp; NONLINEAR</text>
        <circle cx="430" cy="88" r="5" fill="#525b6c"/>
        <text x="442" y="92" font-size="12" fill="#161b24">Acoustic Shock Wave / Optical Soliton</text>

        <text x="92" y="166" font-size="12" font-weight="700" fill="#166f63">QUASI-STATIC &amp; LINEAR (LTI ODE)</text>
        <circle cx="155" cy="202" r="5" fill="#166f63"/>
        <text x="167" y="206" font-size="12" fill="#161b24">Small-Signal Audio Amp (L/λ ~ 10⁻⁶)</text>
        <circle cx="155" cy="230" r="5" fill="#166f63"/>
        <text x="167" y="234" font-size="12" fill="#161b24">Cavendish Fiber (θ ~ 8 mrad)</text>

        <text x="398" y="166" font-size="12" font-weight="700" fill="#1b4965">DISTRIBUTED PDE &amp; LINEAR</text>
        <circle cx="430" cy="202" r="5" fill="#1b4965"/>
        <text x="442" y="206" font-size="12" fill="#161b24">10 m Coax @ 100 MHz (L/λ ≈ 5)</text>
        <circle cx="430" cy="230" r="5" fill="#1b4965"/>
        <text x="442" y="234" font-size="12" fill="#161b24">Free-Space EM / Quantum Matter Wave</text>
      </svg>
    `,
  },

  'act1-cavendish-geometry': {
    caption:
      'Figure 1.1 — Top-down Cavendish geometry showing the primary near-sphere attraction (d_near = r₀), opposite-side cross-pull (d_far = √(r₀² + 4L²), β = 7.50%), and the 2θ optical lever law of reflection.',
    svg: `
      <svg viewBox="0 0 740 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
        <defs>
          <marker id="a-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#166f63"/>
          </marker>
          <marker id="a-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#b53a26"/>
          </marker>
        </defs>
        <!-- Enclosure outline -->
        <rect x="70" y="102" width="290" height="86" rx="6" fill="#e8f1f6" fill-opacity="0.4" stroke="#1b4965" stroke-width="1.5" stroke-dasharray="5,3"/>
        <text x="80" y="118" font-size="10.5" font-family="JetBrains Mono, monospace" fill="#1b4965">Draft Enclosure (Grounded)</text>

        <!-- Equilibrium reference line -->
        <line x1="90" y1="145" x2="340" y2="145" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,4"/>

        <!-- Deflected Dumbbell (+theta rotated slightly CCW) -->
        <line x1="115" y1="158" x2="315" y2="132" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
        <circle cx="115" cy="158" r="11" fill="#d97706" stroke="#161b24" stroke-width="1.5"/>
        <circle cx="315" cy="132" r="11" fill="#d97706" stroke="#161b24" stroke-width="1.5"/>
        <text x="115" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">m</text>
        <text x="315" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">m</text>

        <!-- Large Source Lead Spheres (+A position) -->
        <circle cx="315" cy="54" r="30" fill="#475569" stroke="#161b24" stroke-width="1.8"/>
        <text x="315" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">M</text>
        <circle cx="115" cy="236" r="30" fill="#475569" stroke="#161b24" stroke-width="1.8"/>
        <text x="115" y="240" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">M</text>

        <!-- Near pull & Cross-pull lines -->
        <line x1="315" y1="120" x2="315" y2="88" stroke="#166f63" stroke-width="2.2" marker-end="url(#a-teal)"/>
        <text x="326" y="102" font-size="11" font-family="JetBrains Mono, monospace" fill="#166f63">F_near ∝ 1/r₀²</text>

        <line x1="124" y1="151" x2="288" y2="68" stroke="#9f6315" stroke-width="1.3" stroke-dasharray="4,3"/>
        <text x="176" y="96" font-size="10.5" font-family="JetBrains Mono, monospace" fill="#9f6315" transform="rotate(-26 176 96)">Cross-pull β = 7.5%</text>

        <line x1="115" y1="170" x2="115" y2="202" stroke="#166f63" stroke-width="2.2" marker-end="url(#a-teal)"/>

        <!-- Mirror at center -->
        <rect x="207" y="134" width="16" height="22" fill="#38bdf8" stroke="#161b24" stroke-width="1.5" transform="rotate(-7.5 215 145)"/>
        <text x="215" y="176" text-anchor="middle" font-size="10.5" font-family="JetBrains Mono, monospace" fill="#1b4965">Mirror (θ)</text>

        <!-- Optical Lever Rays -->
        <line x1="480" y1="145" x2="225" y2="145" stroke="#b53a26" stroke-width="1.8" stroke-dasharray="5,3"/>
        <line x1="225" y1="145" x2="655" y2="78" stroke="#b53a26" stroke-width="2.4" marker-end="url(#a-red)"/>
        <line x1="225" y1="145" x2="655" y2="145" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>

        <!-- 2*theta arc -->
        <path d="M 420 145 A 195 195 0 0 0 417 115" fill="none" stroke="#b53a26" stroke-width="1.8"/>
        <text x="430" y="130" font-size="13" font-weight="700" fill="#b53a26">2θ</text>

        <!-- Graduated Screen -->
        <rect x="658" y="34" width="16" height="222" rx="3" fill="#161b24"/>
        <circle cx="660" cy="78" r="6" fill="#fb5668"/>
        <text x="646" y="28" text-anchor="end" font-size="11.5" font-weight="600" fill="#161b24">Screen (D = 5.0 m)</text>
        <line x1="636" y1="145" x2="636" y2="80" stroke="#161b24" stroke-width="1.2"/>
        <text x="628" y="114" text-anchor="end" font-size="11.5" font-family="JetBrains Mono, monospace" fill="#161b24">s = D tan(2θ)</text>
      </svg>
    `,
  },

  'act1b2-gyro-triad': {
    caption:
      'Figure 1.2 — Gyroscopic precession triad: gravity exerts a horizontal torque τ = r_cm × mg strictly orthogonal to L_s = I_s ω_s n̂. Because dL/dt = τ ⊥ L, the tip of L sweeps horizontally in so(3) at Ω_p = mgl / (I_s ω_s).',
    svg: `
      <svg viewBox="0 0 740 280" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
        <defs>
          <marker id="g-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b4965"/>
          </marker>
          <marker id="g-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#b53a26"/>
          </marker>
          <marker id="g-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#166f63"/>
          </marker>
        </defs>
        <!-- Left panel: Physical rotor -->
        <text x="190" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#161b24">Physical Spinning Rotor (Fast-Spin ε ≪ 1)</text>
        <!-- Pivot & Vertical Axis -->
        <line x1="160" y1="245" x2="160" y2="52" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5,4"/>
        <polygon points="150,245 170,245 160,210" fill="#475569"/>
        <circle cx="160" cy="210" r="5" fill="#161b24"/>
        <text x="144" y="214" text-anchor="end" font-size="12" font-weight="600" fill="#161b24">O</text>

        <!-- Precession ellipse -->
        <ellipse cx="160" cy="112" rx="115" ry="26" fill="none" stroke="#166f63" stroke-width="1.6" stroke-dasharray="6,4"/>
        <path d="M 185 88 A 115 26 0 0 1 255 100" fill="none" stroke="#166f63" stroke-width="2.4" marker-end="url(#g-teal)"/>
        <text x="235" y="76" font-size="12" font-weight="700" fill="#166f63">Ω_p = mgl / (I_s ω_s)</text>

        <!-- Axle & Rotor Disc -->
        <line x1="160" y1="210" x2="274" y2="112" stroke="#161b24" stroke-width="3"/>
        <ellipse cx="242" cy="140" rx="18" ry="50" fill="#e8f1f6" stroke="#1b4965" stroke-width="2.4" transform="rotate(-41 242 140)"/>
        <!-- Gravity arrow -->
        <line x1="242" y1="140" x2="242" y2="215" stroke="#b53a26" stroke-width="2.2" marker-end="url(#g-red)"/>
        <text x="252" y="196" font-size="12" font-weight="600" fill="#b53a26">mg</text>
        <!-- L vector along axle -->
        <line x1="160" y1="210" x2="305" y2="85" stroke="#1b4965" stroke-width="2.6" marker-end="url(#g-blue)"/>
        <text x="310" y="84" font-size="13" font-weight="700" fill="#1b4965">L ≈ I_s ω_s n̂</text>

        <!-- Divider -->
        <line x1="385" y1="30" x2="385" y2="255" stroke="#e2ddd1" stroke-width="1.5"/>

        <!-- Right panel: Top-down L-sphere evolution -->
        <text x="560" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#161b24">Top-Down View of L(t) on Constant-Radius Sphere</text>
        <circle cx="560" cy="155" r="88" fill="#fcfbf8" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>
        <circle cx="560" cy="155" r="4" fill="#161b24"/>
        <!-- L(t) -->
        <line x1="560" y1="155" x2="646" y2="155" stroke="#1b4965" stroke-width="2.6" marker-end="url(#g-blue)"/>
        <text x="615" y="175" font-size="12" font-weight="700" fill="#1b4965">L(t)</text>
        <!-- dL = tau dt perpendicular! -->
        <line x1="646" y1="155" x2="646" y2="108" stroke="#b53a26" stroke-width="2.5" marker-end="url(#g-red)"/>
        <text x="655" y="128" font-size="12" font-weight="700" fill="#b53a26">dL = τ dt ⊥ L</text>
        <!-- L(t+dt) -->
        <line x1="560" y1="155" x2="642" y2="112" stroke="#166f63" stroke-width="2.2" marker-end="url(#g-teal)"/>
        <text x="582" y="114" font-size="12" font-weight="700" fill="#166f63">L(t + dt)</text>
        <text x="560" y="264" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="#166f63">d/dt ‖L‖² = 2 L·τ = 0  ⇒  Pure Rotation in SO(3)</text>
      </svg>
    `,
  },

  'act2-stern-gerlach-gradient': {
    caption:
      'Figure 2.1 — Uniform vs. Inhomogeneous B-field acting on a magnetic dipole μ: uniform B₀ creates pure Larmor torque τ = μ × B₀ (zero net force), whereas asymmetric Stern–Gerlach poles create ∂B_z/∂z ≠ 0 and vertical deflection force F_z = μ_z ∂B_z/∂z.',
    svg: `
      <svg viewBox="0 0 740 270" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
        <defs>
          <marker id="em-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b4965"/>
          </marker>
          <marker id="em-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#b53a26"/>
          </marker>
        </defs>
        <!-- Left: Uniform Field -->
        <text x="180" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#161b24">Uniform B₀  (∇B = 0  ⇒  F = 0, τ ≠ 0)</text>
        <rect x="65" y="42" width="230" height="28" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
        <text x="180" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#161b24">N (Flat Pole)</text>
        <rect x="65" y="200" width="230" height="28" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
        <text x="180" y="219" text-anchor="middle" font-size="12" font-weight="700" fill="#161b24">S (Flat Pole)</text>
        <!-- Parallel B lines -->
        <line x1="100" y1="74" x2="100" y2="194" stroke="#1b4965" stroke-width="1.3" marker-end="url(#em-b)"/>
        <line x1="140" y1="74" x2="140" y2="194" stroke="#1b4965" stroke-width="1.3" marker-end="url(#em-b)"/>
        <line x1="180" y1="74" x2="180" y2="194" stroke="#1b4965" stroke-width="1.3" marker-end="url(#em-b)"/>
        <line x1="220" y1="74" x2="220" y2="194" stroke="#1b4965" stroke-width="1.3" marker-end="url(#em-b)"/>
        <line x1="260" y1="74" x2="260" y2="194" stroke="#1b4965" stroke-width="1.3" marker-end="url(#em-b)"/>
        <!-- Dipole precessing in place -->
        <circle cx="180" cy="135" r="14" fill="#fff" stroke="#b53a26" stroke-width="2"/>
        <line x1="173" y1="145" x2="191" y2="120" stroke="#b53a26" stroke-width="2.5" marker-end="url(#em-r)"/>
        <text x="180" y="252" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="#1b4965">Pure Larmor Precession: ω_L = |γ| B₀</text>

        <!-- Divider -->
        <line x1="365" y1="22" x2="365" y2="250" stroke="#e2ddd1" stroke-width="1.5"/>

        <!-- Right: Inhomogeneous Stern-Gerlach Field -->
        <text x="555" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#161b24">Inhomogeneous B(z)  (∂B_z/∂z ≠ 0  ⇒  F_z ≠ 0)</text>
        <!-- Knife-edge top pole -->
        <polygon points="440,42 670,42 575,92 535,92" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
        <text x="555" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#161b24">N (Knife-Edge)</text>
        <!-- Grooved bottom pole -->
        <path d="M 440 198 L 515 198 Q 555 224 595 198 L 670 198 L 670 228 L 440 228 Z" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
        <text x="555" y="220" text-anchor="middle" font-size="11.5" font-weight="700" fill="#161b24">S (Grooved Pole)</text>
        <!-- Diverging B field lines -->
        <path d="M 555 94 L 555 204" fill="none" stroke="#1b4965" stroke-width="1.6" marker-end="url(#em-b)"/>
        <path d="M 544 94 Q 528 145 496 194" fill="none" stroke="#1b4965" stroke-width="1.3" marker-end="url(#em-b)"/>
        <path d="M 566 94 Q 582 145 614 194" fill="none" stroke="#1b4965" stroke-width="1.3" marker-end="url(#em-b)"/>
        <path d="M 538 94 Q 505 140 462 194" fill="none" stroke="#1b4965" stroke-width="1.1" marker-end="url(#em-b)"/>
        <path d="M 572 94 Q 605 140 648 194" fill="none" stroke="#1b4965" stroke-width="1.1" marker-end="url(#em-b)"/>
        <!-- Force arrow on dipole -->
        <circle cx="555" cy="146" r="13" fill="#fff" stroke="#b53a26" stroke-width="2"/>
        <line x1="555" y1="158" x2="555" y2="112" stroke="#b53a26" stroke-width="2.6" marker-end="url(#em-r)"/>
        <text x="585" y="132" font-size="12" font-weight="700" fill="#b53a26">F_z = μ_z ∂B_z/∂z</text>
        <text x="555" y="252" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="#b53a26">Spatial Deflection Maps μ_z → Screen Position</text>
      </svg>
    `,
  },

  'act3-sg-and-echo': {
    caption:
      'Figure 3.1 — Top: Sequential Stern–Gerlach cascade falsifying pre-existing classical spin components (a blocked |z−⟩ beam regains 50% |z−⟩ after passing SG_x). Bottom: Hahn Spin Echo pulse sequence (90° − τ − 180° − τ) refocusing static T₂* inhomogeneity into an echo at t = 2τ.',
    svg: `
      <svg viewBox="0 0 740 310" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
        <!-- TOP: Sequential Stern-Gerlach -->
        <text x="18" y="22" font-size="12.5" font-weight="700" fill="#161b24">A. Sequential Stern–Gerlach Operational Proof of Non-Commuting Observables [σ_z, σ_x] ≠ 0</text>
        <!-- Oven -->
        <rect x="20" y="56" width="54" height="36" rx="4" fill="#475569"/>
        <text x="47" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Oven</text>
        <line x1="74" y1="74" x2="124" y2="74" stroke="#161b24" stroke-width="2"/>
        <!-- SG_z 1 -->
        <rect x="124" y="46" width="70" height="56" rx="6" fill="#e8f1f6" stroke="#1b4965" stroke-width="1.8"/>
        <text x="159" y="79" text-anchor="middle" font-size="13" font-weight="700" fill="#1b4965">SG_z</text>
        <!-- Split beams -->
        <line x1="194" y1="62" x2="290" y2="62" stroke="#166f63" stroke-width="2.4"/>
        <text x="242" y="55" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" fill="#166f63">|z+⟩ (50%)</text>
        <line x1="194" y1="88" x2="236" y2="88" stroke="#94a3b8" stroke-width="2"/>
        <rect x="236" y="78" width="10" height="20" fill="#b53a26"/>
        <text x="242" y="112" text-anchor="middle" font-size="10" fill="#b53a26">Blocked |z−⟩</text>
        <!-- SG_x -->
        <rect x="290" y="34" width="70" height="56" rx="6" fill="#fbf2e3" stroke="#9f6315" stroke-width="1.8"/>
        <text x="325" y="67" text-anchor="middle" font-size="13" font-weight="700" fill="#9f6315">SG_x</text>
        <line x1="360" y1="50" x2="458" y2="50" stroke="#9f6315" stroke-width="2.4"/>
        <text x="410" y="43" text-anchor="middle" font-size="11" font-family="JetBrains Mono, monospace" fill="#9f6315">|x+⟩ (50%)</text>
        <line x1="360" y1="76" x2="402" y2="76" stroke="#94a3b8" stroke-width="2"/>
        <rect x="402" y="66" width="10" height="20" fill="#b53a26"/>
        <!-- SG_z 2 -->
        <rect x="458" y="22" width="70" height="56" rx="6" fill="#e8f1f6" stroke="#1b4965" stroke-width="1.8"/>
        <text x="493" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="#1b4965">SG_z</text>
        <line x1="528" y1="38" x2="620" y2="38" stroke="#166f63" stroke-width="2.4"/>
        <line x1="528" y1="64" x2="620" y2="64" stroke="#b53a26" stroke-width="2.4"/>
        <text x="630" y="42" font-size="11.5" font-family="JetBrains Mono, monospace" fill="#166f63">|z+⟩ 50%</text>
        <text x="630" y="68" font-size="11.5" font-family="JetBrains Mono, monospace" fill="#b53a26">|z−⟩ 50% (Revived!)</text>

        <line x1="18" y1="130" x2="722" y2="130" stroke="#e2ddd1" stroke-width="1.5"/>

        <!-- BOTTOM: Hahn Spin Echo Timing Diagram -->
        <text x="18" y="154" font-size="12.5" font-weight="700" fill="#161b24">B. Hahn Spin Echo Sequence (90°_x  −  τ  −  180°_y  −  τ)  ·  Refocusing T₂* into True T₂ Envelope</text>
        <!-- Time baseline -->
        <line x1="40" y1="258" x2="710" y2="258" stroke="#161b24" stroke-width="1.5"/>
        <!-- RF pulses -->
        <rect x="70" y="176" width="20" height="32" fill="#1b4965" rx="2"/>
        <text x="80" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#1b4965">90° RF</text>
        <rect x="330" y="170" width="34" height="38" fill="#9f6315" rx="2"/>
        <text x="347" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#9f6315">180° Refocus</text>

        <!-- True T2 decay envelope -->
        <path d="M 90 198 Q 340 218 660 236" fill="none" stroke="#166f63" stroke-width="1.8" stroke-dasharray="6,4"/>
        <text x="515" y="210" font-size="11" font-family="JetBrains Mono, monospace" fill="#166f63">Irreversible T₂ Envelope (e⁻ᵗ/ᵀ²)</text>

        <!-- FID decaying rapidly via T2* -->
        <path d="M 90 258 L 96 202 L 104 258 L 112 212 L 120 258 L 128 224 L 136 258 L 144 236 L 154 258 L 164 246 L 178 258 L 195 253 L 215 258" fill="none" stroke="#b53a26" stroke-width="2"/>
        <text x="152" y="280" text-anchor="middle" font-size="11" font-weight="600" fill="#b53a26">FID (T₂* dephasing)</text>

        <!-- Refocused Echo at 2*tau -->
        <path d="M 520 258 L 540 252 L 555 244 L 568 232 L 580 220 L 592 232 L 605 244 L 620 252 L 640 258" fill="none" stroke="#166f63" stroke-width="2.4"/>
        <circle cx="580" cy="220" r="4.5" fill="#166f63"/>
        <text x="580" y="280" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166f63">Spin Echo Peak at t = 2τ</text>

        <!-- Tau markers -->
        <text x="210" y="298" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#525b6c">←────── τ ──────→</text>
        <text x="464" y="298" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#525b6c">←────── τ ──────→</text>
      </svg>
    `,
  },

  'act4-tunneling-and-laser': {
    caption:
      'Figure 4.1 — Left: Quantum barrier tunneling (E < V₀) is exact evanescent wave matching (κ = √(2m(V₀−E))/ℏ), directly analogous to cutoff waveguides. Right: 4-level laser pumping scheme (e.g., Nd:YAG) achieving steady-state population inversion N₂ > N₁ inside a Fabry–Pérot cavity.',
    svg: `
      <svg viewBox="0 0 740 280" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
        <!-- Left: Barrier Tunneling -->
        <text x="180" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#161b24">A. Quantum Barrier Tunneling (E &lt; V₀)</text>
        <rect x="138" y="54" width="84" height="176" fill="#fbf2e3" stroke="#9f6315" stroke-width="1.8"/>
        <text x="180" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f6315">Barrier V₀</text>
        <line x1="22" y1="230" x2="345" y2="230" stroke="#161b24" stroke-width="1.5"/>
        <line x1="22" y1="146" x2="345" y2="146" stroke="#1b4965" stroke-width="1.1" stroke-dasharray="5,4"/>
        <text x="32" y="138" font-size="10.5" font-family="JetBrains Mono, monospace" fill="#1b4965">Energy E</text>

        <!-- Incident + reflected oscillation, exponential decay inside, transmitted wave -->
        <path d="M 24 146 Q 40 100 56 146 T 88 146 T 120 146 Q 130 116 138 112" fill="none" stroke="#1b4965" stroke-width="2.4"/>
        <path d="M 138 112 Q 170 135 222 141" fill="none" stroke="#b53a26" stroke-width="2.6"/>
        <path d="M 222 141 Q 238 134 254 146 T 286 146 T 318 146 T 342 146" fill="none" stroke="#166f63" stroke-width="2.4"/>
        <text x="180" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#b53a26">ψ ~ e⁻ᴷˣ</text>
        <text x="282" y="122" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#166f63">T ~ e⁻²ᴷᵈ</text>
        <text x="180" y="252" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#525b6c">Width d  ·  κ = √(2m(V₀ − E)) / ℏ</text>

        <!-- Divider -->
        <line x1="370" y1="20" x2="370" y2="262" stroke="#e2ddd1" stroke-width="1.5"/>

        <!-- Right: 4-Level Laser Inversion -->
        <text x="556" y="22" text-anchor="middle" font-size="12.5" font-weight="700" fill="#161b24">B. 4-Level Laser Population Inversion (N₂ &gt; N₁)</text>
        <!-- Energy Levels -->
        <line x1="415" y1="62" x2="640" y2="62" stroke="#161b24" stroke-width="2.2"/>
        <text x="650" y="66" font-size="11.5" font-weight="700" fill="#161b24">E₃ (Pump band)</text>

        <line x1="470" y1="104" x2="640" y2="104" stroke="#166f63" stroke-width="2.8"/>
        <text x="650" y="108" font-size="11.5" font-weight="700" fill="#166f63">E₂ (Metastable)</text>

        <line x1="470" y1="184" x2="640" y2="184" stroke="#9f6315" stroke-width="2.2"/>
        <text x="650" y="188" font-size="11.5" font-weight="700" fill="#9f6315">E₁ (Fast decay)</text>

        <line x1="415" y1="230" x2="640" y2="230" stroke="#161b24" stroke-width="2.4"/>
        <text x="650" y="234" font-size="11.5" font-weight="700" fill="#161b24">E₀ (Ground)</text>

        <!-- Transitions -->
        <line x1="440" y1="226" x2="440" y2="68" stroke="#1b4965" stroke-width="2.4"/>
        <polygon points="435,72 445,72 440,62" fill="#1b4965"/>
        <text x="424" y="150" text-anchor="end" font-size="11" font-weight="600" fill="#1b4965" transform="rotate(-90 424 150)">Optical Pump</text>

        <line x1="510" y1="64" x2="510" y2="98" stroke="#64748b" stroke-width="1.8" stroke-dasharray="3,2"/>
        <polygon points="506,96 514,96 510,104" fill="#64748b"/>
        <text x="518" y="86" font-size="10.5" fill="#64748b">Fast non-rad</text>

        <line x1="556" y1="108" x2="556" y2="178" stroke="#b53a26" stroke-width="3"/>
        <polygon points="550,174 562,174 556,184" fill="#b53a26"/>
        <text x="568" y="148" font-size="12" font-weight="700" fill="#b53a26">Laser (hν)</text>

        <line x1="510" y1="188" x2="510" y2="224" stroke="#64748b" stroke-width="1.8" stroke-dasharray="3,2"/>
        <polygon points="506,222 514,222 510,230" fill="#64748b"/>
        <text x="518" y="212" font-size="10.5" fill="#64748b">Empties N₁ ≈ 0</text>
        <text x="556" y="256" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#166f63">Threshold: R₁ R₂ exp(2 g_th L_g) = 1</text>
      </svg>
    `,
  },
};
