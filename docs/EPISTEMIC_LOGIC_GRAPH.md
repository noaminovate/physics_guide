# Epistemic Logic Graph (`EPISTEMIC_LOGIC_GRAPH.md`)

This document tracks the **strict Directed Acyclic Graph (DAG)** of all operational definitions (`L1`), empirical postulates (`L2`), mathematical theorems (`L3`), and constitutive/regime approximations (`L4`) across the curriculum, together with the verified implication registry (`=>`, `<=>`, `=/=>`) and per-Act circularity firewall.

---

## 1. Completed Dependency DAG (Acts 0 & 1 Beat 1) + Act 1 Beat 2 Frontier

```mermaid
flowchart TD
    %% Act 0 Nodes (Dimensional Scaling & Epistemic Grammar)
    A0_L1_UNITS["A0.1 [L1]: Base Metrology (Length L, Time T, Formal Dimension Vector)"]
    A0_L3_PI["A0.2 [L3]: Buckingham Pi Theorem (n - rank(D) Invariants)"]
    A0_L4_QS["A0.3 [L1/L4]: Quasi-Static Parameter L/lambda & Lumped Regime"]
    A0_L4_LIN["A0.4 [L1/L4]: Small-Signal Nonlinearity Parameter & Linear Regime"]
    A0_L4_CAP["A0.5 [L1/L4]: Capillary Length l_c = sqrt(gamma/rho g) & Bo Regime"]
    A0_L3_BUOY["A0.6 [L3]: Scale-Free Volume-Weight Scaling Ratio (rho_f/rho_o)"]
    A0_L4_RE["A0.7 [L1/L4]: Reynolds Number Re = rho v L / eta & Flow Regimes"]

    %% Act 1 Beat 1 Nodes
    A1_L1_INERT["A1.1 [L1]: Operational Inertial Frame (Free Particle Test)"]
    A1_L2_N1["A1.2 [L2]: Existence of Local Inertial Frames (Newton 1st)"]
    A1_L1_MASS["A1.3 [L1]: Mach Mass Ratio Protocol (m2/m1 := +||a1||/||a2||)"]
    A1_L2_MACH["A1.4 [L2]: Mass Invariance, Transitivity & Additivity"]
    A1_L1_FORCE["A1.5 [L1]: Operational Net Force (F_net := m a)"]
    A1_L2_SUP["A1.6 [L2/L3]: Force Predictability, Superposition & Weak/Strong N3L"]
    A1_L2_GRAV["A1.7 [L2]: Universal Gravitation (F = G m1 m2 / r^2) & m_i = m_g"]
    A1_L4_HOOKE["A1.8 [L4]: Hooke's Law (Static k vs Dynamic sqrt(k/m))"]
    A1_L4_CONST["A1.9 [L4/L3]: Ideal Frictionless Constraints (g(r,t)=0 => F_c = lambda grad g)"]
    A1_L4_FRIC["A1.10 [L4]: Amontons Dry Friction (f_s <= mu_s N, f_k = mu_k N)"]
    A1_L4_DRAG["A1.11 [L4]: Stokes Linear (Re<<1) vs Quadratic Drag (Re>>1)"]
    A1_L3_CAV["A1.12 [L3]: Cavendish Self-Calibration (T_A cancels kappa & primary m)"]

    %% Act 1 Beat 2 Frontier (Upcoming)
    A1B2_WORK["A1.13 [L3]: Work-Energy & Conservative Fields (NEXT)"]
    A1B2_ANG["A1.14 [L3/L4]: Angular Momentum L, tau = dL/dt & Precession (NEXT)"]
    A1B2_LAG["A1.15 [L3]: Euler-Lagrange & Noether's Theorem (NEXT)"]

    %% Edges (Strictly Acyclic, Backward-Only)
    A0_L1_UNITS --> A0_L3_PI
    A0_L3_PI --> A0_L4_QS
    A0_L3_PI --> A0_L4_CAP
    A0_L3_PI --> A0_L3_BUOY
    A0_L3_PI --> A0_L4_RE

    A0_L1_UNITS --> A1_L1_INERT
    A1_L1_INERT --> A1_L2_N1
    A1_L2_N1 --> A1_L1_MASS
    A1_L1_MASS --> A1_L2_MACH
    A1_L2_MACH --> A1_L1_FORCE
    A1_L1_FORCE --> A1_L2_SUP

    A1_L2_SUP --> A1_L2_GRAV
    A1_L2_SUP --> A1_L4_HOOKE
    A1_L2_SUP --> A1_L4_CONST
    A1_L2_SUP --> A1_L4_FRIC
    A1_L2_SUP --> A1_L4_DRAG

    A0_L4_LIN --> A1_L4_HOOKE
    A0_L4_RE --> A1_L4_DRAG
    A1_L2_GRAV --> A1_L3_CAV
    A1_L4_HOOKE --> A1_L3_CAV
    A1_L4_CONST --> A1_L3_CAV

    A1_L2_SUP --> A1B2_WORK
    A1_L2_SUP --> A1B2_ANG
    A1_L4_CONST --> A1B2_LAG
    A1B2_WORK --> A1B2_LAG
    A1B2_ANG --> A1B2_LAG
```

---

## 2. Node Registry (L1 / L2 / L3 / L4)

| Node ID | Layer | Statement / Object | Dependencies | Explicit Boundary / Auxiliary Assumptions |
| :--- | :---: | :--- | :--- | :--- |
| `A0.1` | **L1** | Base metrology: length $[L]$, time $[T]$, and formal dimensional exponent vectors $\mathbf{d}(q) \in \mathbb{Q}^k$ for any secondary scaling variable. | — | Reproducible local length/time standards; dynamical definitions of $[M]$ are deferred to `A1.3`. |
| `A0.2` | **L3** | Buckingham $\Pi$ theorem: a physically complete, unit-invariant relation among $n$ positive variables collapses to $n - \operatorname{rank}(D)$ dimensionless $\Pi_i$. | `A0.1` | Positivity ($q_m > 0$), physical completeness of $(q_1,\dots,q_n)$, and invariance under base-unit rescaling. |
| `A0.3` | **L1 / L4** | `L1`: $\Pi_{\text{qs}} := L/\lambda$. `L4`: Quasi-static (lumped-element) approximation (spatial phase delay negligible). | `A0.2` | $L/\lambda \ll 1$ (equivalently $\tau_{\text{prop}}/\tau_{\text{drive}} \ll 1$). |
| `A0.4` | **L1 / L4** | `L1`: $\Pi_{\text{nl}} := \left|\frac{g''(u_0)}{2g'(u_0)}\delta u\right|$. `L4`: Constitutive small-signal linearity $y \approx y_0 + K\delta u$. | `A0.1` | Smooth constitutive curve $g \in C^2$ and $\Pi_{\text{nl}} \ll 1$. |
| `A0.5` | **L1 / L4** | `L1`: $\ell_c := \sqrt{\gamma/(\rho g)}$, $\mathrm{Bo} := (L/\ell_c)^2$. `L4`: Capillary vs. gravitational interface scaling regimes (dimensional scaling exercise in Act 0; force-level derivation anchored in Act 1). | `A0.2` | Clean interface with uniform surface tension $\gamma$; gravity dominates for $\mathrm{Bo} \gg 1$, capillarity for $\mathrm{Bo} \ll 1$. |
| `A0.6` | **L3** | Scale-free volume-to-volume scaling: any two homogeneous volumetric effects ($\propto \rho_{\text{fluid}} L^3$ vs. $\propto \rho_{\text{obj}} L^3$) yield a length-independent ratio $\rho_{\text{fluid}}/\rho_{\text{obj}}$. | `A0.2` | Uniform densities, negligible surface-perimeter effects ($\mathrm{Bo} \gg 1$). *(Hydrostatic pressure derivation $P = \rho g h$ enters dynamically in Act 1.)* |
| `A0.7` | **L1 / L4** | `L1`: $\mathrm{Re} := \rho v L / \eta$. `L4`: Inertial-advection vs. viscous-shear scaling regimes. | `A0.2` | Incompressible Newtonian fluid (constant $\rho, \eta$, low Mach number $\mathrm{Ma} \ll 1$). |
| `A1.1` | **L1** | Operational inertial frame: coordinate frame in which mechanically isolated free test particles move with $\mathbf{a} = \mathbf{0}$ for all $(\mathbf{r}, \mathbf{v})$. | `A0.1` | Operational isolation protocol (increasing separation from matter $\to \mathbf{a}$ converges to a composition-independent frame-acceleration field). |
| `A1.2` | **L2** | Existence of local inertial frames (Newton's 1st Law): non-empty equivalence class related by constant-velocity boosts, static rotations ($\dot{R} = 0$), and space/time translations. | `A1.1` | Local domain where tidal gravity gradients are negligible; non-relativistic ($v/c \ll 1$). |
| `A1.3` | **L1** | Mach operational mass ratio: $m_2/m_1 := +\|\mathbf{a}_1\|/\|\mathbf{a}_2\| = -(\mathbf{a}_1\cdot\hat{\mathbf{u}})/(\mathbf{a}_2\cdot\hat{\mathbf{u}})$ for isolated mutual pair with antiparallel $\mathbf{a}_1, \mathbf{a}_2$. | `A1.2` | Measured in an inertial frame during a strictly two-body interaction; vector relation $\mathbf{a}_2 = -(m_1/m_2)\mathbf{a}_1$. |
| `A1.4` | **L2** | Mass invariance (across interaction mechanisms & speeds), transitivity ($m_{13}=m_{12}m_{23}$), and additivity ($m_{1+2}=m_1+m_2$). | `A1.3` | Fails at relativistic speeds ($v/c \not\ll 1$) and under relativistic binding energy defects. |
| `A1.5` | **L1** | Operational net force $\mathbf{F}_{\text{net}} := m\mathbf{a}$ in an inertial frame. | `A1.4` | Constant mass body ($\dot{m}=0$). |
| `A1.6` | **L2 / L3** | `L2`: State-dependent force predictability, vector superposition, multi-body pairwise weak N3L ($\mathbf{F}_{ij}=-\mathbf{F}_{ji}$), and strong (central) N3L ($\mathbf{F}_{ij}\parallel\mathbf{r}_{ij}$). `L3`: Isolated two-body weak N3L follows deductively from `A1.3`+`A1.4`+`A1.5`. | `A1.5` | Falsifiable empirical backbone of Newtonian dynamics. |
| `A1.7` | **L2** | Universal gravitation $\mathbf{F}_{12} = -G m_1 m_2 \hat{\mathbf{r}}_{12}/r^2$ + Equivalence Principle ($m_g \propto m_i$). | `A1.6` | Non-relativistic weak field ($GM/(rc^2) \ll 1$, $v/c \ll 1$). |
| `A1.8` | **L4** | Hooke's Law $F = -kx$ (static calibration vs. dynamic $\omega = \sqrt{k/m}$ test). | `A1.6`, `A0.4` | Elastic strain $\epsilon \ll \epsilon_y$; dynamic test adds $m_s/m \ll 1$, $\dot{x}/c_{\text{sound}} \ll 1$, zero viscoelastic hysteresis, zero damping. |
| `A1.9` | **L4 / L3** | `L4`: Ideal frictionless rigid/inextensible constraint ($g(\mathbf{r},t)=0$ and zero tangential reaction $\implies \mathbf{F}_c = \lambda\nabla g$). `L3`: Solving for multiplier $\lambda$ via $m\mathbf{a} = \mathbf{F}_{\text{app}} + \lambda\nabla g$ and $\ddot{g}=0$. | `A1.6` | Elastic deflection $\delta/L \ll 1$, stress below yield/buckling, zero tangential friction, unilateral ($N\ge 0$, $T\ge 0$). |
| `A1.10` | **L4** | Amontons–Coulomb dry friction: static $f_s \le \mu_s N$, kinetic $f_k = \mu_k N$. | `A1.9` | Dry unlubricated macroscopic solid contacts below bulk plastic seizure and above molecular adhesion regime. |
| `A1.11` | **L4** | Fluid drag: Stokes $F_d = 6\pi\eta R v$ vs. Quadratic $F_d = \frac{1}{2}C_d \rho A v^2$. | `A1.6`, `A0.7` | Stokes: $\mathrm{Re} \ll 1$, rigid sphere, unbounded fluid; Quadratic: $10^3 \lesssim \mathrm{Re} \lesssim 2\times 10^5$, $\mathrm{Ma} \ll 1$. |
| `A1.12` | **L3** | Cavendish $G$ extraction via in-position period $T_A$ self-calibration & $+A/-B$ reversal. | `A1.7`, `A1.8`, `A1.9` | Newton's Shell Theorem, Equivalence Principle ($m_g = m_i$), Law of Reflection ($2\theta$), rate-independent linear torsion ribbon ($\kappa_{\text{stat}}=\kappa_{\text{dyn}}$, $\theta\ll\theta_y$), light damping ($\zeta\ll 1$), negligible gravity on crossbar, strong N3L for rigid dumbbell inertia ($\eta_I$), known cross-pull $\beta$, small-angle truncation $\mathcal{O}(\theta^2)$. |

---

## 3. Master Implication & Counterexample Registry

| Claim | Arrow | Auxiliary Assumptions / Counterexample |
| :--- | :---: | :--- |
| Quasi-static ($L/\lambda \ll 1$) $\longrightarrow$ Constitutive linearity | **$\not\Rightarrow$** | **Counterexample**: $1\text{ cm}$ p-n diode at $1\text{ kHz}$ ($L/\lambda \sim 10^{-8}$) has exponential $I(V)$ nonlinearity. |
| Constitutive linearity $\longrightarrow$ Quasi-static ($L/\lambda \ll 1$) | **$\not\Rightarrow$** | **Counterexample**: $10\text{ m}$ coax line ($v_p \approx 0.66c$) with $10\text{ mV}$, $100\text{ MHz}$ sine wave is linear in amplitude yet $L/\lambda \approx 5$. |
| Buoyancy ratio $\rho_{\text{fluid}}/\rho_{\text{obj}} < 1$ $\longrightarrow$ Object sinks | **$\not\Rightarrow$** | **Counterexample**: Steel needle ($\rho \approx 7.8\text{ g/cm}^3$) floating on water when diameter $L \ll \ell_c \approx 2.7\text{ mm}$ ($\mathrm{Bo} \ll 1$, surface tension supports weight). |
| $\mathbf{a} = \mathbf{0}$ for one particle $\longrightarrow$ Frame is inertial | **$\not\Rightarrow$** | **Counterexample**: Particle sitting at rest on a turntable ($\mathbf{a}_{\text{rot}} = \mathbf{0}$) held by static friction, or at the exact axis of rotation; must test **free** particles across positions and velocities (nonzero Coriolis $-2\boldsymbol{\omega}\times\mathbf{v}$). |
| Static Hooke linearity ($F = -kx$) $\longrightarrow$ Harmonic oscillation at $\omega = \sqrt{k/m}$ | **$\not\Rightarrow$** | **Counterexample**: Heavy spring ($m_s \sim m$) shifts $\omega \to \sqrt{k/(m + m_s/3)}$; viscoelastic rubber band obeys approximate static slope yet dissipates energy via rate-dependent hysteresis. |
| Kinematic constraint $g(\mathbf{r},t) = 0$ $\longrightarrow \mathbf{F}_c = \lambda\nabla g$ | **$\not\Rightarrow$** | **Counterexample**: Block constrained to a rough inclined plane ($g(\mathbf{r}) = 0$) experiences tangential friction $\mathbf{f} \perp \nabla g$, so $\mathbf{F}_c$ is not parallel to $\nabla g$. Requires **frictionless** constraint (`L4`). |
| Body on a surface $\longrightarrow N = mg$ | **$\not\Rightarrow$** | **Counterexample**: Block on incline ($N = mg\cos\theta$), accelerating elevator ($N = m(g+a)$), or bottom of curved dip ($N = mg + mv^2/R$). $N$ is a constraint multiplier, not a formula. |
| Static block on rough surface $\longrightarrow f_s = \mu_s N$ | **$\not\Rightarrow$** | **Counterexample**: Block sitting at rest on a horizontal table with zero horizontal pull has $f_s = 0 < \mu_s N$. The law is an **inequality** $f_s \le \mu_s N$ up to impending slip. |
| Zero net external force ($\sum \mathbf{F}_{\text{ext}} = \mathbf{0}$) $\longrightarrow$ Zero angular acceleration ($\dot{\mathbf{L}} = \mathbf{0}$) | **$\not\Rightarrow$** | **Counterexample**: Pure force couple (e.g., Cavendish torsion bar attracted by two symmetric lead spheres $M$): $\mathbf{F}_1 + \mathbf{F}_2 = \mathbf{0}$, yet net torque $\tau = 2 L F_{\perp} \ne 0$. *(Bridge to Act 1 Beat 2)* |
| Weak Newton 3rd Law ($\mathbf{F}_{12} = -\mathbf{F}_{21}$) $\longrightarrow$ Internal orbital angular momentum conserved ($\dot{\mathbf{L}}_{\text{int}} = \mathbf{0}$) | **$\not\Rightarrow$** | **Counterexample**: A non-central antisymmetric pair force $\mathbf{F}_{12} = -\mathbf{F}_{21} = k(\hat{\mathbf{z}}\times\mathbf{r}_{12})$ strictly satisfies Weak N3L ($\dot{\mathbf{P}} = \mathbf{0}$) yet generates nonzero internal torque $\mathbf{r}_{12}\times\mathbf{F}_{12} \ne \mathbf{0}$; physically realized in static dipole–dipole interactions (where $\mathbf{F}_{12} = -\mathbf{F}_{21}$ holds exactly while $\mathbf{r}_{12}\times\mathbf{F}_{12} \ne \mathbf{0}$ is balanced by intrinsic dipole torques). *(Bridge to Act 1 Beat 2 & Act 2)* |

---

## 4. Per-Act Circularity Firewall

| Act | Strictly Forbidden as Premises |
| :--- | :--- |
| **Act 0** | Dynamical definitions of force, inertial mass, energy, fields, atoms, entropy, and quantum states. *(Any $[M]$-containing quantities such as $\gamma, \rho, \eta$ appear in Act 0 strictly as formal dimensional scaling inputs for Buckingham $\Pi$ exercises, prior to Act 1's operational dynamics.)* |
| **Act 1 Beat 1** | Energy, work, general 3D angular momentum (only planar lever torque $\tau = r_\perp F$ and rigid-rod inertia $I$ are used as operational L1/L3 previews in Cavendish, fully derived in Beat 2), Lagrangians, $\mathbf{E}/\mathbf{B}$ fields, microscopic atomic/electronic explanations of friction/normal force, temperature $k_B T$ (external Act 2 / Act 5 noise-floor references are explicitly tagged as non-premise benchmarks). |
| **Act 1 Beat 2** | $\mathbf{E}/\mathbf{B}$ fields, quantum spin, Hilbert space, thermodynamics/entropy. (Forward pointers to NMR precession are allowed **only** as non-premise commentary.) |
| **Act 2** | Quantum mechanics, spin-$1/2$, photons, thermodynamics. |
| **Act 3** | Continuous Schrödinger wavefunctions $L^2(\mathbb{R}^3)$ (until Act 4), full thermodynamic potentials $\Delta G, \mu$ (only the 1-session Boltzmann canonical weight $\propto e^{-\Delta E/k_B T}$ is bridged here). |
