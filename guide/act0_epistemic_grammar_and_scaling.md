# Act 0 — Epistemic Grammar & Scaling

Before we write a single equation of mechanics or electromagnetism, we need a clean language for telling **definitions**, **experimental discoveries**, **mathematical consequences**, and **regime approximations** apart. Most confusion in physics comes from textbooks lumping all four under the single word *"law"*.

---

## 1. The Four-Layer Epistemic Grammar

Every formula in this guide belongs to exactly one of four layers:

- **`L1` — Operational Definition:** A recipe for measuring a physical quantity in a lab, or a mathematical shorthand built from quantities we have already measured. Definitions cannot be *false*—only well-posed or useless.
- **`L2` — Empirical Postulate / Conservation Law:** A falsifiable claim about how nature behaves that cannot be proved by math alone. Every `L2` statement comes with an experiment that could contradict it.
- **`L3` — Mathematical Theorem:** A pure deduction from `L1` + `L2` plus an **explicit list of auxiliary assumptions**. If a theorem fails in the lab, one of its premises or auxiliary assumptions failed.
- **`L4` — Constitutive / Regime Approximation:** A material or asymptotic model (like Hooke's law, Ohm's law, or linear drag) that works only inside an **explicit dimensionless validity boundary** (such as $L/\lambda \ll 1$ or $\mathrm{Re} \ll 1$).

Alongside these four layers, we audit logical arrows explicitly:
- $A \Rightarrow B$: holds whenever the stated auxiliary assumptions hold.
- $A \Leftrightarrow B$: logical equivalence in both directions.
- $A \not\Rightarrow B$: **fails**, always backed by a concrete physical counterexample.

---

## 2. Dimensional Homogeneity & Buckingham $\Pi$

Suppose you measure lengths with a ruler (`[L]`) and durations with a clock (`[T]`). Any physical equation relating positive observables $q_1, \dots, q_n$ must remain true if you switch from meters to millimeters or seconds to minutes. That single invariance requirement is enough to compress any physics problem before solving a single ODE.

> **Theorem (`A0.2` — `L3`, Buckingham $\Pi$):**  
> Let $f(q_1, \dots, q_n) = 0$ be a physically complete, unit-rescaling-invariant relation among $n$ positive variables with dimension-exponent matrix $D \in \mathbb{Q}^{k\times n}$ of rank $r = \operatorname{rank}(D)$. Then $f = 0$ is equivalent to a reduced relation
> $$\Phi(\Pi_1, \dots, \Pi_{n-r}) = 0$$
> where each dimensionless group $\Pi_i = \prod_{m=1}^n q_m^{c_{im}}$ corresponds to a basis vector $\mathbf{c}_i \in \ker(D)$.

**Why this matters:** Words like *"small"*, *"slow"*, or *"low frequency"* have no physical meaning on their own. Every `L4` approximation in this guide is anchored to a **dimensionless number** $\Pi \ll 1$ (or $\Pi \gg 1$).

---

## 3. Two Orthogonal Boundaries: Quasi-Static ($L/\lambda$) vs. Linearity

Engineers and physicists routinely blur two completely independent approximations: treating an object as spatially lumped (an ODE instead of a PDE), and treating its response as linear (superposition). Let us separate them cleanly.

### Boundary 1: The Quasi-Static (Lumped) Regime (`A0.3`)
Consider an apparatus of size $L$ driven at frequency $f$, where signals (sound, elastic waves, or light) travel through it at speed $c_{\text{sig}}$ with wavelength $\lambda = c_{\text{sig}} / f$. Define (`L1`) the dimensionless propagation ratio:
$$\Pi_{\text{qs}} := \frac{L}{\lambda} = \frac{\tau_{\text{prop}}}{\tau_{\text{drive}}}.$$

When **$\Pi_{\text{qs}} \ll 1$ (`L4`)**, a signal crosses the device far faster than the drive changes. Spatial phase lag disappears, so a PDE collapses into a lumped ODE (uniform tension along a spring, uniform voltage across a short trace). Once $L/\lambda \gtrsim 0.1$, waves, reflections, and phase shifts take over.

### Boundary 2: Constitutive Small-Signal Linearity (`A0.4`)
Now fix a single element with smooth response $y = g(u)$ around an operating point $u_0$. Taylor-expanding $g(u_0 + \delta u)$ gives:
$$y(u_0 + \delta u) - y(u_0) = g'(u_0)\,\delta u + \frac{1}{2}g''(u_0)\,(\delta u)^2 + \mathcal{O}(\delta u^3).$$

Define (`L1`) the ratio of the quadratic error to the linear term:
$$\Pi_{\text{nl}} := \left|\frac{g''(u_0)}{2\,g'(u_0)}\,\delta u\right| = \frac{|\delta u|}{u_{\text{char}}}.$$

When **$\Pi_{\text{nl}} \ll 1$ (`L4`)**, superposition holds and LTI frequency-domain transfer functions work—exactly the regime of small-signal audio electronics.

### Proof That the Two Boundaries Are Independent
- **$L/\lambda \ll 1 \not\Rightarrow$ Linearity.**  
  *Counterexample:* A $1\text{ cm}$ semiconductor diode driven at $1\text{ kHz}$ has $L/\lambda \sim 10^{-8} \ll 1$ (completely lumped), yet its exponential $I$–$V$ curve clips strongly as soon as $V \gtrsim V_{\text{th}}$.
- **Linearity $\not\Rightarrow L/\lambda \ll 1$.**  
  *Counterexample:* A $10\text{ m}$ coaxial cable ($v_p \approx 0.66c \implies \lambda \approx 2.0\text{ m}$ at $100\text{ MHz}$) carrying a tiny $10\text{ mV}$ sine wave obeys linear superposition to high precision, yet $L/\lambda \approx 5$, shifting the phase by $10\pi$ radians from end to end.

<!-- DIAGRAM: act0-phase-map -->

---

## 4. Scaling With Size: Capillary Length $\ell_c$ vs. Scale-Free Buoyancy

*(Here $\rho$, $\gamma$, $\eta$, and $g$ enter purely as formal dimensional scaling inputs to Buckingham $\Pi$; their full operational dynamical definitions arrive in Act 1.)*

Why can a dense steel needle ($\rho_{\text{steel}} \approx 7.8\text{ g/cm}^3$) rest on top of water while a steel ship hull of solid metal sinks? Look at how two competing effects scale with object size $L$:

1. **Volumetric Buoyancy Is Scale-Free (`A0.6` — `L3`):**  
   Both the weight of the object ($\propto \rho_{\text{obj}} g L^3$) and the weight of the displaced liquid ($\propto \rho g L^3$) scale as $L^3$. In their ratio, length **$L$ cancels identically**:
   $$\Pi_b := \frac{\rho}{\rho_{\text{obj}}}.$$
   Under pure buoyancy alone, a $1\text{ mm}$ oak cube and a $10\text{ m}$ oak beam float at the exact same submerged fraction.

2. **Surface Tension Introduces an Intrinsic Length Scale (`A0.5` — `L1` + `L4`):**  
   Liquid surface tension $\gamma$ ($[\gamma] = M T^{-2}$) pulls along the 1D contact perimeter ($\propto \gamma L$), whereas gravity pulls on the 3D volume ($\propto \rho g L^3$). Combining $\{\gamma, \rho, g\}$ produces a **unique length scale**, the **capillary length** (`L1`):
   $$\ell_c := \sqrt{\frac{\gamma}{\rho g}}, \qquad \mathrm{Bo} := \frac{\rho g L^2}{\gamma} = \left(\frac{L}{\ell_c}\right)^2.$$
   For clean water in air at $20\,^\circ\text{C}$ ($\gamma \approx 0.0728\text{ N/m}$, $\rho \approx 998\text{ kg/m}^3$, $g \approx 9.81\text{ m/s}^2$),
   $$\ell_c \approx 2.72\text{ mm}.$$

- When **$\mathrm{Bo} \ll 1$ ($L \ll 2.7\text{ mm}$)**, surface tension beats gravity: raindrops stay round and a dry steel needle ($R \approx 0.3\text{ mm}$) rests on the surface despite $\rho_{\text{steel}} > \rho_{\text{water}}$. Add a drop of soap (lowering $\gamma$ and shrinking $\ell_c$), and $\mathrm{Bo}$ jumps—the needle sinks immediately.
- When **$\mathrm{Bo} \gg 1$ ($L \gg 2.7\text{ mm}$)**, gravity wins and scale-free Archimedes buoyancy governs.

---

## 5. Fluid Flow Scaling: The Reynolds Number (`A0.7`)

When an object of size $L$ moves at speed $v$ through a fluid of density $\rho$ and dynamic viscosity $\eta$, Buckingham $\Pi$ forms one governing dimensionless number (`L1`):
$$\mathrm{Re} := \frac{\rho v L}{\eta}.$$

In Act 1 we prove dynamically that $\mathrm{Re}$ compares the **inertial force** of pushing fluid mass out of the way ($\sim \rho v^2 L^2$) against the **viscous shear force** of dragging fluid layers past one another ($\sim \eta v L$). It splits fluid drag into two sharply different `L4` regimes:

- **Creeping / Stokes Regime ($\mathrm{Re} \ll 1$):** Viscosity dominates inertia. Drag scales **linearly** with speed ($F_d \propto \eta R v$). Examples: swimming bacteria ($\mathrm{Re} \sim 10^{-5}$), settling dust, microfluidic channels.
- **Inertial / Wake Regime ($10^3 \lesssim \mathrm{Re} \lesssim 2\times 10^5$):** Fluid inertia dominates and wakes peel off behind the object. Drag scales **quadratically** with speed ($F_d \propto \rho A v^2$). Examples: baseballs, cars, falling stones.

<!-- LAB: act0-scaling -->

---

## 6. Reclassifying Two Familiar Lab Anchors

Before entering Act 1, let us classify two models you already know from practical lab work:

1. **Newton's Law of Cooling**, $\dot{T} = -k(T - T_{\text{env}})$:  
   This is **not** a fundamental `L2` law—it is an **`L4` regime approximation** hiding *two* dimensionless boundaries:
   - **Biot number $\mathrm{Bi} = h L / \kappa_{\text{cond}} \ll 1$**: internal heat conduction must be much faster than surface heat loss, or else the object has no single scalar temperature $T(t)$ (a quasi-static failure).
   - **Small temperature contrast $\Delta T / T_{\text{env}} \ll 1$**: at large $\Delta T$, thermal radiation ($T^4 - T_{\text{env}}^4$) and natural convection ($\Delta T^{5/4}$) break linearity.
   
   Given that `L4` ODE plus initial condition $T(0) = T_{\text{env}} + \Delta T_0$, integrating to $T(t) = T_{\text{env}} + \Delta T_0 e^{-kt}$ is a pure **`L3` theorem**.

2. **Audio Small-Signal Linearity**:  
   An **`L4` regime** requiring both $\Pi_{\text{nl}} \ll 1$ (headroom) and $\Pi_{\text{qs}} \ll 1$ (audio PCB traces are tiny compared to $\sim 10^4\text{ m}$ EM wavelengths). Given those two `L4` conditions, the Fourier transfer function $Y(\omega) = H(\omega)X(\omega)$ is an **`L3` theorem**.

---

## 7. Quick Implication Audit (Act 0)

| Claim | Verdict | Exact Condition or Counterexample |
| :--- | :---: | :--- |
| Unit-invariant complete positive law $\to$ $n - \operatorname{rank}(D)$ $\Pi$-groups | **$\Rightarrow$ (`L3`)** | Buckingham $\Pi$ theorem (requires completeness & positivity). |
| $L/\lambda \ll 1 \to$ Linear input–output behavior | **$\not\Rightarrow$** | $1\text{ cm}$ diode at $1\text{ kHz}$ ($L/\lambda \sim 10^{-8}$, strongly nonlinear). |
| Linear input–output behavior $\to L/\lambda \ll 1$ | **$\not\Rightarrow$** | $10\text{ m}$ coax ($v_p \approx 0.66c$) at $100\text{ MHz}$ ($L/\lambda \approx 5$). |
| $\rho_{\text{obj}} > \rho_{\text{fluid}} \to$ Object sinks at surface | **$\not\Rightarrow$** | Steel needle on clean water with $L \ll \ell_c \approx 2.7\text{ mm}$ ($\mathrm{Bo} \ll 1$). |
