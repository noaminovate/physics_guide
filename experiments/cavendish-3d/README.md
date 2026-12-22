# Cavendish Torsion Balance 3D Lab (`cavendish-3d`)

Interactive Three.js + Vite laboratory companion to **Act 1, Beat 1** (`guide/act1_mechanics_foundations.md`).

## Features

- **3D Apparatus with Inside Cutaway View**: Toggleable glass/aluminum draft enclosure & split upper torsion tube exposing the BeCu torsion ribbon, suspended tungsten dumbbell ($m = 38.3\text{ g}$, $L = 50.0\text{ mm}$), front-surface mirror, concentric swivel boom with lead source spheres ($M = 1.50\text{ kg}$), and $632.8\text{ nm}$ laser optical lever.
- **Exact RK4 Rigid-Body Integrator**: Integrates
  $$I\ddot{\theta} + c\dot{\theta} + \kappa(\theta - \theta_0(t)) = \tau_{\text{grav}}(\theta, \phi) + \tau_{\text{noise}}(t)$$
  using fixed-step 4th-order Runge–Kutta ($h \le 0.25\text{ s}$) with exact near-sphere primary pull and far-sphere cross-pull ($\beta = (1 + 4L^2/r^2)^{-3/2}$), optional Ornstein–Uhlenbeck air-convection noise, and static zero-offset + thermal creep.
- **Live $2\theta$ Optical Lever & Oscilloscope**: Displays real-time $\theta(t)$ (mrad), screen spot displacement $s(t) = D\tan(2\theta)$ (mm), instantaneous gravitational torque $\tau_g$, and automatic turning-point oscillation period $T$.
- **Differential $+A/-B$ Self-Calibrated $G$ Extraction**: Cancels unknown torsion constant $\kappa$ and primary test mass $m$ via oscillation period $T$ and cancels static zero-offset $\theta_0$ via $\Delta\theta = (\theta_{+A} - \theta_{-B})/2$, with toggleable finite-inertia ($\eta_I$) and cross-pull ($(1-\beta)^{-1}$) corrections.
- **$1/r^2$ Lab Proof (Log-Log Regression)**: Sweep separations $r \in [4.65, 12.0]\text{ cm}$ and compare raw vs. cross-pull-corrected OLS slopes against $p = -2.000$.
- **Collapsible Resolution & Quantitative Error Budget**: Live readout of Earth-$g$ orthogonal rejection ($2.25\times 10^8$, $167\text{ dB}$), optical lever gain, gravitational gradient softening ($k_g/\kappa$), separation metrology, air convection, electrostatics, and the $300\text{ K}$ thermal Brownian floor.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
