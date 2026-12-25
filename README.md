# Epistemic Science Guide & Tutor (`physics_guide`)

An operational, zero-circularity physics and physical-science curriculum written for a mathematically fluent learner (**M.Sc. Mathematics, CS/ML/DSP, hands-on lab background**) starting from a clean slate on electromagnetism, thermodynamics, quantum mechanics, chemistry, and condensed matter.

Every physical law, model, and experimental apparatus is derived from explicit measurement protocols, classified into four epistemic layers, audited for logical implications and counterexamples, and connected directly to reverse-engineered real-world instruments.

---

## Core Epistemic Contract

1. **Operational Definitions & Math First**: Every physical quantity is introduced by an explicit physical measurement/calibration protocol before it enters an equation. Zero poetic metaphors ("nature prefers", "field lines push", "energy flows like water").
2. **Zero Circularity**: No definition or proof may invoke concepts, instruments, or laws from a later Act or from an uncalibrated quantity (e.g., never define mass via $F = ma$ while defining force via mass).
3. **Four-Layer Classification** (mandatory for every law, theorem, or model):
   - **L1 — Operational Definition**: Measurement protocol or mathematical definition anchored to a physical reference standard.
   - **L2 — Empirical Postulate / Conservation Law**: Falsifiable universal claim about physical reality that cannot be deduced from definitions alone.
   - **L3 — Mathematical Theorem**: Deductive consequence of L1 + L2 + **explicitly enumerated auxiliary assumptions**.
   - **L4 — Constitutive / Regime Approximation**: Material, geometric, or asymptotic model valid only within an **explicit dimensionless boundary** (e.g., $L/\lambda \ll 1$, $\mathrm{Re} \ll 1$, $\epsilon \ll \epsilon_y$).
4. **Implication Audit**: Every major claim is tested for $A \Rightarrow B$, $A \Leftrightarrow B$, and $A \not\Rightarrow B$, with concrete counterexamples whenever a converse fails or an auxiliary assumption is dropped.
5. **No Busywork Arithmetic Gates**: Exercises probe symmetry, limiting cases, experimental null-rejection design, and counterexamples rather than rote numerical plug-and-chug.

---

## 7-Act NMR-First Curriculum Spine

| Act | Scope | Technology Unlocks | Interactive Lab | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Act 0** | Epistemic Grammar & Scaling ($L/\lambda$ quasi-static vs. constitutive nonlinearity, capillary length $\ell_c$, Reynolds number $\mathrm{Re}$) | — (Foundations) | Scaling & Regime Explorer | **Complete** |
| **Act 1 — Beat 1** | Operational Inertial Frames, Mach Mass Calibration, Classical Force-Law Inventory, Cavendish Torsion Balance | Cavendish $G$ Metrology | 3D RK4 Cavendish Lab | **Complete** |
| **Act 1 — Beat 2** | Energy, Angular Momentum $\mathbf{L}$, Torque $\boldsymbol{\tau} = d\mathbf{L}/dt$, Gyroscopic Precession, Lagrangians & Noether's Theorem | Classical Precession (Root of NMR) | Gyroscope Precession Lab | **Complete** |
| **Act 2** | Electromagnetism: $\mathbf{E}, \mathbf{B}$, Magnetic Dipoles ($\boldsymbol{\tau} = \boldsymbol{\mu}\times\mathbf{B}$, $\mathbf{F} = \nabla(\boldsymbol{\mu}\cdot\mathbf{B})$), Faraday Induction, Waves & Special Relativity | Stern–Gerlach Force & NMR Pickup Coil | Magnetic Dipole & Gradient Lab | **Complete** |
| **Act 3** | Finite-Dimensional QM via Stern–Gerlach ($\mathbb{C}^2$, Pauli Matrices) + 1-Session Boltzmann Bridge ($\exp(\Delta E / k_B T)$, $T_1/T_2$) | **UNLOCK #1: NMR & MRI** (FID, Hahn Spin Echo, FFT / 2D $k$-space) | Hahn Spin Echo & Bloch Lab | **Complete** |
| **Act 4** | Continuous QM, Uncertainty, Tunneling, Bosons & Fermions | **UNLOCKS: Electron Microscope & Laser** | Quantum Tunneling Solver | **Complete** |
| **Act 5** | Full Thermodynamics, Free Energy ($\Delta G, \mu$), Chemistry & Kinetics | **UNLOCKS: Biological Machines & DNA Sequencing** | Planned | Planned |
| **Act 6** | Condensed Matter, Band Theory, MOSFETs & Defects | **UNLOCK: Flash Memory (3D NAND)** | Planned | Planned |

---

## Repository Structure

```text
physics_guide/
├── README.md
├── docs/
│   ├── GUIDE_SPEC.md                  # Full authoring spec, 4-layer schema, subagent workflow, worked examples
│   ├── CURRICULUM_ROADMAP.md          # Beat-by-beat 7-Act NMR-first curriculum & unlock map
│   └── EPISTEMIC_LOGIC_GRAPH.md       # Dependency DAG, L1-L4 node registry, implication & counterexample audit
├── guide/
│   ├── act0_epistemic_grammar_and_scaling.md
│   ├── act1_mechanics_foundations.md
│   ├── act1_beat2_angular_momentum_and_lagrangians.md
│   ├── act2_electromagnetism_and_relativity.md
│   ├── act3_quantum_spin_and_nmr.md
│   └── act4_continuous_qm_electron_microscope_laser.md
├── site/                              # Interactive KaTeX monograph + SVG illustrations + 6 live physics labs
└── experiments/
    └── cavendish-3d/                  # Standalone 3D Three.js + Vite Cavendish Torsion Balance lab
```

---

## Interactive Lab: 3D Cavendish Torsion Balance

`experiments/cavendish-3d/` is a self-contained Three.js + Vite simulation implementing exact RK4 rigid-body torsion dynamics (including near-sphere primary pull and far-sphere cross-pull), an inside cutaway enclosure view, a live $2\theta$ laser optical lever & oscilloscope, a differential $+A/-B$ self-calibrated $G$-extraction workflow (cancelling $\kappa$ and $m$ via free period $T_0$), a live $1/r^2$ log-log regression verifier, and a quantitative Resolution & Error-Budget panel.

```bash
cd experiments/cavendish-3d
npm install
npm run dev
```

To build for production:

```bash
cd experiments/cavendish-3d
npm run build
npm run preview
```

---

## Specialist Review Workflow

All chapters, derivations, and interactive labs are maintained with three specialist roles (see `docs/GUIDE_SPEC.md`):
- **`epistemic-auditor`**: Audits zero circularity, L1–L4 classification accuracy, implication/counterexample hygiene, and numerical/dimensional consistency.
- **`tech-reverse-engineer`**: Grounds each concept in real apparatus geometry, signal-to-noise error budgets, null-rejection protocols, and target unlock bottlenecks.
- **`socratic-tutor`**: Designs crisp operational derivations and conceptual probes tailored to a math/CS/ML/DSP background without busywork arithmetic gates.
