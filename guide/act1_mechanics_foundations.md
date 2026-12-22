# Act 1 — Classical Mechanics Foundations (Beat 1)

- **Status**: Beat 1 COMPLETE · Beat 2 NEXT
- **Prerequisites**: Act 0 (`A0.1`–`A0.7`: L1–L4 taxonomy, Buckingham $\Pi$, $L/\lambda$ vs. constitutive linearity, $\ell_c$, $\mathrm{Re}$).
- **Circularity Firewall (Strictly Forbidden as Premises)**: Energy, work, general 3D angular momentum (only planar lever torque $\tau = r_\perp F$ and rigid-rod inertia $I$ appear as operational previews in Cavendish, derived fully in Beat 2), Lagrangians, electromagnetic fields $\mathbf{E}, \mathbf{B}$, atomic/electronic explanations of normal force or friction, thermodynamic temperature $k_B T$ (external Act 2 / Act 5 noise-floor references in the Cavendish Error Budget are explicitly tagged as non-premise benchmarks).
- **Interactive Companion Lab**: [`experiments/cavendish-3d/`](../experiments/cavendish-3d/)

---

## 1. Operational Inertial Frames (`A1.1`, `A1.2`)

### Avoiding the Circularity Trap
Textbook presentations often state Newton's 1st Law as *"a body with no net force moves at constant velocity"*, while defining force via $\mathbf{F} = m\mathbf{a}$. Taken together, those two sentences collapse into a tautology: *"a body with $\mathbf{a} = \mathbf{0}$ has $\mathbf{a} = \mathbf{0}$."*

To break circularity, we separate **spatial isolation** (an operational lab procedure) from **frame classification** (`L1`) and **existence of inertial frames** (`L2`):

1. **Operational Isolation Protocol (`L1`)**:
   Take a mechanically neutral test puck/particle. Systematically increase its separation $R$ from all surrounding macroscopic matter (walls, magnets, massive bodies) and place it on a low-friction horizontal air table or inside a drop-tower vacuum capsule. Measure its coordinate acceleration $\mathbf{a}(\mathbf{r}, \mathbf{v})$ as a function of position $\mathbf{r}$ and launch velocity $\mathbf{v}$ across the laboratory.
2. **Operational Inertial Frame (`A1.1` — `L1`)**:
   A coordinate frame $\mathcal{S}$ is **operationally inertial** over a spacetime region if every mechanically isolated free test particle satisfies $\mathbf{a}_{\mathcal{S}}(\mathbf{r}, \mathbf{v}) = \mathbf{0}$ **independently of its position $\mathbf{r}$, launch velocity $\mathbf{v}$, and material composition**.
3. **Lab Test Distinguishing an Inertial Room from a Rotating Room**:
   Place a low-friction puck inside a windowless room rotating at constant angular rate $\boldsymbol{\omega}$:
   - Released from rest at radius $\mathbf{r} \ne \mathbf{0}$ from the rotation axis, the free puck accelerates radially outward: $\mathbf{a}_{\text{centrifugal}} = -\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r})$.
   - Launched through the rotation axis ($\mathbf{r} = \mathbf{0}$) with velocity $\mathbf{v}$, it curves sideways perpendicular to $\mathbf{v}$: $\mathbf{a}_{\text{Coriolis}} = -2\boldsymbol{\omega}\times\mathbf{v}$.
   - Crucially, **both** deflections are independent of the puck's material/mass and vanish in a single frame rotated at $-\boldsymbol{\omega}$ (also detectable in a constrained gravitational setting via a Foucault pendulum's precession, though the free-puck protocol requires no gravity or string constraint).
4. **Newton's 1st Law (`A1.2` — `L2` Empirical Postulate)**:
   There exists a non-empty equivalence class of local inertial frames $\mathcal{S}$—related to one another by constant-velocity Galilean boosts $\mathbf{r}' = \mathbf{r} - \mathbf{V}t$, static rigid rotations ($\dot{R} = 0$), and space/time translations—in which all isolated free test particles exhibit $\mathbf{a} = \mathbf{0}$.
   - *Falsifiability*: If two isolated particles released side by side accelerated in unreproducible directions, or if removing a uniform frame acceleration/rotation still left composition-independent velocity-dependent deflections, `A1.2` would be falsified.

---

## 2. Zero-Circularity Mass Calibration & Operational Force (`A1.3`–`A1.6`)

Once an inertial frame $\mathcal{S}$ is operationally established (`A1.2`), we calibrate **inertial mass** without ever invoking force, weight, or a spring scale:

### Mach's Operational Mass Calibration (`A1.3` — `L1` + `A1.4` — `L2`)
1. **Protocol (`A1.3` — `L1`)**:
   Take two bodies $1$ and $2$ isolated from external influences (e.g., two gliders on a leveled air track in an inertial frame) and let them interact solely with each other (compressed light spring released between them, elastic collision, or mutual attraction). Measure their instantaneous accelerations $\mathbf{a}_1(t)$ and $\mathbf{a}_2(t)$. Whenever $\mathbf{a}_1$ and $\mathbf{a}_2$ are nonzero and antiparallel along the unit interaction axis $\hat{\mathbf{u}}$ ($\hat{\mathbf{a}}_1 = -\hat{\mathbf{a}}_2$), define the positive **inertial mass ratio** of body $2$ to body $1$ by:
   $$\frac{m_2}{m_1} := +\frac{\|\mathbf{a}_1\|}{\|\mathbf{a}_2\|} = -\frac{\mathbf{a}_1\cdot\hat{\mathbf{u}}}{\mathbf{a}_2\cdot\hat{\mathbf{u}}} \qquad \Longleftrightarrow \qquad \mathbf{a}_2 = -\frac{m_1}{m_2}\mathbf{a}_1.$$
   Assign $m_0 := 1\text{ kg}$ to a chosen reference artifact to fix the unit scale.
2. **Mach's Empirical Postulates (`A1.4` — `L2`)**:
   This protocol yields an intrinsic scalar property of matter **only because** nature obeys four falsifiable empirical regularities (in the non-relativistic regime $v/c \ll 1$):
   - **Antiparallelism**: For isolated two-body mechanical interactions, $\mathbf{a}_1$ and $\mathbf{a}_2$ are collinear and oppositely directed along the line joining the centers (generalized to field + particle momentum conservation in Act 2).
   - **Mechanism Invariance**: The ratio $m_2/m_1$ measured via a compressed spring equals the ratio measured via an elastic collision or gravitational attraction.
   - **Transitivity**: Measuring $(1,2)$ and $(2,3)$ predicts $(1,3)$: $m_{13} = m_{12}\,m_{23}$.
   - **Additivity**: Joining bodies $1$ and $2$ rigidly yields $m_{1+2} = m_1 + m_2$.

### Operational Net Force & Predictive Force Laws (`A1.5` — `L1` + `A1.6` — `L2`/`L3`)
- **Net Force (`A1.5` — `L1`)**: For a constant-mass body calibrated via `A1.3`, define its net force in an inertial frame as
  $$\mathbf{F}_{\text{net}} := m\mathbf{a}.$$
  By itself, $\mathbf{F}_{\text{net}} := m\mathbf{a}$ is an **L1 definition** (not yet falsifiable).
- **Newton's 2nd & 3rd Laws (`A1.6`)**:
  - **L2 (Empirical Force Predictability & Superposition)**: $\mathbf{F}_{\text{net}}$ for a body in a given environment equals a reproducible function $\mathbf{F}(\mathbf{r}, \mathbf{v}, t)$ of kinematic state that predicts $\mathbf{a}$ in *new* configurations, and independent environments superpose linearly: $\mathbf{F}_{\text{net}} = \sum_j \mathbf{F}_j$.
  - **L3 (Two-Body Weak Action–Reaction)**: For an isolated pair, `A1.3` + `A1.4` + `A1.5` imply deductively $m_1\mathbf{a}_1 = -m_2\mathbf{a}_2 \implies \mathbf{F}_{12} = -\mathbf{F}_{21}$.
  - **L2 (Multi-Body & Strong Action–Reaction)**: Extending $\mathbf{F}_{ij} = -\mathbf{F}_{ji}$ to pairwise decompositions for $N \ge 3$ bodies, and requiring central alignment $\mathbf{F}_{ij} \parallel (\mathbf{r}_i - \mathbf{r}_j)$ (**Strong Newton's 3rd Law**), are independent falsifiable **L2** postulates (audited rigorously in Beat 2).

---

## 3. Classical Force-Law Inventory & Non-Circular Lab Tests

Every classical force law below is separated by epistemic layer (`L1`–`L4`), paired with a **non-circular experimental test** and an explicit **dimensionless validity boundary**.

| Force Law | Equation | Layer | Dimensionless Validity Boundary | Non-Circular Lab Test |
| :--- | :--- | :---: | :--- | :--- |
| **Universal Gravitation** | $\mathbf{F}_{12} = -G\dfrac{m_1 m_2}{r^2}\hat{\mathbf{r}}_{12}$ | **L2** | Weak field $\dfrac{GM}{rc^2} \ll 1$, slow motion $v/c \ll 1$ | Cavendish torsion balance: $T_A$ self-calibration + non-circular $1/r^2$ exponent fit; Eötvös/free-fall test of $m_g = m_i$. |
| **Hooke's Law (Spring)** | $F_s = -k x$ | **L4** | Elastic strain $\epsilon = |x|/L_0 \ll \epsilon_{\text{yield}}$; dynamic adds $m_s/m \ll 1$, $\dot{x}/c_{\text{sound}} \ll 1$, zero hysteresis | **Static calibration** of $k_{\text{stat}}$ via calibrated masses $\to$ **dynamic prediction** $\omega = \sqrt{k_{\text{stat}}/m}$ tested on free oscillation. |
| **Ideal Frictionless Constraints ($N, T$)** | $g(\mathbf{r}, t) = 0$ & zero shear $\implies \mathbf{F}_c = \lambda \nabla g$ | **L4 / L3** | Elastic deflection $\delta/L \ll 1$; below yield/buckling; zero tangential friction; unilateral $N \ge 0$, $T \ge 0$ | Load-cell measurement on frictionless incline ($N = mg\cos\theta$), accelerating lift ($N = m(g+a)$), and bottom of curved dip ($N = mg + mv^2/R$). |
| **Amontons Dry Friction** | $f_s \le \mu_s N$, $f_k = \mu_k N$ | **L4** | Dry macroscopic contacts; pressure below bulk plastic seizure; above molecular adhesion / capillary regime | Inclined-plane slip angle ($\tan\theta_c = \mu_s$) vs. constant-velocity tow test ($\mu_k$) across varying nominal area $A$ and normal load $N$. |
| **Stokes Linear Drag** | $\mathbf{F}_d = -6\pi\eta R \mathbf{v}$ | **L4** | $\mathrm{Re} = \dfrac{\rho v (2R)}{\eta} \ll 1$; unbounded Newtonian fluid; rigid sphere | Drop calibrated spheres of varying radius $R$ in glycerol: verify terminal speed $v_t \propto R^2$ and exponential relaxation $\tau = m/(6\pi\eta R)$. |
| **Quadratic Inertial Drag** | $\mathbf{F}_d = -\frac{1}{2}C_d \rho A \|\mathbf{v}\|\mathbf{v}$ | **L4** | $10^3 \lesssim \mathrm{Re} \lesssim 2\times 10^5$ (subcritical plateau); $\mathrm{Ma} = v/c_s \ll 1$ | Drop/wind-tunnel test of spheres/coffee-filters of identical geometry and stacked mass $n m$: verify $v_t \propto \sqrt{n}$ ($F_d \propto v^2$). |

### Key Epistemic Notes on Each Force Law

1. **Gravity & Equivalence of $m_i$ and $m_g$ (`A1.7` — `L2`)**:
   In $\mathbf{F}_g = -G m_{g,1} m_{g,2} \hat{\mathbf{r}}/r^2$, the coupling charge $m_g$ (gravitational mass) is logically distinct from Mach's inertial mass $m_i$. Observing in a vacuum drop tower (or pendulum/Eötvös torsion balance) that bodies of different materials (lead, aluminum, glass) share the identical free-fall acceleration $a = (m_g/m_i)g$ proves empirically (`L2`) that $m_g / m_i = \text{const}$ (set to $1$ by choice of $G$).

2. **Hooke's Law — Static vs. Dynamic Non-Circularity (`A1.8` — `L4`)**:
   - *Step 1 (Static)*: Hang Mach-calibrated masses $m$ in a verified uniform local $g$ field to measure static equilibrium extension $x(m)$. Fit $F_{\text{stat}} = -k_{\text{stat}} x$ within $\epsilon \ll \epsilon_y$.
   - *Step 2 (Dynamic)*: Displace mass $m$ horizontally on an air track attached to the same spring and measure free angular frequency $\omega_{\text{meas}}$.
   - *Why non-circular*: The static protocol never measures acceleration; the dynamic protocol predicts $\omega_{\text{pred}} = \sqrt{k_{\text{stat}}/m}$ (`L3` from `A1.5` + `A1.8` assuming $m_s/m \ll 1$, $\dot{x}/c_{\text{sound}} \ll 1$, zero hysteresis, and zero damping). Agreement verifies rate-independence of $k$ (and, across distinct materials weighted in a single universal $g$, confirms $m_g = m_i$).

3. **Ideal Frictionless Constraints ($N, T$) Are Not Constitutive Formulas (`A1.9` — `L4` + `L3`)**:
   - **L4 (Ideal Constraint Model)**: A rigid, frictionless surface or taut inextensible string enforces $g(\mathbf{r}, t) = 0$ with zero tangential reaction ($\mathbf{F}_c \parallel \nabla g \implies \mathbf{F}_c = \lambda\nabla g$), valid while elastic deformation $\delta/L \ll 1$ and unilateral contact ($N \ge 0$, $T \ge 0$) holds.
   - **L3 (Multiplier Solve)**: Differentiating $g(\mathbf{r}(t), t) = 0$ twice fixes $\mathbf{a}\cdot\nabla g$, which solves $\lambda$ uniquely from $m\mathbf{a} = \mathbf{F}_{\text{applied}} + \lambda\nabla g$. Note that $g(\mathbf{r}, t) = 0$ *alone* does **not** imply $\mathbf{F}_c = \lambda\nabla g$ (a rough surface violates $\mathbf{F}_c \parallel \nabla g$ via tangential friction).

4. **Amontons–Coulomb Dry Friction (`A1.10` — `L4`)**:
   - Static friction is an **inequality** $f_s \le \mu_s N$ (a unilateral tangential constraint up to the slip threshold); only at impending slip does $f_s = \mu_s N$ hold.
   - Kinetic friction $f_k = \mu_k N$ is empirically independent of apparent contact area $A_{\text{nom}}$ and sliding speed over a moderate band because rough solids touch at load-bearing asperities whose real contact area scales as $N / \sigma_{\text{yield}}$.
   - Failure regimes: soft elastomers/adhesives (nonzero adhesion at $N=0$), lubricated bearings, ultra-high load plastic seizure.

5. **Fluid Drag & Terminal Velocity Theorems (`A1.11` — `L4` drag + `L3` steady-state balance)**:
   Under steady-state fall ($\mathbf{a} = \mathbf{0}$) of a fully submerged sphere ($\mathrm{Bo} \gg 1$, buoyant lift $\frac{4}{3}\pi R^3 \rho_f g$ from hydrostatic pressure gradient):
   - At $\mathrm{Re} \ll 1$, linear Stokes drag $F_d = 6\pi\eta R v$ yields (`L3`):
     $$v_{t,\text{Stokes}} = \frac{2(\rho_s - \rho_f) g R^2}{9\eta} \propto R^2.$$
   - At $10^3 \lesssim \mathrm{Re} \lesssim 2\times 10^5$, quadratic wake drag $F_d = \frac{1}{2}C_d \rho_f (\pi R^2) v^2$ yields (`L3`):
     $$v_{t,\text{quad}} = \sqrt{\frac{8(\rho_s - \rho_f) g R}{3 C_d \rho_f}} \propto \sqrt{R}.$$
   Measuring the log-log scaling of $v_t$ vs. $R$ (slope $2$ vs. slope $1/2$) operationally separates the two regimes without circularity.

---

## 4. Cavendish Torsion Balance: Resolution & Quantitative Error Budget (`A1.12`)

Measuring the gravitational attraction between laboratory-scale masses requires detecting nanonewton horizontal forces ($F_{\text{sig}} = 1.77\text{ nN}$ per sphere, or $2F_{\text{sig}} = 3.55\text{ nN}$ total) against Earth's vertical weight ($mg = 0.376\text{ N}$ per sphere, $2mg = 0.751\text{ N}$ total)—a raw force ratio of $mg / F_{\text{sig}} \approx 2.12 \times 10^8$ (and torque-scale ratio $2mgL / \tau_{\text{sig}} = 2.25 \times 10^8$).

### 4.1 Apparatus Geometry (PASCO AP-8215A / Leybold-Class Tabletop Reference)
*(All values below match the interactive RK4 simulator in [`experiments/cavendish-3d/`](../experiments/cavendish-3d/).)*

- **Suspended dumbbell**: Two tungsten test spheres ($m = 0.0383\text{ kg}$, $R_m = 7.80\text{ mm}$) at beam half-length $L = 0.0500\text{ m}$ on a thin aluminum crossbar ($m_{\text{rod}} = 4.20\text{ g}$).
  - Ideal point-mass inertia: $2mL^2 = 1.9150 \times 10^{-4}\text{ kg}\cdot\text{m}^2$.
  - Rod + finite-sphere parallel-axis corrections: $I_{\text{rod}} = \frac{1}{3}m_{\text{rod}}L^2 = 3.500\times 10^{-6}\text{ kg}\cdot\text{m}^2$ ($+1.83\%$), $I_{\text{sph}} = 2\times\frac{2}{5}mR_m^2 = 1.865\times 10^{-6}\text{ kg}\cdot\text{m}^2$ ($+0.97\%$).
  - Total inertia: $I = 2mL^2\eta_I = 1.9687 \times 10^{-4}\text{ kg}\cdot\text{m}^2$ with $\eta_I = 1.02802$.
- **Torsion fiber**: Vertical BeCu ribbon with torsion constant $\kappa = 2.160 \times 10^{-8}\text{ N}\cdot\text{m/rad}$, yielding source-removed free period $T_0 = 2\pi\sqrt{I/\kappa} = 599.84\text{ s}$ ($\approx 10.0\text{ min}$) and air squeeze-film damping ratio $\zeta = 0.045$ ($Q \approx 11.1$).
- **Source spheres**: Two lead spheres ($M = 1.500\text{ kg}$, $R_M = 31.61\text{ mm}$) mounted on a concentric swivel boom of radius $R_b = \sqrt{L^2 + r_0^2} = 68.28\text{ mm}$ for nominal separation $r_0 = 46.5\text{ mm}$, swinging between Position $+A$ ($\phi_A = \arctan(r_0/L) = 42.92^\circ$), Neutral ($\phi_0 = 90^\circ$), and Position $-B$ ($\phi_B = 137.08^\circ$).
- **Optical lever**: Front-surface mirror on the torsion axis reflecting a $632.8\text{ nm}$ laser onto a graduated screen at distance $D = 5.00\text{ m}$.

### 4.2 Four Architectural Principles & Auxiliary Premises (`A1.12` — `L3`)

Explicit auxiliary assumptions required for the `L3` derivation of $G$:
1. **Newton's Shell Theorem** (`L3` from `A1.7`: uniform spherical shells attract exterior points as point masses at their centers).
2. **Equivalence Principle** (`A1.7` — `L2`: $m_g = m_i$, needed to cancel suspended mass $m$).
3. **Strong Newton's 3rd Law** for internal rigid-dumbbell forces (justifying rigid-body inertia $I = 2mL^2\eta_I$, proved formally in Beat 2).
4. **Rate-Independent Linear Torsion Constant** (`L4`: $\kappa_{\text{stat}} = \kappa_{\text{dyn}}$ for $\theta \ll \theta_y$) and light viscous damping ($\zeta \ll 1$).
5. **Law of Reflection** (optical premise yielding $2\theta$ beam rotation) and small-angle truncation $\mathcal{O}(\theta^2)$.
6. **Negligible gravitational torque on the aluminum crossbar** ($m_{\text{rod}} \ll 2m$, and symmetrically distributed near the axis).

Given these premises:

1. **Orthogonal Rejection of Earth's Gravity**:
   Earth's downward pull $2mg$ is carried entirely by vertical axial tension in the torsion ribbon, strictly orthogonal to the horizontal azimuthal rotation coordinate $\theta$. Comparing torque scales, $2mgL = 3.76\times 10^{-2}\text{ N}\cdot\text{m}$ vs. $\tau_{\text{sig}} = 1.67\times 10^{-10}\text{ N}\cdot\text{m}$ yields a raw rejection ratio of **$2.25 \times 10^8$ ($167\text{ dB}$)** (rising past $10^{12}$ after $+A/-B$ reversal cancels static tilt offsets).

2. **Optical Lever $2\theta$ Angular Amplification (`L3` from Law of Reflection)**:
   Rotating the mirror by $\theta$ rotates its normal by $\theta$, turning the reflected ray by **$2\theta$**. On a flat screen at distance $D$:
   $$s(\theta) = D \tan(2\theta) \approx 2 D \theta \qquad (\theta \ll 1).$$
   For $\theta_{\text{eq}} = 7.740\text{ mrad}$ and $D = 5.00\text{ m}$, a full $+A \leftrightarrow -B$ reversal shifts the spot by $\Delta s = 4 D \theta_{\text{eq}} = 154.8\text{ mm}$.

3. **Exact Gravitational Torque & Far-Sphere Cross-Pull (`L3`)**:
   With relative boom angle $\alpha \equiv \phi - \theta$, Newton's Shell Theorem and $180^\circ$ inversion symmetry give:
   $$\tau_{\text{grav}}(\theta, \phi) = 2 G M m L R_b \sin(\phi - \theta)\left[\frac{1}{d_{\text{near}}(\phi-\theta)^3} - \frac{1}{d_{\text{far}}(\phi-\theta)^3}\right]$$
   where $d_{\text{near/far}}(\alpha) = \sqrt{R_b^2 + L^2 \mp 2 R_b L \cos\alpha}$. At $\theta = 0, \phi = \phi_A$:
   $$\tau_{\text{grav}}(0, \phi_A) = \frac{2 G M m L}{r_0^2}(1 - \beta), \qquad \beta := \left(1 + \frac{4L^2}{r_0^2}\right)^{-3/2} = 0.0750\ (7.50\%).$$

4. **Self-Calibration via Period $T_A$ Cancelling Both $\kappa$ and Primary $m$ (`L3`) & Differential $+A/-B$ Reversal**:
   - Differential deflection $\Delta\theta := (\theta_{+A} - \theta_{-B})/2 = \Delta s / (4D)$ cancels any static zero-offset $\theta_0$ identically (and a symmetric $A\text{-}B\text{-}A$ sequence cancels linear drift $\dot{\theta}_d t$).
   - Because gravitational torque increases slightly as $m$ deflects toward $M$ ($\partial\tau_{\text{grav}}/\partial\theta = k_g > 0$, with $k_g/\kappa = 1.87\%$), the **in-position** undamped period $T_A = 2\pi\sqrt{I/(\kappa - k_g)} = 605.52\text{ s}$ is $+0.95\%$ longer than the **source-removed** free period $T_0 = 2\pi\sqrt{I/\kappa} = 599.84\text{ s}$. *(Subtlety: leaving the lead spheres mounted at Neutral $\phi_0 = 90^\circ$ still leaves a smaller destabilizing gradient $k_{g,0}/\kappa = 0.57\%$, lengthening $T_{\text{neutral}}$ to $602.2\text{ s}$!)*
   - Substituting $\kappa - k_g = 4\pi^2 I / T_A^2$ and $I = 2mL^2\eta_I$ into $(\kappa - k_g)\Delta\theta = \frac{2GMmL}{r_0^2}(1-\beta)$ cancels **both** $\kappa$ and the primary factor $2mL$ (leaving $m$ only inside the $1.8\%$ rod ratio $m_{\text{rod}}/(6m)$):
     $$G = \frac{4\pi^2 L r_0^2\,\Delta\theta}{M T_A^2}\cdot\frac{\eta_I}{1 - \beta} = \frac{\pi^2 L r_0^2\,\Delta s}{M D T_A^2}\cdot\frac{1 + \frac{m_{\text{rod}}}{6m} + \frac{2}{5}\left(\frac{R_m}{L}\right)^2}{1 - \left(1 + \frac{4L^2}{r_0^2}\right)^{-3/2}}.$$
   - *(If calibrating from the source-removed free period $T_0$ instead of $T_A$, multiply by the exact dimensionless geometry ratio $\tau_{\text{grav}}(0, \phi_A)/\tau_{\text{grav}}(\Delta\theta, \phi_A) = 1 - k_g/\kappa + \mathcal{O}(\Delta\theta^2)$, which cancels $G$ and $m$ identically; using the crude single-pair approximation $r_{\text{eff}} = r_0 - L\Delta\theta$ alone would omit the cross-pull gradient and leave a $+0.24\%$ residual.)*

5. **Non-Circular $1/r^2$ Lab Proof (Avoiding the $\beta_{-2}$ Circularity Trap)**:
   For a general power-law central force $F(d) \propto d^p$, the opposite-sphere cross-pull factor depends on the **unknown** exponent $p$:
   $$\beta_p(r) = \left(1 + \frac{4L^2}{r^2}\right)^{(p-1)/2}, \qquad \Delta\theta(r) \approx A\, r^p \big[1 - \beta_p(r)\big].$$
   - At large $r = 120\text{ mm}$ ($> 2L = 100\text{ mm}$), $\beta_{-2}(r)$ grows from $7.5\%$ to $45.3\%$, so a naive raw log-log regression of $\ln|\Delta\theta|$ vs. $\ln r$ over $[46.5, 120]\text{ mm}$ yields a strongly biased apparent slope of $\approx -2.57$.
   - Dividing by $1 - \beta_{-2}(r)$ and checking slope $= -2.00$ is a valid **null-hypothesis consistency check** of $p = -2$, *not* an assumption-free derivation (because $\beta_{-2}$ already plugs in $p = -2$).
   - **Genuinely non-circular test**: Perform a 2-parameter nonlinear regression over $(A, p)$ fitting $\Delta\theta(r) = A\,r^p[1 - (1 + 4L^2/r^2)^{(p-1)/2}]$ (implemented directly in `experiments/cavendish-3d/`), which recovers $p = -2.000$ without pre-assuming $p = -2$.

### 4.3 Quantitative Error Budget

Reference signal torque: $\tau_{\text{sig}} = 1.672 \times 10^{-10}\text{ N}\cdot\text{m}$ ($F_{\text{sig}} = 1.773\text{ nN}$ per sphere).

| Confounding / Error Source | Raw Scale / Torque | Uncorrected Error in $G$ | Mitigation & Residual Error |
| :--- | :--- | :--- | :--- |
| **Orthogonal Earth gravity** | $2mgL = 3.76\times 10^{-2}\text{ N}\cdot\text{m}$ ($2.25\times 10^8\times$ signal) | Tilt offset if leveled poorly | Vertical fiber suspension + $+A/-B$ reversal $\implies < 0.01\%$ |
| **Far-sphere cross-pull ($\beta$)** | $-1.33\times 10^{-11}\text{ N}\cdot\text{m}$ | $-7.50\%$ | Analytic $(1-\beta)^{-1}$ correction $\implies < 0.05\%$ |
| **Finite rod + sphere inertia ($\eta_I$)** | $\eta_I = 1.02802$ | $1/\eta_I - 1 = -2.73\%$ | Explicit $\eta_I$ factor $\implies < 0.1\%$ |
| **Gravitational gradient ($k_g/\kappa$)** | $+3.12\times 10^{-12}\text{ N}\cdot\text{m}$ | $+1.87\%$ (if using source-removed $T_0$ without gradient factor) | Use in-position $T_A$ (or exact $\tau(0)/\tau(\Delta\theta)$ ratio) $\implies 0.02\%$ |
| **Neutral-mount period shift ($k_{g,0}/\kappa$)** | $1.24\times 10^{-10}\text{ N}\cdot\text{m/rad}$ | $-0.57\%$ (if treating $\phi=90^\circ$ as source-removed $T_0$) | Use in-position $T_A$ or physically remove source spheres $\implies < 0.01\%$ |
| **Separation metrology ($\delta r_0 = \pm 0.5\text{ mm}$)** | Eqv. $\pm 3.6\times 10^{-12}\text{ N}\cdot\text{m}$ | $\pm 2.15\%$ ($2\delta r_0 / r_0$) | Caliper / jig alignment to $\pm 0.1\text{ mm} \implies \pm 0.43\%$ |
| **Zero-point drift** ($\sim 0.1\text{ mrad/hr}$) | $1\text{–}2\times 10^{-12}\text{ N}\cdot\text{m}$ | $0.6\text{–}1.3\%$ (one-sided) | $+A/-B$ (and $A\text{-}B\text{-}A$) reversal $\implies 0.1\text{–}0.2\%$ |
| **Air convection / thermal drafts** | $2.7\times 10^{-11}\text{ N}\cdot\text{m}$ at $\Delta T = 0.1\text{ K}$ | Up to $\pm 15\%$ | Sealed Al/glass draft enclosure + thermal soak $\implies \mathbf{0.6\text{–}3\%}$ *(dominant tabletop noise)* |
| **Electrostatic stray charge** *(external Act 2 reference)* | $7\times 10^{-10}\text{ N}\cdot\text{m}$ ($q=10\text{ pC}$) | $> 400\%$ if ungrounded | Grounded Faraday case, grounded ribbon, conductive ITO glass $\implies < 0.01\%$ |
| **Seismic floor vibration** ($1\text{ Hz}$) | $10^{-13}\text{–}10^{-12}\text{ N}\cdot\text{m}$ | $0.1\text{–}0.6\%$ | Low $f_0 = 1.67\text{ mHz}$ gives $-111\text{ dB}$ mechanical low-pass rejection at $1\text{ Hz} \implies < 0.2\%$ |
| **Damped vs. undamped period ($\zeta = 0.045$)** | Eqv. $-3.4\times 10^{-13}\text{ N}\cdot\text{m}$ | $-0.20\%$ | Recover $T = T_d\sqrt{1-\zeta^2}$ from log decrement $\implies < 0.01\%$ |
| **Thermal Brownian limit** *(external Act 5 reference, $300\text{ K}$)* | $\tau_{\text{th,rms}} = \sqrt{\kappa k_B T} = 9.46\times 10^{-15}\text{ N}\cdot\text{m}$ | $\theta_{\text{th,rms}} = 0.438\ \mu\text{rad}$ ($57\text{ ppm}$) | Fundamental statistical floor (far below tabletop convection) |

---

## 5. Master Implication Audit (Act 1, Beat 1)

| Claim | Arrow | Exact Condition / Counterexample |
| :--- | :---: | :--- |
| One particle has $\mathbf{a} = \mathbf{0}$ $\longrightarrow$ Frame is inertial | **$\not\Rightarrow$** | Counterexample: Particle resting at the axis of a rotating turntable, or held still by static friction. Must verify $\mathbf{a}=\mathbf{0}$ for **free** particles across positions and velocities. |
| Mach protocol gives $m_2/m_1 = +\|\mathbf{a}_1\|/\|\mathbf{a}_2\|$ for one pair $\longrightarrow$ Mass is a universal scalar | **$\not\Rightarrow$** | Requires `L2` empirical postulates: mechanism invariance, transitivity ($m_{13}=m_{12}m_{23}$), and additivity. |
| $\mathbf{F}_{\text{net}} := m\mathbf{a}$ $\longrightarrow$ Falsifiable law of nature | **$\not\Rightarrow$** | Alone, it is an `L1` definition. Falsifiability enters only when paired with `L2` state-dependent force laws and vector superposition. |
| Static Hooke linearity ($F=-kx$) $\longrightarrow$ Dynamic frequency $\omega = \sqrt{k/m}$ | **$\not\Rightarrow$** | Fails if $m_s/m \not\ll 1$ ($\omega \to \sqrt{k/(m+m_s/3)}$), $\dot{x}/c_{\text{sound}} \not\ll 1$, or viscoelastic hysteresis exists. |
| Kinematic constraint $g(\mathbf{r},t)=0$ $\longrightarrow \mathbf{F}_c = \lambda\nabla g$ | **$\not\Rightarrow$** | Counterexample: Rough inclined plane adds tangential friction $\mathbf{f} \perp \nabla g$. Requires **frictionless** constraint (`L4`). |
| Block rests on a surface $\longrightarrow N = mg$ | **$\not\Rightarrow$** | Counterexample: Incline ($N=mg\cos\theta$), accelerating lift ($N=m(g+a)$), bottom of curved dip ($N=mg+mv^2/R$). $N$ is a constraint multiplier, not a constitutive formula. |
| Stationary block on rough table $\longrightarrow f_s = \mu_s N$ | **$\not\Rightarrow$** | Counterexample: Zero horizontal pull $\implies f_s = 0 < \mu_s N$. Amontons static friction is an inequality $f_s \le \mu_s N$. |
| Differential Cavendish $+A/-B$ measurement $\Delta\theta$ paired with in-position period $T_A$ $\longrightarrow$ Cancels unknown $\kappa$, $k_g$, $\theta_0$, and primary $m$ | **$\Rightarrow$ (`L3`)** | Conditional on Shell Theorem, $m_g = m_i$, $\kappa_{\text{stat}}=\kappa_{\text{dyn}}$, $\zeta \ll 1$, and explicit finite-geometry factors $\eta_I, \beta$ (Note: $+A/-B$ alone without $T_A$ cancels only static zero-offset $\theta_0$). |

---

## 6. Socratic Probes (Act 1, Beat 1)

1. **Breaking Equivalence ($m_g \ne m_i$)**: Suppose a hypothetical material "X" had $m_g / m_i = 1.10$ while tungsten had $1.00$. In the Cavendish balance, which of the two masses ($M$ or $m$) would you need to replace with material X to make $G$ read $10\%$ too high—or does replacing *either* shift $\hat{G}$ identically? (Trace how $m_i$ enters $T_A$ vs. how $m_g$ enters $\tau_{\text{grav}}$!)
2. **Non-Circular $1/r^2$ Calibration**: Why does dividing $\Delta\theta(r)$ by $1 - (1 + 4L^2/r^2)^{-3/2}$ fail as an assumption-free proof of $p = -2$, and how does the 2-parameter model $\Delta\theta(r) = A r^p[1 - (1 + 4L^2/r^2)^{(p-1)/2}]$ resolve the circularity?
3. **Neutral-Position Subtlety**: In `experiments/cavendish-3d/`, switching the lead spheres to Neutral ($\phi_0 = 90^\circ$) zeroes $\tau_{\text{grav}}$ at $\theta = 0$, yet the measured oscillation period is still $+0.29\%$ longer than the true mass-removed free period $T_0$. Explain the physical sign of this shift without solving the full ODE.

---

## 7. Transition to Act 1, Beat 2 (Next)

Notice a structural gap already visible inside the Cavendish balance: the two lead spheres exert equal and opposite forces ($\mathbf{F}_1 + \mathbf{F}_2 = \mathbf{0}$, so center-of-mass acceleration is zero), yet the dumbbell **rotates** because the force couple produces a nonzero torque $\tau = 2 L F_\perp \ne 0$.

In **Act 1, Beat 2**, we formalize:
1. Work-Energy Theorem (`L3`), conservative vector fields, and Mechanical Energy conservation.
2. Angular Momentum $\mathbf{L} = \mathbf{r}\times\mathbf{p}$, Torque $\boldsymbol{\tau} = d\mathbf{L}/dt$, and why internal angular-momentum conservation requires **strong** (central) Newton's 3rd Law.
3. Rigid-body inertia tensors and **Gyroscopic Precession** ($\boldsymbol{\tau} = \boldsymbol{\Omega}_p \times \mathbf{L}$) — the exact classical Lie-algebraic root of NMR Larmor precession.
4. Generalized coordinates, Euler–Lagrange equations, and **Noether's Theorem** linking continuous symmetries directly to conservation laws.
