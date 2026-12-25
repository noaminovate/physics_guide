# Act 1 — Beat 2: Energy, Angular Momentum, Gyroscopic Precession & Symmetries

- **Status**: COMPLETE
- **Prerequisites**: Act 0 (`A0.1`–`A0.7`), Act 1 Beat 1 (`A1.1`–`A1.12`: inertial frames, Mach mass calibration, force laws, Cavendish torsion balance).
- **Circularity Firewall (Strictly Forbidden as Premises)**: Electromagnetic fields $\mathbf{E}, \mathbf{B}$, quantum spin, Hilbert space, thermodynamic entropy/temperature. *(Forward pointers to Act 2–3 NMR precession are visually separated metadata and never used as premises.)*

---

## 0. Opening Gap: The Cavendish Force-Couple Paradox

In Beat 1, Cavendish’s suspended dumbbell exposed a structural gap in purely translational mechanics ($\sum\mathbf{F} = m\ddot{\mathbf{r}}_{\text{cm}}$). Two equal, antiparallel gravitational pulls act on opposite ends of the crossbar:
$$\sum \mathbf{F} = \mathbf{F}_1 + \mathbf{F}_2 = \mathbf{0} \implies \ddot{\mathbf{r}}_{\text{cm}} = \mathbf{0}.$$
The center of mass remains stationary, yet the rod unmistakably accelerates rotationally. Net force discards **where** forces act. Moreover, tracking vector trajectories $\mathbf{r}(t)$ directly becomes brittle under geometric constraints (ribbons, rigid rods, hinges). Beat 2 resolves both gaps through three interlocking tools: **Work–Energy**, **Angular Momentum & $\mathfrak{so}(3)$ Precession**, and **Lagrangian / Noether Symmetries**.

---

## 1. Work–Energy Theorem & Conservative 1-Forms (`A1.13`)

### Operational Definitions (`L1`)
Along a piecewise $C^1$ particle trajectory $\gamma: [t_1, t_2] \to \mathbb{R}^3$ acted on by net force $\mathbf{F}$ in an inertial frame, define the **work** (line integral of the force 1-form $\omega_F = \mathbf{F}\cdot d\mathbf{r}$) and **kinetic energy**:
$$W_\gamma := \int_\gamma \mathbf{F}\cdot d\mathbf{r}, \qquad T := \frac{1}{2}m\|\mathbf{v}\|^2.$$

### Work–Energy Theorem (`L3` — Unconditional from $\mathbf{F} = m\dot{\mathbf{v}}$)
- **Premises**: Inertial frame (`A1.2`), constant mass $m$ (`A1.4`), $\mathbf{F} = m\dot{\mathbf{v}}$ (`A1.5`), $\gamma \in C^1$.
- **Proof**:
  $$W_\gamma = \int_{t_1}^{t_2} m\frac{d\mathbf{v}}{dt}\cdot\mathbf{v}\,dt = \int_{t_1}^{t_2} \frac{d}{dt}\left(\frac{1}{2}m\|\mathbf{v}\|^2\right) dt = T(t_2) - T(t_1) = \Delta T.$$
- **Epistemic status**: Holds **unconditionally** for any net force—conservative, dissipative (dry friction, viscous drag), or explicitly time-dependent. It is vector calculus, not yet a conservation law.

### Conservative Fields & Potential Energy (`L1` + `L3`)
A stationary force field $\mathbf{F}: \Omega \subset \mathbb{R}^3 \to \mathbb{R}^3$ is **conservative** iff $\omega_F$ is an **exact 1-form**: there exists a scalar potential $U \in C^1(\Omega, \mathbb{R})$ (`L1`, unique up to an additive constant on connected $\Omega$) such that
$$\mathbf{F} = -\nabla U.$$

#### Implication Audit (Exact vs. Closed 1-Forms)
- $\mathbf{F} = -\nabla U \iff \int_\gamma \mathbf{F}\cdot d\mathbf{r} = U(\mathbf{r}_1) - U(\mathbf{r}_2)$ (path independence) $\iff \oint_C \mathbf{F}\cdot d\mathbf{r} = 0$ on every closed loop $C \subset \Omega$.
- $\mathbf{F} = -\nabla U \implies \nabla\times\mathbf{F} = \mathbf{0}$ (exact $\Rightarrow$ closed, $d^2U = 0$).
- **Global Converse Fails**: $\nabla\times\mathbf{F} = \mathbf{0} \not\Rightarrow \mathbf{F} = -\nabla U$ unless $\Omega$ is simply connected ($H^1_{\text{dR}}(\Omega) = 0$).
  - *Counterexample*: On $\Omega = \mathbb{R}^3 \setminus \{z\text{-axis}\}$, the vortex field $\mathbf{F}(x, y, z) = \frac{(-y,\, x,\, 0)}{x^2 + y^2}$ satisfies $\nabla\times\mathbf{F} = \mathbf{0}$ everywhere in $\Omega$, yet $\oint_{x^2+y^2=1} \mathbf{F}\cdot d\mathbf{r} = 2\pi \ne 0$.

### Mechanical Energy Conservation (`L3` — Conditional Theorem)
Define total mechanical energy $E := T + U$ (`L1`). Differentiating along any trajectory under $\mathbf{F} = -\nabla U(\mathbf{r}, t) + \mathbf{F}_{\text{nc}}$:
$$\frac{dE}{dt} = \mathbf{F}\cdot\mathbf{v} + \nabla U\cdot\mathbf{v} + \frac{\partial U}{\partial t} = \mathbf{F}_{\text{nc}}\cdot\mathbf{v} + \frac{\partial U}{\partial t}.$$
Therefore:
$$\frac{dE}{dt} = 0 \quad\text{for all trajectories}\quad \Longleftrightarrow \quad \mathbf{F}_{\text{nc}}\cdot\mathbf{v} = 0 \quad\text{and}\quad \frac{\partial U}{\partial t} = 0.$$
Notice that a time-varying spring $U(\mathbf{r}, t) = \frac{1}{2}k(t)\|\mathbf{r}\|^2$ is instantaneously curl-free ($\nabla\times\mathbf{F} = \mathbf{0}$ at every frozen $t$) and still obeys $W_\gamma = \Delta T$, yet $dE/dt = \frac{1}{2}\dot{k}(t)\|\mathbf{r}\|^2 \ne 0$! Instantaneous exactness $\not\Rightarrow$ energy conservation.

---

## 2. Angular Momentum $\mathbf{L}$, Torque $\boldsymbol{\tau}$ & Newton's 3rd Law Audit (`A1.14`)

### Single-Particle Rotational Dynamics
Fix an inertial origin $O$ and define (`L1`):
$$\mathbf{p} := m\mathbf{v}, \qquad \mathbf{L} := \mathbf{r}\times\mathbf{p}, \qquad \boldsymbol{\tau} := \mathbf{r}\times\mathbf{F}.$$
Differentiating $\mathbf{L}$ (`L3` from $\dot{\mathbf{p}} = \mathbf{F}$):
$$\frac{d\mathbf{L}}{dt} = \dot{\mathbf{r}}\times(m\dot{\mathbf{r}}) + \mathbf{r}\times\dot{\mathbf{p}} = \mathbf{0} + \mathbf{r}\times\mathbf{F} = \boldsymbol{\tau}.$$

### Origin Transformation Audit
Under a constant origin shift $\mathbf{r}'_i = \mathbf{r}_i - \mathbf{a}$:
$$\boldsymbol{\tau}'_{\text{tot}} = \sum_i (\mathbf{r}_i - \mathbf{a})\times\mathbf{F}_i = \boldsymbol{\tau}_{\text{tot}} - \mathbf{a}\times\mathbf{F}_{\text{tot}}, \qquad \mathbf{L}'_{\text{tot}} = \mathbf{L}_{\text{tot}} - \mathbf{a}\times\mathbf{P}_{\text{tot}}.$$
- Total torque is **origin-invariant** $\iff \mathbf{F}_{\text{tot}} = \mathbf{0}$ (a pure force couple—exactly the Cavendish dumbbell!).
- Total angular momentum is **origin-invariant** $\iff \mathbf{P}_{\text{tot}} = \mathbf{0}$ (the center-of-momentum rest frame).

### Multi-Particle Audit: Weak vs. Strong Newton's 3rd Law
For $N$ particles with $\mathbf{L}_{\text{tot}} := \sum_i \mathbf{r}_i\times\mathbf{p}_i$ and pairwise internal forces $\mathbf{F}_{ij}$ satisfying **Weak Newton's 3rd Law (`L2`)**, $\mathbf{F}_{ji} = -\mathbf{F}_{ij}$:
$$\frac{d\mathbf{L}_{\text{tot}}}{dt} = \sum_i \mathbf{r}_i\times\mathbf{F}_i^{\text{ext}} + \sum_{i < j} (\mathbf{r}_i - \mathbf{r}_j)\times\mathbf{F}_{ij}.$$

- **Weak N3L** ($\mathbf{F}_{ij} = -\mathbf{F}_{ji}$) $\implies \dot{\mathbf{P}}_{\text{tot}} = \mathbf{F}_{\text{ext}}$ (`L3`).
- **Weak N3L $\not\Rightarrow$ internal angular momentum conservation!**
  - *Counterexample*: $\mathbf{F}_{12} = -\mathbf{F}_{21} = k(\hat{\mathbf{z}}\times\mathbf{r}_{12})$ obeys Weak N3L ($\dot{\mathbf{P}} = \mathbf{0}$) yet creates nonzero internal torque $(\mathbf{r}_1 - \mathbf{r}_2)\times\mathbf{F}_{12} \ne \mathbf{0}$.
- Conserving $\mathbf{L}_{\text{tot}}$ in an isolated particle system requires an independent empirical postulate: **Strong (Central) Newton's 3rd Law (`L2`)**, $\mathbf{F}_{ij} \parallel (\mathbf{r}_i - \mathbf{r}_j)$.

> **[Forward Pointer — Not a Premise]:** In Act 2, static dipoles satisfy Weak N3L while violating Strong N3L (orbital torque balances intrinsic dipole spin/orientation torques), and moving charges violate *both* Weak and Strong N3L, forcing linear and angular momentum into the $\mathbf{E}, \mathbf{B}$ fields themselves.

---

## 3. Rigid-Body Inertia Tensor & Gyroscopic Precession (`A1.14`)

### Inertia Tensor (`L1` + `L3`)
For a rigid body rotating about a fixed pivot $O$ with instantaneous angular velocity $\boldsymbol{\omega}$ ($\mathbf{v}_i = \boldsymbol{\omega}\times\mathbf{r}_i$):
$$\mathbf{L} = \sum_i m_i \mathbf{r}_i\times(\boldsymbol{\omega}\times\mathbf{r}_i) = \mathbf{I}\boldsymbol{\omega}, \qquad I_{\alpha\beta} := \sum_i m_i\big(\|\mathbf{r}_i\|^2\delta_{\alpha\beta} - r_{i,\alpha}r_{i,\beta}\big).$$
Because $\mathbf{I} = \mathbf{I}^T \succ 0$ is real symmetric positive-definite, the Spectral Theorem (`L3`) guarantees an orthonormal eigenbasis of **principal axes** $(\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3)$ with principal moments $(I_1, I_2, I_3)$. Note that $\mathbf{L} \not\parallel \boldsymbol{\omega}$ in general unless $\boldsymbol{\omega}$ aligns with a principal axis!

### Gyroscopic Precession ($\mathfrak{so}(3)$ Dynamics)
First, an **exact `L3` geometric identity** from $\dot{\mathbf{L}} = \boldsymbol{\tau}$ whenever $\boldsymbol{\tau} \perp \mathbf{L}$:
$$\frac{d}{dt}\|\mathbf{L}\|^2 = 2\,\mathbf{L}\cdot\boldsymbol{\tau} = 0.$$
A transverse torque **cannot change $\|\mathbf{L}\|$**; it can only rotate $\mathbf{L}$ on a sphere of constant radius $\|\mathbf{L}\|$.

Consider an axisymmetric top/wheel spinning at rate $\omega_s$ about its symmetry unit axis $\hat{\mathbf{n}}(t)$ (axial moment $I_s$, transverse moment $I_\perp$ about the pivot $O$), tilted at angle $\theta$ from vertical $\hat{\mathbf{z}}$, with center of mass at $\mathbf{r}_{\text{cm}} = \ell\hat{\mathbf{n}}$ under gravity $\boldsymbol{\tau} = \ell\hat{\mathbf{n}}\times(-mg\hat{\mathbf{z}})$. The exact angular momentum is:
$$\mathbf{L} = \underbrace{I_s \omega_s \hat{\mathbf{n}}}_{\mathbf{L}_s} + \underbrace{I_\perp (\hat{\mathbf{n}}\times\dot{\hat{\mathbf{n}}})}_{\mathbf{L}_{\text{prec}}}.$$

- **Fast-Spin Approximation (`L4` Regime)**:
  Define the dimensionless precession-to-spin ratio:
  $$\epsilon := \frac{I_\perp \Omega_p}{I_s \omega_s}.$$
  In the regime $\epsilon \ll 1$, $\mathbf{L}_{\text{prec}}$ is negligible compared to $\mathbf{L}_s$, so $\mathbf{L} \approx I_s \omega_s \hat{\mathbf{n}}$.
- **Steady Precession Theorem (`L3` given `L4`)**:
  If $\hat{\mathbf{n}}(t)$ rotates rigidly around $\hat{\mathbf{z}}$ at constant angular velocity $\boldsymbol{\Omega}_p = \Omega_p\hat{\mathbf{z}}$, then $\dot{\hat{\mathbf{n}}} = \boldsymbol{\Omega}_p\times\hat{\mathbf{n}}$, and $\dot{\mathbf{L}} = \boldsymbol{\tau}$ becomes:
  $$\frac{d\mathbf{L}}{dt} = \boldsymbol{\Omega}_p \times \mathbf{L} = \boldsymbol{\tau} \implies \Omega_p = \frac{m g \ell}{I_s \omega_s}.$$
  In Lie-algebraic form, $\dot{\mathbf{L}} = [\boldsymbol{\Omega}_p]_\times \mathbf{L}$ with $[\boldsymbol{\Omega}_p]_\times \in \mathfrak{so}(3)$, integrating to a pure rotation $\mathbf{L}(t) = \exp(t[\boldsymbol{\Omega}_p]_\times)\mathbf{L}(0) \in \mathrm{SO}(3)$.
- **Limiting-Case Audit**:
  - As $\omega_s \to \infty$: $\Omega_p \propto 1/\omega_s \to 0$ (the rotor becomes gyroscopically stiff; $\epsilon = \frac{I_\perp m g \ell}{I_s^2\omega_s^2} \to 0$ becomes exact).
  - As $\omega_s \to 0$: $\Omega_p \to \infty$ is unphysical—**Layer L4 breaks down first** ($\epsilon \gtrsim 1$)! Retaining $\mathbf{L}_{\text{prec}} = I_\perp(\hat{\mathbf{n}}\times\dot{\hat{\mathbf{n}}})$ restores the exact Euler–Lagrange nutation/pendulum ODE, smoothly recovering a simple falling physical pendulum ($I_\perp\ddot{\theta} = mg\ell\sin\theta$) at $\omega_s = 0$.

<!-- DIAGRAM: act1b2-gyro-triad -->

<!-- LAB: act1b2-gyro -->

> **[Forward Pointer — Not a Premise]:** In Acts 2–3, a magnetic dipole $\boldsymbol{\mu} = \gamma\mathbf{L}$ in uniform magnetic field $\mathbf{B}$ experiences the exact torque $\boldsymbol{\tau} = \boldsymbol{\mu}\times\mathbf{B}$, giving $\dot{\mathbf{L}} = (-\gamma\mathbf{B})\times\mathbf{L}$ — *exact* $\mathfrak{so}(3)$ precession with **no fast-spin approximation required**. This is the direct geometric engine of NMR Larmor precession.

---

## 4. Lagrangians & Noether's Theorem (`A1.15`)

### Eliminating Constraint Forces via Generalized Coordinates
For a system of $N$ particles subject to $m$ holonomic, ideal frictionless constraints $g_a(\mathbf{r}_1, \dots, \mathbf{r}_N, t) = 0$ (`A1.9` — `L4`), the accessible positions form a smooth $(3N - m)$-dimensional **configuration manifold** $\mathcal{Q}$ with local coordinates $q = (q^1, \dots, q^n)$.

- **d'Alembert's Virtual Work Principle (`L3` from `A1.5` + `A1.9`)**: Because ideal constraint forces $\mathbf{F}_c$ are orthogonal to $\mathcal{Q}$ ($\mathbf{F}_c \cdot \delta\mathbf{r} = 0$ for every tangent virtual displacement $\delta\mathbf{r} \in T\mathcal{Q}$), projecting $\sum_i (\mathbf{F}_i^{\text{app}} - m_i\ddot{\mathbf{r}}_i)\cdot\delta\mathbf{r}_i = 0$ onto $\mathcal{Q}$ eliminates all unknown normal/tension reaction forces automatically!
- **Lagrangian (`L1`)**: For monogenic forces derivable from $U(q, t)$, define $L(q, \dot{q}, t) := T(q, \dot{q}, t) - U(q, t)$ and the action functional $S[q] := \int_{t_1}^{t_2} L(q, \dot{q}, t)\,dt$.
- **Euler–Lagrange Theorem (`L3`)**: Stationarity $\delta S = 0$ with fixed endpoints ($\delta q(t_1) = \delta q(t_2) = 0$) is equivalent to d'Alembert's projection of Newton's equations:
  $$\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{q}^k}\right) - \frac{\partial L}{\partial q^k} = 0, \qquad k = 1, \dots, n.$$
  *Crucial epistemic note:* Action is **not** always a minimum (it can be a saddle point past conjugate points); the exact theorem is **stationarity** ($\delta S = 0$), with zero teleological metaphors.

### Noether's Theorem (`L3` — Symmetry $\Rightarrow$ Conservation Law)
- **Premise**: Let $q(t) \mapsto q_\varepsilon(t) = q(t) + \varepsilon\,\eta(q, \dot{q}, t) + \mathcal{O}(\varepsilon^2)$ be a continuous 1-parameter family of smooth transformations that leaves $L$ invariant up to a total time derivative:
  $$\left.\frac{d}{d\varepsilon}\right|_{\varepsilon=0} L(q_\varepsilon, \dot{q}_\varepsilon, t) = \frac{d F(q, t)}{dt}.$$
- **Proof (`L3`)**: Along any solution of Euler–Lagrange ($\partial_q L = \frac{d}{dt}\partial_{\dot{q}} L$):
  $$\frac{dF}{dt} = \sum_k \left(\frac{\partial L}{\partial q^k}\eta^k + \frac{\partial L}{\partial \dot{q}^k}\dot{\eta}^k\right) = \frac{d}{dt}\left(\sum_k \frac{\partial L}{\partial \dot{q}^k}\eta^k\right) \implies \frac{d}{dt}\underbrace{\left(\sum_k p_k\eta^k - F\right)}_{Q_{\text{Noether}}} = 0.$$

| Continuous Symmetry of $L$ | Generator $\eta$ | Conserved Noether Charge $Q$ |
| :--- | :--- | :--- |
| **Time translation** ($\partial L/\partial t = 0$) | $t \mapsto t + \varepsilon$ | **Energy** $H = \sum_k p_k\dot{q}^k - L$ ($= T + U$ for scleronomic $T$) |
| **Spatial translation** ($\mathbf{r}_i \mapsto \mathbf{r}_i + \varepsilon\hat{\mathbf{u}}$) | $\eta_i = \hat{\mathbf{u}}$ | **Linear momentum** $\mathbf{P}_{\text{tot}}\cdot\hat{\mathbf{u}}$ |
| **$\mathrm{SO}(3)$ rotation** ($\mathbf{r}_i \mapsto e^{\varepsilon[\hat{\mathbf{u}}]_\times}\mathbf{r}_i$) | $\eta_i = \hat{\mathbf{u}}\times\mathbf{r}_i$ | **Angular momentum** $\mathbf{L}_{\text{tot}}\cdot\hat{\mathbf{u}}$ |

---

## 5. Master Implication Audit (Act 1, Beat 2)

| Claim | Arrow | Exact Condition / Counterexample |
| :--- | :---: | :--- |
| $\mathbf{F} = m\dot{\mathbf{v}}$ $\longrightarrow$ $W_\gamma = \Delta T$ | **$\Rightarrow$ (`L3`)** | Unconditional for constant mass in an inertial frame (even with friction or $\partial U/\partial t \ne 0$). |
| $\nabla\times\mathbf{F} = \mathbf{0}$ everywhere on $\Omega$ $\longrightarrow$ $\mathbf{F} = -\nabla U$ | **$\not\Rightarrow$** | Counterexample: Vortex field $\frac{(-y, x, 0)}{x^2+y^2}$ on $\mathbb{R}^3\setminus\{z\text{-axis}\}$ ($H^1_{\text{dR}} \ne 0$). Requires simply connected $\Omega$. |
| Instantaneous $\mathbf{F}(\mathbf{r}, t) = -\nabla U(\mathbf{r}, t)$ $\longrightarrow$ $d(T+U)/dt = 0$ | **$\not\Rightarrow$** | Counterexample: Modulated spring $U = \frac{1}{2}k(t)r^2$ has $dE/dt = \frac{1}{2}\dot{k}r^2 \ne 0$. Requires $\partial U/\partial t = 0$. |
| Weak N3L ($\mathbf{F}_{ij} = -\mathbf{F}_{ji}$) $\longrightarrow$ $\dot{\mathbf{L}}_{\text{int}} = \mathbf{0}$ | **$\not\Rightarrow$** | Counterexample: $\mathbf{F}_{12} = -\mathbf{F}_{21} = k(\hat{\mathbf{z}}\times\mathbf{r}_{12})$. Requires Strong (central) N3L (`L2`). |
| $\boldsymbol{\tau} \perp \mathbf{L}$ $\longrightarrow$ $d\|\mathbf{L}\|/dt = 0$ | **$\Rightarrow$ (`L3`)** | Exact geometric identity ($2\mathbf{L}\cdot\dot{\mathbf{L}} = 2\mathbf{L}\cdot\boldsymbol{\tau} = 0$). |
| $\dot{\mathbf{L}} = \boldsymbol{\tau}$ $\longrightarrow$ $\boldsymbol{\tau} = \boldsymbol{\Omega}_p\times\mathbf{L}$ with $\Omega_p = mg\ell/(I_s\omega_s)$ | **$\not\Rightarrow$** | Requires `L4` fast-spin regime $\epsilon = I_\perp\Omega_p/(I_s\omega_s) \ll 1$; breaks into nutation/falling as $\omega_s \to 0$. |
| Continuous symmetry of $L$ $\longrightarrow$ Conserved Noether charge $Q$ | **$\Rightarrow$ (`L3`)** | Conditional on Euler–Lagrange equations (ideal holonomic constraints + monogenic forces). |

---

## 6. Socratic Probes (Act 1, Beat 2)

1. **Instantaneous Exactness vs. Energy Conservation**: For $U(\mathbf{r}, t) = \frac{1}{2}k(t)\|\mathbf{r}\|^2$, prove formally why $W_\gamma = \Delta T$ still holds while $dE/dt = \frac{1}{2}\dot{k}(t)\|\mathbf{r}\|^2 \ne 0$.
2. **Origin Invariance & Cavendish**: Prove that $\boldsymbol{\tau}_{\text{tot}}$ is origin-invariant iff $\mathbf{F}_{\text{tot}} = \mathbf{0}$, and $\mathbf{L}_{\text{tot}}$ is origin-invariant iff $\mathbf{P}_{\text{tot}} = \mathbf{0}$.
3. **Breaking Gyroscopic Precession**: As $\omega_s \to 0$ on a horizontal spinning wheel, trace which epistemic layer (`L1`–`L4`) fails first and show how keeping $\mathbf{L}_{\text{prec}} = I_\perp(\hat{\mathbf{n}}\times\dot{\hat{\mathbf{n}}})$ recovers the exact physical pendulum equation.
