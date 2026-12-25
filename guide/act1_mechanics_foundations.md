# Act 1 — Beat 1: Operational Mechanics & The Cavendish Balance

Classical mechanics is often taught in a closed circle: *"force is what accelerates mass, mass is what resists force, and an inertial frame is where free bodies experience no force."* In this chapter we break every loop—defining inertial frames, mass, and force by concrete laboratory protocols—and then reverse-engineer one of the cleanest metrology instruments ever built: the **Cavendish torsion balance**.

---

## 1. Operational Inertial Frames (Without Mentioning Force)

Suppose you wake up inside a windowless laboratory with a flat air table and a supply of pucks made of aluminum, wood, and plastic. How do you test whether your room is stationary (inertial) or quietly spinning on a turntable—without ever using the word *"force"*?

1. **Isolation Test (`L1`):** Clear nearby magnets, charged plates, and heavy objects away from the table until further widening the room produces no change in a puck's motion.
2. **Release from rest at various positions $\mathbf{r}$:** In a rotating room (angular rate $\boldsymbol{\omega}$), every puck accelerates radially outward by $-\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\mathbf{r})$—with the **exact same acceleration regardless of material**.
3. **Launch across the center ($\mathbf{r} = \mathbf{0}$) at speed $\mathbf{v}$:** Even at the exact rotation axis where centrifugal acceleration vanishes, a launched puck curves sideways by $-2\boldsymbol{\omega}\times\mathbf{v}$ (Coriolis deflection), again independently of material.

This gives us a clean, non-circular split between definition and empirical law:

> **Operational Definition (`A1.1` — `L1`, Inertial Frame):**  
> A reference frame $\mathcal{S}$ is **inertial** over a region if every mechanically isolated free test particle satisfies $\mathbf{a}_{\mathcal{S}}(\mathbf{r}, \mathbf{v}) = \mathbf{0}$ for all positions $\mathbf{r}$, launch velocities $\mathbf{v}$, and materials.

> **Empirical Postulate (`A1.2` — `L2`, Newton's 1st Law):**  
> There exists a non-empty family of local inertial frames—related by constant-velocity boosts $\mathbf{r}' = \mathbf{r} - \mathbf{V}t$, static rotations ($\dot{R} = 0$), and space/time translations—in which isolated free particles have $\mathbf{a} = \mathbf{0}$.

*Implication check:* Seeing $\mathbf{a} = \mathbf{0}$ for **one** stationary puck $\not\Rightarrow$ the frame is inertial (counterexample: a puck sitting at the exact rotation axis, or held still by table friction). You must test **free** particles across both positions and velocities.

---

## 2. Zero-Circularity Mass Calibration & Operational Force

Now that we have an inertial frame, we calibrate **inertial mass** without ever touching a spring scale or invoking weight.

### Mach's Two-Body Protocol (`A1.3` — `L1` + `A1.4` — `L2`)
Place two gliders $1$ and $2$ on a leveled air track inside an inertial frame, compress a light spring between them, and release. Measure their instantaneous accelerations $\mathbf{a}_1$ and $\mathbf{a}_2$ along the track axis $\hat{\mathbf{u}}$. Whenever $\mathbf{a}_1$ and $\mathbf{a}_2$ point in opposite directions ($\hat{\mathbf{a}}_1 = -\hat{\mathbf{a}}_2$), define (`L1`) their positive **inertial mass ratio**:
$$\frac{m_2}{m_1} := +\frac{\|\mathbf{a}_1\|}{\|\mathbf{a}_2\|} = -\frac{\mathbf{a}_1\cdot\hat{\mathbf{u}}}{\mathbf{a}_2\cdot\hat{\mathbf{u}}} \qquad \Longleftrightarrow \qquad \mathbf{a}_2 = -\frac{m_1}{m_2}\mathbf{a}_1.$$

Assign $m_0 := 1\text{ kg}$ to a reference standard to set the unit scale. Why does this protocol define an intrinsic property of matter rather than a one-off accident of springs? Because nature satisfies **Mach's Empirical Postulates (`A1.4` — `L2`)** (valid for $v/c \ll 1$):
- **Mechanism invariance:** You get the exact same ratio $m_2/m_1$ using a spring, an elastic collision, or gravitational attraction.
- **Transitivity:** Measuring $(1,2)$ and $(2,3)$ predicts $(1,3)$: $m_{13} = m_{12}m_{23}$.
- **Additivity:** Bolting bodies $1$ and $2$ together yields $m_{1+2} = m_1 + m_2$.

### Net Force vs. Falsifiable Dynamics (`A1.5`, `A1.6`)
With $m$ operationally fixed, we define (**`L1`**) the net force on a constant-mass body in an inertial frame as:
$$\mathbf{F}_{\text{net}} := m\mathbf{a}.$$

Alone, $\mathbf{F}_{\text{net}} := m\mathbf{a}$ is an unfalsifiable shorthand. The empirical physics (**`L2`**, `A1.6`) lives in three falsifiable claims:
1. **Force-law predictability:** Each physical environment produces a reproducible function $\mathbf{F}(\mathbf{r}, \mathbf{v}, t)$ that predicts accelerations in *new* experiments.
2. **Vector superposition:** Independent environments add as vectors: $\mathbf{F}_{\text{net}} = \sum_j \mathbf{F}_j$.
3. **Action–Reaction:** For an isolated pair, `A1.3` + `A1.5` deductively give $\mathbf{F}_{12} = -\mathbf{F}_{21}$ (**`L3`**). Extending $\mathbf{F}_{ij} = -\mathbf{F}_{ji}$ to $N \ge 3$ bodies, and requiring forces to lie along the line connecting particles (**Strong Newton's 3rd Law**, $\mathbf{F}_{ij} \parallel \mathbf{r}_{ij}$), are independent **`L2`** postulates.

---

## 3. Classical Force-Law Inventory (Non-Circular Lab Tests)

Before studying Cavendish, we inventory the five workhorse force laws of classical mechanics, noting each one's epistemic layer and how to test it without circularity.

### 3.1 Universal Gravitation (`A1.7` — `L2`)
$$\mathbf{F}_{12} = -G\frac{m_{g,1} m_{g,2}}{r^2}\hat{\mathbf{r}}_{12} \qquad \left(\text{valid for } \frac{GM}{rc^2} \ll 1,\; \frac{v}{c} \ll 1\right).$$
Notice the subscript $g$: gravitational coupling $m_g$ is logically distinct from Mach's inertial mass $m_i$. Dropping lead, glass, and aluminum in vacuum (or running an Eötvös torsion test) shows all materials share the identical free-fall acceleration $a = (m_g/m_i)g$, establishing the **Equivalence Principle (`L2`)**: $m_g / m_i = \text{const}$ (set to $1$ by choice of $G$).

### 3.2 Hooke's Law: Static Calibration vs. Dynamic Test (`A1.8` — `L4`)
$$F_s = -k x \qquad (\text{elastic strain } \epsilon = |x|/L_0 \ll \epsilon_{\text{yield}}).$$
- **Step 1 (Static):** Hang Mach-calibrated masses $m$ in a uniform local $g$ field and measure equilibrium stretch $x$. Fit $k_{\text{stat}}$ from static balance—no acceleration measured.
- **Step 2 (Dynamic):** Put mass $m$ on a horizontal air track attached to the same spring. Assuming a light spring ($m_s/m \ll 1$), quasi-static waves ($\dot{x}/c_{\text{sound}} \ll 1$), zero viscoelastic hysteresis, and zero damping, solving $m\ddot{x} = -k_{\text{stat}}x$ predicts (**`L3`**) $\omega_{\text{pred}} = \sqrt{k_{\text{stat}}/m}$.
- Measuring $\omega_{\text{meas}} = \omega_{\text{pred}}$ is a genuine, non-circular test that the spring's static slope remains rate-independent during motion.

### 3.3 Ideal Frictionless Constraints: Normal Force $N$ & Tension $T$ (`A1.9` — `L4` + `L3`)
A rigid tabletop or taut string has **no constitutive formula** like "$N = mg$". Instead:
- **`L4` idealization:** Below yield/buckling ($\delta/L \ll 1$) and with zero tangential friction, the surface enforces a geometric constraint $g(\mathbf{r}, t) = 0$ via a purely perpendicular reaction $\mathbf{F}_c = \lambda\nabla g$ (unilateral: $N \ge 0$, $T \ge 0$).
- **`L3` solve:** Differentiating $g(\mathbf{r}(t), t) = 0$ twice determines $\mathbf{a}\cdot\nabla g$, which solves $\lambda$ backward from $m\mathbf{a} = \mathbf{F}_{\text{app}} + \lambda\nabla g$. That is why $N = mg\cos\theta$ on an incline, $m(g+a)$ in an accelerating lift, and $mg + mv^2/R$ at the bottom of a curved dip.

### 3.4 Amontons–Coulomb Dry Friction (`A1.10` — `L4`)
- **Static:** An **inequality** $f_s \le \mu_s N$ up to the threshold of slip. (A block resting on a level table with zero horizontal pull has $f_s = 0$, *not* $\mu_s N$.)
- **Kinetic:** $f_k = \mu_k N$, roughly independent of apparent contact area because rough surfaces touch only at load-bearing microscopic peaks whose real area scales as $N/\sigma_{\text{yield}}$. Fails for tacky elastomers, lubricated bearings, and extreme plastic seizure.

### 3.5 Fluid Drag: Linear Stokes vs. Quadratic Wake (`A1.11` — `L4` + `L3`)
Dropping spheres of density $\rho_s$ and radius $R$ through a fluid of density $\rho_f$ until terminal speed ($\mathbf{a} = \mathbf{0}$, submerged buoyancy included) separates the two Reynolds regimes cleanly (`L3` steady-state balance):
- **Stokes ($\mathrm{Re} \ll 1$):** $F_d = 6\pi\eta R v \implies v_t = \dfrac{2(\rho_s - \rho_f)g R^2}{9\eta} \propto R^2$.
- **Quadratic ($10^3 \lesssim \mathrm{Re} \lesssim 2\times 10^5$):** $F_d = \frac{1}{2}C_d\rho_f(\pi R^2)v^2 \implies v_t = \sqrt{\dfrac{8(\rho_s - \rho_f)g R}{3 C_d \rho_f}} \propto \sqrt{R}$.

---

## 4. Reverse-Engineering the Cavendish Torsion Balance (`A1.12`)

How do you measure the tiny horizontal gravitational pull between two tabletop spheres ($F_{\text{sig}} \approx 1.77\text{ nN}$ per sphere) while Earth pulls downward $2.1 \times 10^8$ times harder ($mg \approx 0.376\text{ N}$)? The Cavendish balance solves this with four precision tricks.

<!-- DIAGRAM: act1-cavendish-geometry -->

### The Reference Tabletop Apparatus (PASCO AP-8215A / Leybold Class)
- **Suspended dumbbell:** Two tungsten test spheres ($m = 38.3\text{ g}$, $R_m = 7.80\text{ mm}$) at beam half-length $L = 50.0\text{ mm}$ on an aluminum crossbar ($m_{\text{rod}} = 4.20\text{ g}$). Including rod inertia ($+1.83\%$) and finite-sphere self-inertia ($+0.97\%$), total inertia is $I = 2mL^2\eta_I = 1.9687 \times 10^{-4}\text{ kg}\cdot\text{m}^2$ with $\eta_I = 1.02802$.
- **Torsion ribbon:** Vertical BeCu fiber with $\kappa = 2.160 \times 10^{-8}\text{ N}\cdot\text{m/rad}$, source-removed period $T_0 = 599.84\text{ s}$, in-position period $T_A = 605.52\text{ s}$, air damping $\zeta = 0.045$.
- **Source masses:** Two lead spheres ($M = 1.500\text{ kg}$, $R_M = 31.61\text{ mm}$) on a concentric swivel boom ($R_b = \sqrt{L^2 + r_0^2} = 68.28\text{ mm}$ for nominal separation $r_0 = 46.5\text{ mm}$), swinging between **Position $+A$**, **Neutral ($90^\circ$)**, and **Position $-B$**.

### Four Architectural Principles

1. **Orthogonal Rejection of Earth's $g$ ($167\text{ dB}$):**  
   Earth's vertical weight is carried entirely by axial tension in the vertical fiber, strictly perpendicular to horizontal twist $\theta$. Comparing torque scales gives $2mgL / \tau_{\text{sig}} = 2.25 \times 10^8$.

2. **Optical Lever $2\theta$ Amplification (`L3` from Law of Reflection):**  
   Twisting the central mirror by $\theta$ rotates its normal by $\theta$ and swings the reflected laser beam by **$2\theta$**. On a screen at $D = 5.00\text{ m}$:
   $$s(\theta) = D \tan(2\theta) \approx 2D\theta.$$
   A tiny equilibrium twist of $\theta_{\text{eq}} = 7.740\text{ mrad}$ ($0.44^\circ$) produces a huge $+A \leftrightarrow -B$ spot shift of **$\Delta s = 154.8\text{ mm}$**—readable with zero contact force.

3. **Exact Gravitational Torque & Far-Sphere Cross-Pull (`L3`):**  
   Each small mass is pulled forward by its near lead sphere ($d_{\text{near}} = r_0$) and pulled *backward* by the opposite-side lead sphere ($d_{\text{far}} = \sqrt{r_0^2 + 4L^2}$). For arbitrary boom angle $\phi$ and twist $\theta$:
   $$\tau_{\text{grav}}(\theta, \phi) = 2 G M m L R_b \sin(\phi - \theta)\left[\frac{1}{d_{\text{near}}^3} - \frac{1}{d_{\text{far}}^3}\right].$$
   At $\theta = 0, \phi = \phi_A$, the cross-pull reduces the net torque by **$\beta = (1 + 4L^2/r_0^2)^{-3/2} = 7.50\%$**:
   $$\tau_{\text{grav}}(0, \phi_A) = \frac{2GMmL}{r_0^2}(1 - \beta).$$

4. **Self-Calibration via Period $T_A$ (Cancelling Both $\kappa$ and $m$!) & Differential $+A/-B$ Reversal:**  
   Measuring the torsion constant $\kappa \sim 10^{-8}\text{ N}\cdot\text{m/rad}$ directly is nearly impossible. Instead:
   - Swing the boom between $+A$ and $-B$ and compute $\Delta\theta = (\theta_{+A} - \theta_{-B})/2 = \Delta s / (4D)$. Any static zero-offset $\theta_0$ **cancels identically**.
   - Measure the in-position undamped period $T_A = 2\pi\sqrt{I/(\kappa - k_g)}$ during ringdown, where $k_g = \partial\tau_{\text{grav}}/\partial\theta$ ($k_g/\kappa = 1.87\%$) accounts for the slight pull increase as $m$ leans toward $M$.
   - Substituting $\kappa - k_g = 4\pi^2 I / T_A^2$ and $I = 2mL^2\eta_I$ into $(\kappa - k_g)\Delta\theta = \tau_{\text{grav}}(0, \phi_A)$ cancels **$\kappa$, $k_g$, and the primary test mass $m$** in one stroke:
     $$G = \frac{4\pi^2 L r_0^2\,\Delta\theta}{M T_A^2}\cdot\frac{\eta_I}{1 - \beta}.$$

5. **Non-Circular $1/r^2$ Proof (Avoiding the $\beta_{-2}$ Trap):**  
   For a general power-law attraction $F \propto d^p$, the cross-pull ratio itself depends on $p$: $\beta_p(r) = (1 + 4L^2/r^2)^{(p-1)/2}$. Dividing data by $1 - \beta_{-2}(r)$ would pre-assume $p = -2$. Instead, fitting the 2-parameter model $\Delta\theta(r) = A\,r^p[1 - (1 + 4L^2/r^2)^{(p-1)/2}]$ over $(A, p)$ recovers $p = -2.000$ without circularity!

<!-- LAB: act1-cavendish -->

### Quantitative Error Budget Summary

| Confounding Source | Raw Magnitude | Uncorrected Bias in $G$ | Mitigation & Residual |
| :--- | :--- | :--- | :--- |
| Orthogonal Earth $g$ | $2.25\times 10^8\times$ signal | Tilt offset | Vertical fiber + $+A/-B$ reversal $\implies < 0.01\%$ |
| Far-sphere cross-pull ($\beta$) | $-1.33\times 10^{-11}\text{ N}\cdot\text{m}$ | $-7.50\%$ | Analytic $(1-\beta)^{-1} \implies < 0.05\%$ |
| Rod + sphere inertia ($\eta_I$) | $\eta_I = 1.02802$ | $-2.73\%$ | Explicit $\eta_I$ factor $\implies < 0.1\%$ |
| Grav. gradient ($k_g/\kappa$) | $+3.12\times 10^{-12}\text{ N}\cdot\text{m}$ | $+1.87\%$ (raw $T_0$) | In-position $T_A$ or exact $\tau(0)/\tau(\Delta\theta) \implies 0.02\%$ |
| Air convection / drafts | $2.7\times 10^{-11}\text{ N}\cdot\text{m}$ ($0.1\text{ K}$) | Up to $\pm 15\%$ | Sealed glass enclosure + soak $\implies \mathbf{0.6\text{–}3\%}$ *(dominant)* |
| Electrostatic charge *(Act 2 ref)* | $7\times 10^{-10}\text{ N}\cdot\text{m}$ ($10\text{ pC}$) | $> 400\%$ | Grounded Faraday case + ITO glass $\implies < 0.01\%$ |
| Thermal Brownian floor *(Act 5 ref)* | $9.46\times 10^{-15}\text{ N}\cdot\text{m}$ | $57\text{ ppm}$ | Fundamental $300\text{ K}$ limit |
