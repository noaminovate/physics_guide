# Curriculum Roadmap — 7-Act NMR-First Spine (`CURRICULUM_ROADMAP.md`)

This roadmap organizes classical physics, electromagnetism, quantum mechanics, statistical mechanics, chemistry, and solid-state physics along a **strictly acyclic dependency path** optimized to reach **Unlock #1: NMR & MRI** as rapidly and rigorously as possible without skipping foundations or introducing circularity.

---

## Dependency Overview

```mermaid
flowchart TD
    A0["Act 0: Epistemic Grammar & Scaling (COMPLETE)"]
    A1B1["Act 1 Beat 1: Inertial Frames, Mass, Force Laws, Cavendish (COMPLETE)"]
    A1B2["Act 1 Beat 2: Energy, L, Torque, Precession, Lagrangians & Noether (NEXT)"]
    A2["Act 2: E&M Fields, Dipoles, Faraday Induction, Waves & SR"]
    A3["Act 3: Stern-Gerlach QM (C^2, Pauli) + Boltzmann Bridge"]
    U1["UNLOCK #1: NMR & MRI (FID, Hahn Echo, FFT / 2D k-space)"]
    A4["Act 4: Continuous QM, Tunneling, Bosons/Fermions"]
    U2["UNLOCKS: Electron Microscope & Laser"]
    A5["Act 5: Full Thermo, Free Energy (Delta G, mu), Chemistry & Kinetics"]
    U3["UNLOCKS: Biological Machines & DNA Sequencing"]
    A6["Act 6: Condensed Matter, Band Theory, MOSFETs & Defects"]
    U4["UNLOCK: Flash Memory (3D NAND)"]

    A0 --> A1B1 --> A1B2 --> A2 --> A3 --> U1
    A3 --> A4 --> U2
    A4 --> A5 --> U3
    A4 --> A6
    A5 --> A6 --> U4
```

---

## Detailed Beat-by-Beat Plan

### Act 0 — Epistemic Grammar & Scaling `[COMPLETE]`
- **File**: `guide/act0_epistemic_grammar_and_scaling.md`
- **Topics**:
  - 4-layer epistemic classification (`L1`, `L2`, `L3`, `L4`) and Implication Audit (`=>`, `<=>`, `=/=>`).
  - Dimensional analysis & Buckingham $\Pi$ theorem (`L3`).
  - Quasi-static geometric boundary ($L/\lambda \ll 1$) vs. constitutive small-signal nonlinearity — proved logically independent with counterexamples.
  - Capillary length $\ell_c = \sqrt{\gamma / (\rho g)} \approx 2.7\text{ mm}$ (Bond number $\mathrm{Bo} = (L/\ell_c)^2$) vs. scale-free Archimedes buoyancy ($\rho_{\text{fluid}}/\rho_{\text{obj}}$).
  - Reynolds number $\mathrm{Re} = \rho v L / \eta$ separating linear Stokes creep ($\mathrm{Re} \ll 1$) from quadratic inertial drag ($\mathrm{Re} \gg 1$).
  - Lab anchor reclassification: Newton's Law of Cooling & audio small-signal linearity.

---

### Act 1 — Classical Mechanics Foundations
#### Beat 1: Operational Kinematics, Inertia, Force Laws & Cavendish `[COMPLETE]`
- **File**: `guide/act1_mechanics_foundations.md`
- **Interactive Lab**: `experiments/cavendish-3d/`
- **Topics**:
  - Operational inertial frames (1st Law lab test vs. rotating room; free test particle & Coriolis/centrifugal signature).
  - Zero-circularity Mach mass calibration ($\mathbf{a}_2 = -(m_1/m_2)\mathbf{a}_1$), transitivity & additivity postulates (`L2`), operational net force (`L1`).
  - Complete classical force-law inventory & non-circular lab tests:
    1. Universal Gravitation ($F = Gm_1m_2/r^2$, $m_i = m_g$ equivalence postulate).
    2. Hooke's Law: static calibration vs. dynamic frequency test ($\omega = \sqrt{k/m}$).
    3. Constraint forces ($N, T$) as reaction multipliers (`L4` ideal frictionless rigidity + `L3` multiplier solve), not constitutive laws.
    4. Amontons–Coulomb dry friction ($f_s \le \mu_s N$, $f_k = \mu_k N$).
    5. Fluid drag: Stokes linear ($\mathrm{Re} \ll 1$) vs. quadratic inertial ($\mathrm{Re} \gg 1$).
  - Cavendish Torsion Balance: orthogonal rejection of Earth's $g$, period $T_A$ self-calibration cancelling $\kappa$ and $m$, $2\theta$ optical lever, differential $+A/-B$ drift cancellation, non-circular $1/r^2$ exponent fit, quantitative error budget.

#### Beat 2: Energy, Angular Momentum, Precession & Variational Mechanics `[COMPLETE]`
- **File**: `guide/act1_beat2_angular_momentum_and_lagrangians.md`
- **Topics**:
  - Line integral of force $\int \mathbf{F}\cdot d\mathbf{r}$: Work-Energy Theorem (`L3`) vs. Conservative Vector Fields ($\nabla\times\mathbf{F} = \mathbf{0}$ on simply connected domains) vs. Mechanical Energy Conservation (`L3` under time-independent conservative forces).
  - Angular momentum $\mathbf{L} = \mathbf{r}\times\mathbf{p}$ and torque $\boldsymbol{\tau} = \mathbf{r}\times\mathbf{F} = d\mathbf{L}/dt$ (`L3`); internal torque cancellation requires **strong** Newton's 3rd Law (central forces, not merely $\mathbf{F}_{12} = -\mathbf{F}_{21}$!).
  - Rigid-body inertia tensor $\mathbf{I}$, principal axes, Euler equations, and **gyroscopic precession**: $\boldsymbol{\tau} = \boldsymbol{\Omega}_p \times \mathbf{L}$ (`L3` given `L4` fast-spin approximation $I_\perp\Omega_p / (I_s\omega_s) \ll 1$) — the exact classical geometric root of NMR Larmor precession.
  - Generalized coordinates, d'Alembert's principle, Euler–Lagrange equations (`L3`), and **Noether's Theorem** (`L3`: time translation $\to E$, space translation $\to \mathbf{p}$, $\mathrm{SO}(3)$ rotation $\to \mathbf{L}$).
- **Math/DSP Leverage**: Vector calculus / Poincaré lemma, skew-symmetric matrices $\mathfrak{so}(3) \cong \mathbb{R}^3$, symmetric positive-definite quadratic forms (inertia tensor), calculus of variations.

---

### Act 2 — Electromagnetism & Special Relativity `[COMPLETE]`
- **File**: `guide/act2_electromagnetism_and_relativity.md`
- **Topics**:
  - Operational definition of charge $q$ and fields $\mathbf{E}, \mathbf{B}$ via Lorentz force test-particle protocol ($\mathbf{F} = q(\mathbf{E} + \mathbf{v}\times\mathbf{B})$).
  - Maxwell's equations in differential and integral form (strict L1/L2/L3 split).
  - Magnetic dipoles from current loops: dipole moment $\boldsymbol{\mu} = I\mathbf{A}$, torque in uniform field $\boldsymbol{\tau} = \boldsymbol{\mu}\times\mathbf{B}$ (drives Larmor precession $\dot{\mathbf{L}} = \gamma\mathbf{L}\times\mathbf{B}$), and **gradient force** $\mathbf{F} = \nabla(\boldsymbol{\mu}\cdot\mathbf{B})$ (the operational engine of Stern-Gerlach!).
  - Faraday induction $\mathcal{E} = -d\Phi_B/dt$ (the operational receiver mechanism of the NMR RF pickup coil!).
  - Electromagnetic waves ($c = 1/\sqrt{\mu_0\varepsilon_0}$) and Special Relativity (Lorentz invariance resolving magnetostatic/electrostatic frame paradoxes).

---

### Act 3 — Finite-Dimensional Quantum Mechanics & UNLOCK #1: NMR / MRI `[COMPLETE]`
- **File**: `guide/act3_quantum_spin_and_nmr.md`
- **Topics**:
  - Sequential Stern-Gerlach experiments: operational falsification of classical continuous dipole projection $\to$ $\mathbb{C}^2$ Hilbert space, Hermitian observables, Pauli matrices $\{\sigma_x, \sigma_y, \sigma_z\}$, Born rule (`L2`), unitary time evolution $U(t) = e^{-iHt/\hbar}$ (`L2`).
  - Larmor precession of $\langle\mathbf{S}\rangle$ via Ehrenfest / Heisenberg equations matching classical $\dot{\mathbf{L}} = \boldsymbol{\Omega}\times\mathbf{L}$ identically for a spin-$1/2$ in uniform $\mathbf{B}_0$.
  - **1-Session Boltzmann Bridge**: Thermal equilibrium polarization $\propto \tanh(\Delta E / 2k_B T) \approx \Delta E / 2k_B T$ (`L2` maximum-entropy / canonical distribution postulate), longitudinal relaxation $T_1$ (energy exchange with lattice) vs. transverse dephasing $T_2$ / $T_2^*$ (Bloch equations, `L4`).
  - **UNLOCK #1: NMR & MRI**:
    - $90^\circ$ RF tipping pulse in the rotating frame $\to$ Free Induction Decay (FID) detected via Faraday induction.
    - **Hahn Spin Echo** ($90^\circ - \tau - 180^\circ - \tau$): operational refocusing of static $\Delta B_0$ inhomogeneity ($T_2^*$ vs. irreversible $T_2$).
    - **MRI Spatial Encoding**: Linear field gradients $\mathbf{G}(t)$ mapping spatial position $\mathbf{r}$ to instantaneous Larmor frequency/phase $\to$ signal $S(\mathbf{k}) = \int \rho(\mathbf{r}) e^{-i 2\pi \mathbf{k}\cdot\mathbf{r}} d\mathbf{r}$ (**2D/3D $k$-space FFT**!).

---

### Act 4 — Continuous Quantum Mechanics & UNLOCKS: Electron Microscope, Laser `[COMPLETE]`
- **File**: `guide/act4_continuous_qm_electron_microscope_laser.md`
- **Topics**:
  - Infinite-dimensional $L^2(\mathbb{R}^3)$, canonical commutation $[\hat{x}, \hat{p}] = i\hbar$, Robertson–Schrödinger uncertainty relation (`L3` Cauchy–Schwarz theorem, not "measurement clumsiness").
  - Matter waves (de Broglie $\lambda = h/p$) & diffraction resolution limit $\to$ **UNLOCK: Electron Microscope (TEM/SEM)**.
  - Potential barriers & WKB/exact quantum tunneling (`L3`).
  - Quantized harmonic oscillator, atomic energy levels, indistinguishable particles (Bosons vs. Fermions, Pauli exclusion), Einstein $A/B$ coefficients, population inversion & optical cavities $\to$ **UNLOCK: Laser**.

---

### Act 5 — Thermodynamics, Chemistry, Kinetics & UNLOCKS: Bio-Machines, DNA Sequencing `[PLANNED]`
- **Topics**:
  - Statistical entropy $S = k_B \ln \Omega$, temperature $1/T = \partial S/\partial U$, Laws of Thermodynamics (`L2`/`L3`).
  - Helmholtz ($F$) and Gibbs ($G = H - TS$) free energy, chemical potential $\mu_i = \partial G/\partial N_i$.
  - Quantum origin of covalent/hydrogen/van der Waals bonds, reaction coordinates, Arrhenius/Eyring transition-state kinetics (`L4`).
  - **UNLOCKS**: ATP-driven molecular motors (Brownian ratchets, free-energy transduction) and **DNA Sequencing** (sequencing-by-synthesis fluorescence chemistry + nanopore ionic-current blockade physics).

---

### Act 6 — Condensed Matter & UNLOCK: Flash Memory (3D NAND) `[PLANNED]`
- **Topics**:
  - Periodic potentials, Bloch's theorem (`L3`), electronic band structure, metals vs. insulators vs. semiconductors, Fermi–Dirac statistics, doping ($n/p$-type) & $p$–$n$ junctions.
  - Field-effect modulation of channel inversion layer $\to$ **MOSFET** physics.
  - Oxide dielectric barriers, **Fowler–Nordheim tunneling** & charge trapping in floating-gate / CTF (charge-trap flash) nitride layers, retention vs. endurance defect physics $\to$ **UNLOCK: 3D NAND Flash Memory**.
