# Act 2 — Electromagnetism, Magnetic Dipoles & Special Relativity

- **Status**: COMPLETE
- **Prerequisites**: Act 0 (`A0.1`–`A0.7`), Act 1 Beats 1–2 (`A1.1`–`A1.15`: inertial frames, operational mass & force, vector calculus, $\mathbf{L}$, $\boldsymbol{\tau} = d\mathbf{L}/dt$, $\mathfrak{so}(3)$ precession, Lagrangians & Noether).
- **Circularity Firewall (Strictly Forbidden as Premises)**: Quantum spin, Hilbert space $\mathbb{C}^2$, photons, discrete atomic shells, thermodynamic entropy/temperature.
- **Target Unlock Bridge**: Derives the exact magnetic dipole torque $\boldsymbol{\tau} = \boldsymbol{\mu}\times\mathbf{B}$ (Larmor precession), the inhomogeneous gradient force $\mathbf{F} = \nabla(\boldsymbol{\mu}\cdot\mathbf{B})$ (Stern–Gerlach force engine), and Faraday induction $\mathcal{E} = -d\Phi_B/dt$ (NMR RF receiver coil).

---

## 1. Operational Definition of Charge $q$ and Fields $\mathbf{E}, \mathbf{B}$ (`A2.1`, `A2.2`)

### Non-Circular Test-Particle Protocol (`L1` + `L2`)
After subtracting gravity and contact forces in an inertial frame (`A1.5`–`A1.6`), certain bodies (e.g., rubbed glass/amber, charged metal spheres, current-carrying wires) exert an additional velocity-dependent force $\mathbf{F}_{\text{EM}}$ on small test bodies.

1. **Operational Charge Ratio (`A2.1` — `L1`)**:
   Hold two small test bodies $1, 2$ sequentially at rest ($\mathbf{v} = \mathbf{0}$) at the same point $\mathbf{r}$ in a fixed static test environment (keeping test bodies weak enough that they do not perturb the sources—the **test-charge limit** `L4`, $q_{\text{test}}/Q_{\text{src}} \ll 1$). Measure $\mathbf{F}_1$ and $\mathbf{F}_2$ via `A1.5`. Whenever $\mathbf{F}_1, \mathbf{F}_2$ are collinear, define the signed charge ratio:
   $$\frac{q_2}{q_1} := \frac{\mathbf{F}_2 \cdot \hat{\mathbf{u}}}{\mathbf{F}_1 \cdot \hat{\mathbf{u}}}$$
   relative to a unit charge standard ($1\text{ C}$, fixed operationally via the SI elementary charge or current-force standard).
   - **Empirical Postulate (`L2`)**: The ratio $q_2/q_1$ is invariant across test environments, additive ($q_{1+2} = q_1 + q_2$), and conserved in any closed system ($\dot{Q}_{\text{tot}} = 0$).

2. **Velocity-Sweep Operational Separation of $\mathbf{E}$ and $\mathbf{B}$ (`A2.2` — `L1` + `L2`)**:
   Fire calibrated test charges $q$ through point $\mathbf{r}$ at time $t$ with four linearly independent velocities: $\mathbf{v} = \mathbf{0}$ and $\mathbf{v} \in \{v_0\hat{\mathbf{x}}, v_0\hat{\mathbf{y}}, v_0\hat{\mathbf{z}}\}$.
   - **Electric Field (`L1`)**: Define $\mathbf{E}(\mathbf{r}, t)$ directly from the rest measurement ($\mathbf{v} = \mathbf{0}$):
     $$\mathbf{E}(\mathbf{r}, t) := \lim_{q \to 0} \frac{\mathbf{F}_{\text{EM}}(\mathbf{r}, \mathbf{v}=\mathbf{0}, t)}{q}.$$
   - **Magnetic Field (`L1` + `L2` Lorentz Structure)**: Empirically (`L2`), the remaining velocity-dependent force $\mathbf{F}_{\text{EM}}(\mathbf{v}) - q\mathbf{E}$ is **always linear in $\mathbf{v}$ and orthogonal to $\mathbf{v}$** ($\mathbf{v}\cdot[\mathbf{F}_{\text{EM}}(\mathbf{v}) - q\mathbf{E}] = 0$). Any skew-symmetric linear map $\mathbf{v} \mapsto A\mathbf{v}$ on $\mathbb{R}^3$ is uniquely represented by an axial vector $\mathbf{B} \in \mathbb{R}^3$ via the cross product (`L3` from $\mathfrak{so}(3) \cong \mathbb{R}^3$):
     $$\mathbf{F}_{\text{EM}}(\mathbf{r}, \mathbf{v}, t) = q\big(\mathbf{E}(\mathbf{r}, t) + \mathbf{v}\times\mathbf{B}(\mathbf{r}, t)\big).$$
   - **Immediate `L3` Consequence (Magnetic Forces Do Zero Work on Point Charges)**:
     $$P_B = \mathbf{F}_B \cdot \mathbf{v} = q(\mathbf{v}\times\mathbf{B})\cdot\mathbf{v} = 0.$$
     A static magnetic field can bend a free charge's trajectory (cyclotron circle) but can **never** change its kinetic energy $T$. *(Watch the implication audit below: this does NOT mean magnetic fields do zero work on magnetic dipoles!)*

---

## 2. Maxwell's Equations (`A2.3` — `L2` Field Postulates)

Once $\mathbf{E}(\mathbf{r}, t)$ and $\mathbf{B}(\mathbf{r}, t)$ are operationally measured everywhere via `A2.2`, their coupling to charge density $\rho(\mathbf{r}, t)$ and current density $\mathbf{J}(\mathbf{r}, t)$ obeys four universal empirical field equations (**L2** in vacuum):

| Equation | Differential Form | Integral Form | Operational Physical Content |
| :--- | :--- | :--- | :--- |
| **Gauss's Law (E)** | $\nabla\cdot\mathbf{E} = \dfrac{\rho}{\varepsilon_0}$ | $\oiint_{\partial V} \mathbf{E}\cdot d\mathbf{A} = \dfrac{Q_{\text{enc}}}{\varepsilon_0}$ | Static charges source radial $\mathbf{E}$ ($1/r^2$ Coulomb law as `L3` static spherical case). |
| **Gauss's Law (B)** | $\nabla\cdot\mathbf{B} = 0$ | $\oiint_{\partial V} \mathbf{B}\cdot d\mathbf{A} = 0$ | No isolated magnetic monopoles; magnetic flux lines form closed loops. |
| **Faraday's Law** | $\nabla\times\mathbf{E} = -\dfrac{\partial\mathbf{B}}{\partial t}$ | $\oint_{\partial\Sigma} \mathbf{E}\cdot d\boldsymbol{\ell} = -\dfrac{d\Phi_B}{dt}$ | Time-varying magnetic flux induces a **non-conservative** ($\nabla\times\mathbf{E} \ne \mathbf{0}$) circulating electric field! |
| **Ampère–Maxwell** | $\nabla\times\mathbf{B} = \mu_0\mathbf{J} + \mu_0\varepsilon_0\dfrac{\partial\mathbf{E}}{\partial t}$ | $\oint_{\partial\Sigma} \mathbf{B}\cdot d\boldsymbol{\ell} = \mu_0 I_{\text{enc}} + \mu_0\varepsilon_0\dfrac{d\Phi_E}{dt}$ | Currents **and** changing electric fields source circulating $\mathbf{B}$. |

### Continuity Consistency Theorem (`L3`)
Taking the divergence of Ampère–Maxwell and using $\nabla\cdot(\nabla\times\mathbf{B}) \equiv 0$ alongside Gauss's law $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$ yields local charge conservation automatically:
$$0 = \mu_0\nabla\cdot\mathbf{J} + \mu_0\varepsilon_0\frac{\partial}{\partial t}(\nabla\cdot\mathbf{E}) \implies \nabla\cdot\mathbf{J} + \frac{\partial\rho}{\partial t} = 0.$$
Without Maxwell's displacement current $\mu_0\varepsilon_0\partial_t\mathbf{E}$, Ampère's law would force $\nabla\cdot\mathbf{J} = 0$ everywhere—mathematically contradicting a charging capacitor!

---

## 3. Magnetic Dipoles: Torque $\boldsymbol{\tau} = \boldsymbol{\mu}\times\mathbf{B}$ & Gradient Force $\mathbf{F} = \nabla(\boldsymbol{\mu}\cdot\mathbf{B})$ (`A2.4`)

Consider a small closed planar current loop carrying steady current $I$ around area vector $\mathbf{A}$ (diameter $a$ much smaller than the field variation scale $L_B := \|\mathbf{B}\|/\|\nabla\mathbf{B}\|$, i.e., **L4 dipole regime** $a / L_B \ll 1$). Define its **magnetic dipole moment** (`L1`):
$$\boldsymbol{\mu} := I\,\mathbf{A} = \frac{1}{2}\oint \mathbf{r}\times I\,d\boldsymbol{\ell}.$$
Integrating the Lorentz force $d\mathbf{F} = I\,d\boldsymbol{\ell}\times\mathbf{B}(\mathbf{r})$ around the loop using a first-order Taylor expansion $\mathbf{B}(\mathbf{r}) = \mathbf{B}(\mathbf{r}_0) + (\delta\mathbf{r}\cdot\nabla)\mathbf{B}(\mathbf{r}_0) + \mathcal{O}(a^2/L_B^2)$ yields two cornerstone `L3` theorems (valid in the `L4` limit $a/L_B \ll 1$):

### 3.1 Uniform-Field Torque & Classical Larmor Precession (`L3` + `L4`)
In a locally uniform field ($\nabla\mathbf{B} = 0$), the net translational force vanishes identically ($\mathbf{F} = I(\oint d\boldsymbol{\ell})\times\mathbf{B} = \mathbf{0}$), while the net torque about the loop center is nonzero:
$$\boldsymbol{\tau} = \oint \delta\mathbf{r}\times(I\,d\boldsymbol{\ell}\times\mathbf{B}) = \boldsymbol{\mu}\times\mathbf{B}.$$
Now suppose the current loop is carried by a rigid body of mass $m$ and charge $q$ with angular momentum $\mathbf{L}$. Because both $\boldsymbol{\mu}$ and $\mathbf{L}$ integrate $\mathbf{r}\times\mathbf{v}$ over the same mass/charge distribution, they are strictly proportional (`L3`):
$$\boldsymbol{\mu} = \gamma\,\mathbf{L}, \qquad \gamma_{\text{classical}} = \frac{q}{2m}\quad (\text{gyromagnetic ratio}).$$
Substituting $\boldsymbol{\tau} = \boldsymbol{\mu}\times\mathbf{B}$ directly into Act 1 Beat 2's $\dot{\mathbf{L}} = \boldsymbol{\tau}$ yields **exact Larmor precession** (`L3`, with **no fast-spin approximation needed** because $\boldsymbol{\mu} \parallel \mathbf{L}$ identically!):
$$\frac{d\mathbf{L}}{dt} = \gamma\mathbf{L}\times\mathbf{B} = (-\gamma\mathbf{B})\times\mathbf{L} = \boldsymbol{\Omega}_L \times \mathbf{L}, \qquad \boldsymbol{\Omega}_L := -\gamma\mathbf{B}.$$
The dipole precesses around $\mathbf{B}$ at the **Larmor angular frequency** $\omega_L = |\gamma| B$—completely independent of the tilt angle $\theta$!

### 3.2 Inhomogeneous-Field Gradient Force — The Stern–Gerlach Engine (`L3` + `L4`)
When $\mathbf{B}(\mathbf{r})$ is **spatially non-uniform** ($\nabla\mathbf{B} \ne 0$, in a current-free region $\nabla\times\mathbf{B} = \mathbf{0}$), the first-order Taylor expansion of $\oint I\,d\boldsymbol{\ell}\times\mathbf{B}$ does **not** vanish; using $\nabla\cdot\mathbf{B} = 0$ and $\nabla\times\mathbf{B} = \mathbf{0}$, it collapses cleanly to:
$$\mathbf{F} = \nabla(\boldsymbol{\mu}\cdot\mathbf{B}) = -\nabla U_{\text{dip}}, \qquad U_{\text{dip}} := -\boldsymbol{\mu}\cdot\mathbf{B}.$$
- **Why Stern–Gerlach needs asymmetric pole faces**: A uniform magnet produces $\nabla(\boldsymbol{\mu}\cdot\mathbf{B}) = \mathbf{0}$—it precesses the dipole without deflecting the beam! Only a strong field gradient (e.g., $\partial B_z / \partial z \ne 0$) exerts a net vertical force
  $$F_z = \mu_z \frac{\partial B_z}{\partial z}$$
  that converts the hidden internal orientation $\mu_z$ into a **macroscopically measurable spatial position on a detector screen**.
- **Work-Paradox Resolution**: How can a static magnetic field accelerate a magnetic dipole (changing its translational kinetic energy) when $\mathbf{F}_B\cdot\mathbf{v} = 0$ for point charges? For a rigid current loop, the force is supplied by the Hall/EMF battery sustaining constant current $I$ (or, for an isolated frictionless superconducting loop with fixed flux, internal current kinetic energy drops to pay for translational gain). For an intrinsic quantum dipole (Act 3), $U = -\boldsymbol{\mu}\cdot\mathbf{B}$ is a genuine conservative potential energy.

<!-- DIAGRAM: act2-stern-gerlach-gradient -->

<!-- LAB: act2-dipole -->

---

## 4. Faraday Induction — The NMR Signal Receiver (`A2.5`)

Integrating Faraday's Law over an $N$-turn pickup coil of cross-sectional area $A$ whose normal is $\hat{\mathbf{n}}$ gives the induced open-circuit electromotive force (`L3` from `A2.3`):
$$\mathcal{E}(t) = -N\frac{d\Phi_B}{dt} = -N\frac{d}{dt}\iint_{\Sigma} \mathbf{B}(\mathbf{r}, t)\cdot d\mathbf{A}.$$
- **Operational Bridge to Act 3 (NMR)**: A sample containing precessing macroscopic magnetization $\mathbf{M}_\perp(t) = M_0(\cos\omega_L t\,\hat{\mathbf{x}} + \sin\omega_L t\,\hat{\mathbf{y}})$ creates an oscillating magnetic flux $\Phi_B(t) \propto M_0\cos(\omega_L t)$ through a transverse pickup coil wrapped along $\hat{\mathbf{x}}$. Faraday's Law immediately converts silent microscopic precession into a measurable radio-frequency voltage:
  $$\mathcal{E}(t) = -N\frac{d\Phi_B}{dt} \propto N\,\omega_L\,M_0\sin(\omega_L t).$$
  Notice the factor of $\omega_L$ from $d/dt$: higher $B_0$ boosts **both** thermal polarization (Act 3) and Faraday pickup sensitivity!

---

## 5. Electromagnetic Waves & Special Relativity (`A2.6`, `A2.7`)

### Electromagnetic Wave Equation (`A2.6` — `L3` from `A2.3`)
In source-free vacuum ($\rho = 0, \mathbf{J} = \mathbf{0}$), taking the curl of Faraday's Law and using $\nabla\times(\nabla\times\mathbf{E}) = \nabla(\nabla\cdot\mathbf{E}) - \nabla^2\mathbf{E}$ together with Gauss ($\nabla\cdot\mathbf{E}=0$) and Ampère–Maxwell ($\nabla\times\mathbf{B} = \mu_0\varepsilon_0\partial_t\mathbf{E}$) gives:
$$\nabla^2\mathbf{E} - \mu_0\varepsilon_0\frac{\partial^2\mathbf{E}}{\partial t^2} = \mathbf{0}, \qquad \nabla^2\mathbf{B} - \mu_0\varepsilon_0\frac{\partial^2\mathbf{B}}{\partial t^2} = \mathbf{0}.$$
Both fields propagate as transverse waves ($\mathbf{k}\cdot\mathbf{E} = \mathbf{k}\cdot\mathbf{B} = 0$, $\mathbf{B} = \frac{1}{c}\hat{\mathbf{k}}\times\mathbf{E}$) at the universal speed
$$c := \frac{1}{\sqrt{\mu_0\varepsilon_0}} \approx 2.99792458 \times 10^8\text{ m/s}.$$

### The Galilean Contradiction & Special Relativity (`A2.7` — `L2` + `L3`)
Maxwell's equations predict a unique vacuum wave speed $c$ with **no reference to any medium or frame velocity**. Under Act 1's Galilean boost $\mathbf{r}' = \mathbf{r} - \mathbf{V}t$, wave speed would shift to $c \pm V$—falsified directly by Michelson–Morley interferometry and high-energy accelerator kinematics.

1. **Relativity Postulates (`L2`)**:
   - All physical laws (including Maxwell's equations) take identical form in every inertial frame.
   - The vacuum speed $c$ is invariant across all inertial frames.
2. **Lorentz Transformation (`L3` from `L2` + spacetime homogeneity/isotropy)**:
   For a boost at velocity $v$ along $x$, with $\beta := v/c$ and $\gamma_L := (1 - \beta^2)^{-1/2}$:
   $$x' = \gamma_L(x - vt), \qquad t' = \gamma_L\left(t - \frac{vx}{c^2}\right), \qquad y' = y, \qquad z' = z.$$
   Spacetime interval $ds^2 = c^2dt^2 - dx^2 - dy^2 - dz^2$ is invariant ($\mathrm{SO}^+(1,3)$).
3. **Unification of $\mathbf{E}$ and $\mathbf{B}$ (`L3`)**:
   A pure magnetic force on a charge moving parallel to a current-carrying wire in the lab frame becomes a pure **electrostatic** force in the charge's rest frame (due to Lorentz length contraction mismatching the moving electron vs. stationary ion line densities!). $\mathbf{E}$ and $\mathbf{B}$ are components of a single antisymmetric rank-2 tensor $F^{\mu\nu}$.
4. **Relativistic Energy–Momentum Relation (`L3` — Needed for Act 4 Electron Microscope!)**:
   $$\mathbf{p} = \gamma_L m\mathbf{v}, \qquad E = \gamma_L m c^2, \qquad E^2 = (pc)^2 + (m c^2)^2.$$
   For an electron accelerated through voltage $V = 200\text{ kV}$ in a TEM, $eV / (m_e c^2) \approx 0.391 \not\ll 1$, so Act 1's non-relativistic kinetic energy $p = \sqrt{2m_e eV}$ errs by $\sim 9\%$ in de Broglie wavelength!

---

## 6. Master Implication Audit (Act 2)

| Claim | Arrow | Exact Condition / Counterexample |
| :--- | :---: | :--- |
| Point charge moves in $\mathbf{B}(\mathbf{r}, t)$ $\longrightarrow$ Magnetic force does zero work ($\mathbf{F}_B\cdot\mathbf{v} = 0$) | **$\Rightarrow$ (`L3`)** | Exact from $(\mathbf{v}\times\mathbf{B})\cdot\mathbf{v} = 0$ for point charges. |
| Static $\mathbf{B}$ does zero work on point charges $\longrightarrow$ Static $\mathbf{B}$ exerts zero net force on a magnetic dipole | **$\not\Rightarrow$** | Counterexample: Inhomogeneous field exerts $\mathbf{F} = \nabla(\boldsymbol{\mu}\cdot\mathbf{B}) \ne \mathbf{0}$ (Stern–Gerlach!). |
| Uniform magnetic field $\mathbf{B}_0$ acts on dipole $\boldsymbol{\mu}$ $\longrightarrow$ Net translational force $\mathbf{F} \ne \mathbf{0}$ | **$\not\Rightarrow$** | Uniform $\mathbf{B}_0$ gives $\nabla(\boldsymbol{\mu}\cdot\mathbf{B}_0) = \mathbf{0}$; produces pure torque $\boldsymbol{\tau} = \boldsymbol{\mu}\times\mathbf{B}_0$ (precession only). |
| $\mathbf{E}$ field exists everywhere $\longrightarrow$ $\mathbf{E} = -\nabla\phi$ (conservative) | **$\not\Rightarrow$** | Counterexample: Faraday induction! Whenever $\partial\mathbf{B}/\partial t \ne \mathbf{0}$, $\nabla\times\mathbf{E} = -\partial_t\mathbf{B} \ne \mathbf{0}$, so $\oint \mathbf{E}\cdot d\boldsymbol{\ell} = -d\Phi_B/dt \ne 0$. |
| Constant $\mathbf{B}$ through stationary coil $\longrightarrow$ Induced EMF $\mathcal{E} \ne 0$ | **$\not\Rightarrow$** | $\mathcal{E} = -N\,d\Phi_B/dt = 0$ unless flux **changes** in time (via precessing $\mathbf{M}(t)$ or moving coil). |
| Moving charges interact via Lorentz force $\longrightarrow$ Weak Newton's 3rd Law ($\mathbf{F}_{12} = -\mathbf{F}_{21}$) holds | **$\not\Rightarrow$** | Counterexample: Two charges moving perpendicularly at the same instant experience non-cancelling magnetic forces; total momentum is conserved only when including EM field momentum $\varepsilon_0\int \mathbf{E}\times\mathbf{B}\,d^3r$. |

---

## 7. Socratic Probes (Act 2)

1. **Breaking Uniform-Field Precession**: Why does a Stern–Gerlach magnet need an *asymmetric* knife-edge pole face instead of flat parallel pole faces? What happens to the trajectory of a classical dipole beam inside a perfectly uniform $\mathbf{B}_0$?
2. **Faraday's Non-Conservative Loop**: Suppose a uniform magnetic field inside a long solenoid ramps linearly in time ($B(t) = \alpha t$). Two identical voltmeters connected to the *exact same two nodes* $A, B$ on opposite sides of the solenoid read **opposite signs** if their leads pass on opposite sides of the solenoid core. Explain why $\oint \mathbf{E}\cdot d\boldsymbol{\ell} \ne 0$ destroys a single-valued voltage $V(A) - V(B)$.
3. **Relativistic Velocity Check**: For a $200\text{ kV}$ electron microscope beam ($m_e c^2 = 511\text{ keV}$), compute $eV/(m_e c^2)$ and explain why Act 1's non-relativistic momentum $p = \sqrt{2m_e eV}$ violates the $v/c \ll 1$ boundary (`A1.4`).
