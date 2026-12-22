# Act 0 — Epistemic Grammar & Scaling

- **Status**: COMPLETE
- **Prerequisites**: Base mathematical fluency (linear algebra, calculus, ODEs, Taylor approximation, DSP/LTI systems); base metrology (`A0.1`).
- **Circularity Firewall (Strictly Forbidden as Premises)**: Dynamical definitions of force, inertial mass, energy, electromagnetic fields, atomic/molecular models, thermodynamic entropy, and quantum states. *(In Sections 4–5, physical parameters such as density $\rho$, surface tension $\gamma$, viscosity $\eta$, and gravitational acceleration $g$ are treated strictly as formal dimensional scaling inputs to Buckingham $\Pi$—their operational dynamical definitions are established in Act 1 without back-referencing Act 0.)*

---

## 1. The Four-Layer Epistemic Grammar

Physics texts routinely mix four logically incompatible kinds of statements under the single word "law". Before introducing a single dynamical equation, we separate every statement into one of four disjoint layers:

| Tag | Layer | Meaning | Falsifiable? |
| :--- | :--- | :--- | :---: |
| **L1** | **Operational Definition** | An explicit physical measurement/calibration protocol or a mathematical abbreviation over already-defined L1 observables. | No |
| **L2** | **Empirical Postulate / Conservation Law** | A universal, falsifiable claim about nature not deducible from L1 protocols. | **Yes** |
| **L3** | **Mathematical Theorem** | A purely deductive consequence of L1 + L2 + **explicitly listed auxiliary assumptions**. | No (conditional on premises) |
| **L4** | **Constitutive / Regime Approximation** | A material, geometric, or asymptotic input–output relation valid only within an **explicit dimensionless boundary**. | **Yes** (breaks outside boundary) |

### Operational Discipline
- **Zero Circularity**: A symbol may only enter a dynamical law after its operational measurement protocol (`L1`) is fixed without citing future Acts.
- **Implication Audit**: Every implication $A \Rightarrow B$ must enumerate its hidden auxiliary assumptions; every non-implication $A \not\Rightarrow B$ must carry a concrete physical counterexample.

---

## 2. Dimensional Homogeneity & Buckingham $\Pi$ (`A0.1`, `A0.2`)

### Base Metrology (`A0.1` — `L1`)
Fix reproducible operational standards for length $[L]$ (rigid scale / interferometric fringes) and duration $[T]$ (periodic oscillator count), and assign a formal scaling-exponent vector $\mathbf{d}(q) \in \mathbb{Q}^k$ to any secondary physical observable $q$ under base-unit rescaling $U_j \mapsto \alpha_j U_j$ (including formal mass dimension $[M]$, whose operational calibration is constructed in Act 1, Beat 1):
$$q \mapsto \left(\prod_{j=1}^k \alpha_j^{-d_j(q)}\right) q.$$

### Buckingham $\Pi$ Theorem (`A0.2` — `L3`)
- **Premise 1 (`L1` / Completeness & Positivity)**: $(q_1, \dots, q_n)$ is a physically complete list of positive ($q_m > 0$) dimensional variables governing a system, related by $f(q_1, \dots, q_n) = 0$.
- **Premise 2 (`L1` / Unit-Rescaling Invariance)**: $f$ is invariant under arbitrary positive rescalings of the $k$ independent base units (dimensional homogeneity).
- **Premise 3 (Linear Algebra)**: Let $D \in \mathbb{Q}^{k \times n}$ be the dimension-exponent matrix of $(q_1, \dots, q_n)$ with rank $r = \operatorname{rank}(D) \le k$.
- **Conclusion (`L3`)**: The relation $f(q_1, \dots, q_n) = 0$ is equivalent to a reduced relation
  $$\Phi(\Pi_1, \dots, \Pi_{n-r}) = 0$$
  where $\Pi_i = \prod_{m=1}^n q_m^{c_{im}}$ correspond to a basis $\{\mathbf{c}_1, \dots, \mathbf{c}_{n-r}\}$ of $\ker(D)$.

**Why this matters for L4 boundaries**: Every regime approximation (`L4`) must state its validity in terms of a **dimensionless group** $\Pi \ll 1$ (or $\Pi \gg 1$). Saying *"the object is small"* or *"the frequency is low"* is dimensionally meaningless until compared to an intrinsic scale ($\ell_c$, $\lambda$, $\eta/(\rho v)$).

---

## 3. Quasi-Static Boundary ($L/\lambda$) vs. Constitutive Nonlinearity (`A0.3`, `A0.4`)

Two distinct approximations are routinely conflated in engineering and physics:

1. **Quasi-Static (Lumped-Element) Boundary (`A0.3` — `L1` definition + `L4` regime)**:
   Let $L$ be the physical extent of an apparatus, $c_{\text{sig}}$ the propagation speed of the relevant disturbance (acoustic, elastic, or electromagnetic), and $f$ the drive frequency (wavelength $\lambda = c_{\text{sig}}/f$). Define (`L1`) the dimensionless geometric size:
   $$\Pi_{\text{qs}} := \frac{L}{\lambda} = \frac{\tau_{\text{prop}}}{\tau_{\text{drive}}}, \qquad \tau_{\text{prop}} = \frac{L}{c_{\text{sig}}},\quad \tau_{\text{drive}} = \frac{1}{f}.$$
   - **Regime Validity (`L4`)**: $\Pi_{\text{qs}} \ll 1$. Phase delay across the device is negligible; spatial PDEs collapse to lumped ODEs (e.g., uniform tension along a short spring, uniform voltage along a short wire).
   - **Breakdown**: When $L/\lambda \gtrsim 0.1$, finite propagation time produces standing waves, phase lag, and transmission-line/waveguide dynamics.

2. **Constitutive Small-Signal Linearity (`A0.4` — `L1` definition + `L4` regime)**:
   Let an element map an input variable $u$ to a response $y = g(u)$ around an operating point $u_0$, with $g \in C^2$. Expanding in Taylor series:
   $$y(u_0 + \delta u) - y(u_0) = g'(u_0)\,\delta u + \frac{1}{2}g''(u_0)\,(\delta u)^2 + \mathcal{O}(\delta u^3).$$
   Define (`L1`) the dimensionless nonlinearity parameter (ratio of quadratic to linear term):
   $$\Pi_{\text{nl}} := \left|\frac{g''(u_0)}{2\,g'(u_0)}\,\delta u\right| = \frac{|\delta u|}{u_{\text{char}}}.$$
   - **Regime Validity (`L4`)**: $\Pi_{\text{nl}} \ll 1$. Superposition and LTI frequency-domain transfer functions hold accurately (familiar from audio small-signal amplification).
   - **Breakdown**: When $\Pi_{\text{nl}} \gtrsim 10^{-2}$–$1$, harmonic distortion, saturation, or yielding appears—even at DC ($f = 0$).

### Implication Audit: $\Pi_{\text{qs}}$ vs. $\Pi_{\text{nl}}$

| Statement | Arrow | Counterexample |
| :--- | :---: | :--- |
| Quasi-static ($L/\lambda \ll 1$) $\longrightarrow$ Constitutive linearity ($\Pi_{\text{nl}} \ll 1$) | **$\not\Rightarrow$** | A $1\text{ cm}$ semiconductor diode or guitar clipping stage driven at $1\text{ kHz}$ has $L/\lambda \sim 10^{-8} \ll 1$ (deeply lumped), yet its $I$–$V$ curve clips strongly for $V \gtrsim V_{\text{th}}$. |
| Constitutive linearity ($\Pi_{\text{nl}} \ll 1$) $\longrightarrow$ Quasi-static ($L/\lambda \ll 1$) | **$\not\Rightarrow$** | A $10\text{ m}$ coaxial cable (velocity factor $v_p \approx 0.66c \implies \lambda \approx 2.0\text{ m}$ at $100\text{ MHz}$) carrying a $10\text{ mV}$, $100\text{ MHz}$ sine wave is strictly linear (superposition holds), yet $L/\lambda \approx 5 \not\ll 1$; phase shifts by $10\pi$ radians from input to output. |

**Takeaway**: $L/\lambda \ll 1$ controls **spatial uniformity (ODE vs. PDE)**; $\Pi_{\text{nl}} \ll 1$ controls **amplitude superposition (linear vs. nonlinear operator)**. They are orthogonal axes of approximation.

---

## 4. Dimensional Scaling Exercise I: Capillary Length $\ell_c$ vs. Scale-Free Buoyancy (`A0.5`, `A0.6`)

*(Dimensional scaling exercise using Buckingham $\Pi$ on formal dimensions $[L], [T], [M]$; dynamical force-level derivations follow in Act 1.)*

Consider an object of characteristic length $L$ and density $\rho_{\text{obj}}$ ($[\rho] = ML^{-3}$) at the free interface of a liquid with density $\rho$ and surface tension $\gamma$ ($[\gamma] = MT^{-2}$) under gravitational acceleration $g$ ($[g] = LT^{-2}$).

1. **Scale-Free Volumetric Ratio (`A0.6` — `L3` Dimensional Scaling)**:
   Any two volumetric effects scaling as $\rho g L^3$ (displaced fluid) and $\rho_{\text{obj}} g L^3$ (object) have dimensionless ratio
   $$\Pi_b := \frac{\rho}{\rho_{\text{obj}}}.$$
   The length scale $L$ **cancels identically**. Pure volumetric buoyancy has **no intrinsic length scale**: a $1\text{ mm}$ oak cube and a $10\text{ m}$ oak beam submerge to the identical fractional depth whenever perimeter effects are negligible ($\mathrm{Bo} \gg 1$).

2. **Capillary Length & Bond Number (`A0.5` — `L1` definitions + `L4` regimes)**:
   Out of $\{\gamma, \rho, g\}$, Buckingham $\Pi$ produces a **unique** intrinsic length scale (`L1`):
   $$\ell_c := \sqrt{\frac{\gamma}{\rho g}}, \qquad \mathrm{Bo} := \frac{\rho g L^2}{\gamma} = \left(\frac{L}{\ell_c}\right)^2.$$
   For clean water–air at $20\,^\circ\text{C}$ ($\gamma \approx 0.0728\text{ N/m}$, $\rho \approx 998\text{ kg/m}^3$, $g \approx 9.81\text{ m/s}^2$):
   $$\ell_c = \sqrt{\frac{0.0728}{998 \times 9.81}} \approx 2.72\times 10^{-3}\text{ m} \approx 2.7\text{ mm}.$$
   - **Regime $\mathrm{Bo} \ll 1$ ($L \ll \ell_c$, `L4`)**: Perimeter capillarity ($\propto \gamma L$) dominates volumetric weight ($\propto \rho g L^3$). Small droplets remain nearly spherical; steel needles ($\rho_{\text{steel}}/\rho_{\text{water}} \approx 7.8 \gg 1$) can rest on clean water without sinking.
   - **Regime $\mathrm{Bo} \gg 1$ ($L \gg \ell_c$, `L4`)**: Volumetric weight dominates capillarity; ships obey scale-free Archimedes buoyancy.

### Implication Audit: Density vs. Floating
- $\rho_{\text{obj}} > \rho_{\text{fluid}} \not\Rightarrow$ object sinks at a free liquid interface.
  - *Counterexample*: A dry steel needle ($R \approx 0.3\text{ mm} \ll \ell_c$) rests on clean water because $\mathrm{Bo} \ll 1$. Adding surfactant lowers $\gamma$, shrinking $\ell_c$, increasing $\mathrm{Bo}$, and causing immediate sinking.

---

## 5. Dimensional Scaling Exercise II: Reynolds Number $\mathrm{Re}$ (`A0.7`)

Given a body of length $L$ moving at speed $v$ through a homogeneous incompressible fluid of density $\rho$ ($ML^{-3}$) and dynamic viscosity $\eta$ ($ML^{-1}T^{-1}$), Buckingham $\Pi$ yields a single dimensionless group (`L1` definition):
$$\mathrm{Re} := \frac{\rho v L}{\eta}.$$

In Act 1, we show dynamically that $\mathrm{Re}$ equals the ratio of inertial momentum-advection scale ($\rho v^2 L^2$) to viscous shear scale ($\eta v L$), separating two distinct constitutive drag regimes (`L4`):

| Regime (`L4`) | Dimensionless Condition | Dominant Physics | Drag Scaling (`L4`) | Physical Examples |
| :--- | :--- | :--- | :--- | :--- |
| **Creeping / Stokes** | $\mathrm{Re} \ll 1$ | Viscous shear; time-reversible linear PDE | $F_d \propto \eta R v$ (linear in $v$) | Bacteria ($\mathrm{Re} \sim 10^{-5}$), settling oil droplets, microfluidics |
| **Transitional** | $1 \lesssim \mathrm{Re} \lesssim 10^3$ | Mixed boundary-layer & wake vorticity | Non-power-law empirical curve $C_d(\mathrm{Re})$ | Raindrops, small insects |
| **Inertial / High-Re** | $10^3 \lesssim \mathrm{Re} \lesssim 2\times 10^5$ | Momentum wake shedding; boundary-layer separation | $F_d \propto \rho A v^2$ (quadratic in $v$) | Baseballs, cars, falling stones |

---

## 6. Reclassifying Familiar Lab Anchors

To ground the 4-layer grammar in prior hands-on experience:

1. **Newton's Law of Cooling**: $\dfrac{dT}{dt} = -k(T - T_{\text{env}})$
   - **Classification**: **L4** (constitutive / regime approximation), *not* a fundamental L2 postulate.
   - **Hidden dimensionless boundaries**:
     - Internal conduction fast vs. surface transfer: **Biot number** $\mathrm{Bi} = h L / \kappa_{\text{cond}} \ll 1$ (otherwise internal spatial temperature gradients invalidate a single scalar $T(t)$—a lumped/quasi-static failure).
     - Linearized radiative/convective transfer: $\Delta T / T_{\text{env}} \ll 1$ (at large $\Delta T$, Stefan–Boltzmann $T^4 - T_{\text{env}}^4$ radiation and buoyant convection $\Delta T^{5/4}$ break linearity).
   - **L3 Theorem**: *Given* the L4 ODE $\dot{T} = -k(T - T_{\text{env}})$ with constant $k, T_{\text{env}}$ and initial condition $T(0) = T_{\text{env}} + \Delta T_0$, integrating the ODE yields $T(t) = T_{\text{env}} + \Delta T_0 e^{-kt}$ for all $t \ge 0$.

2. **Audio Small-Signal Linearity**:
   - **Classification**: **L4** ($\Pi_{\text{nl}} = |\delta V|/V_{\text{headroom}} \ll 1$ AND quasi-static $\Pi_{\text{qs}} = L_{\text{PCB}}/\lambda \ll 1$ at audio EM wavelengths $\lambda \sim 10^4\text{ m}$).
   - **L3 Theorem**: Given L4 linearity + time-invariance, any input decomposes in the Fourier eigenbasis $e^{i\omega t}$ with output $Y(\omega) = H(\omega)X(\omega)$ and zero intermodulation distortion.

---

## 7. Master Implication Audit Summary (Act 0)

| Claim | Status | Exact Condition / Counterexample |
| :--- | :---: | :--- |
| Complete positive physical relation is unit-invariant $\longrightarrow$ Reduces to $n - \operatorname{rank}(D)$ dimensionless $\Pi$ groups | **$\Rightarrow$ (`L3`)** | Buckingham $\Pi$ theorem; assumes dimensional homogeneity, positivity, and physical completeness. |
| $L/\lambda \ll 1 \longrightarrow$ Linear input–output operator | **$\not\Rightarrow$** | Counterexample: $1\text{ cm}$ audio diode at $1\text{ kHz}$ ($L/\lambda \sim 10^{-8}$, strongly nonlinear). |
| Linear input–output operator $\longrightarrow L/\lambda \ll 1$ | **$\not\Rightarrow$** | Counterexample: $10\text{ m}$ linear coax ($v_p\approx 0.66c$) at $100\text{ MHz}$ ($L/\lambda \approx 5$). |
| $\rho_{\text{obj}} > \rho_{\text{fluid}} \longrightarrow$ Sinks at free liquid surface | **$\not\Rightarrow$** | Counterexample: Steel needle on water with $L \ll \ell_c \approx 2.7\text{ mm}$ ($\mathrm{Bo} \ll 1$). |
| $\mathrm{Re} \ll 1 \longrightarrow$ Inertial advection negligible vs. viscous shear | **$\Rightarrow$ (`L4`)** | Valid for incompressible Newtonian fluid away from unsteady high-frequency oscillation (Strouhal $\mathrm{St}\cdot\mathrm{Re} \ll 1$). |
| For all $t \ge 0$ and initial $\Delta T_0$, $T(t) = T_{\text{env}} + \Delta T_0 e^{-kt}$ $\Longleftrightarrow$ $\dot{T} = -k(T-T_{\text{env}})$ with constant $k, T_{\text{env}}$ and $T(0) = T_{\text{env}} + \Delta T_0$ | **$\Leftrightarrow$ (`L3`)** | Fails physically outside $\mathrm{Bi} \ll 1$ or $\Delta T/T_{\text{env}} \ll 1$. |

---

## 8. Socratic Probes (Act 0)

1. **Dimensional Completeness Trap**: Suppose someone tries to predict the oscillation period $T$ of a simple pendulum using only $(L, m, g)$ and finds $T = C\sqrt{L/g}$ via Buckingham $\Pi$. What dimensionless parameter was silently omitted, and at what physical threshold does the omitted parameter break the single-group scaling?
2. **Orthogonality of $\Pi_{\text{qs}}$ and $\Pi_{\text{nl}}$**: In a physical guitar speaker cabinet driven at $500\text{ Hz}$ (acoustic speed $c_s \approx 343\text{ m/s}$, cone diameter $L \approx 0.30\text{ m}$) at low volume, compute which boundary ($\Pi_{\text{qs}}$ or $\Pi_{\text{nl}}$) breaks first and predict qualitatively what breaks (harmonic distortion vs. spatial beaming/phase cancellation).
3. **Breaking Scale-Free Buoyancy**: Design a single tabletop experiment using two geometrically similar spheres of the same material ($\rho_{\text{obj}} > \rho_{\text{water}}$) at two different radii $R_1, R_2$ that operationally determines $\ell_c$ without measuring $\gamma$ directly.
