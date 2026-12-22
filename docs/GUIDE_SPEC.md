# Authoring Specification (`GUIDE_SPEC.md`)

This document is the binding specification for all human and AI authors extending `physics_guide`. Every chapter, derivation, simulation, and Socratic session **must** comply with these rules.

---

## 1. Learner Profile & Design Constraints

- **Background**: M.Sc. in Mathematics; strong CS, ML, and DSP fluency (linear algebra, $\mathrm{SO}(3)/\mathfrak{so}(3)$, ODEs/PDEs, variational calculus, Fourier analysis / $k$-space, linear time-invariant systems, estimation/regression); practical laboratory experience (Newton's law of cooling, audio small-signal linearity).
- **Clean Slate**: Assume **no** prior physics folklore or unexamined intuitions in E&M fields, thermodynamics, quantum mechanics, chemistry, or condensed matter.
- **Zero Poetic Metaphors**: Never write *"nature minimizes action because it is lazy"*, *"fields push like invisible rubber bands"*, *"electrons want to fill shells"*, or *"energy flows like water"*. State the exact operational protocol, mathematical structure, or empirical postulate.
- **No Busywork Arithmetic Gates**: Never stall a session asking the learner to plug numbers into a formula just to check multiplication. Probes must test epistemic status (L1 vs. L2 vs. L3 vs. L4), symmetry, limiting regimes, experimental null-rejection, or logical counterexamples.

---

## 2. The Four-Layer Epistemic Taxonomy

Every physical definition, law, theorem, or constitutive relation introduced in the guide **must** carry an explicit layer tag:

| Layer | Name | Epistemic Status | Falsifiable? | Required Companion Elements |
| :--- | :--- | :--- | :--- | :--- |
| **L1** | **Operational Definition** | Convention + physical measurement/calibration protocol (or exact mathematical definition over previously defined L1 quantities). | No (a definition cannot be false; it can only be ill-posed or empirically useless). | Exact lab apparatus/protocol + dimensional units + proof of non-circularity against prior nodes. |
| **L2** | **Empirical Postulate / Conservation Law** | Universal claim about nature that is **not** deducible from L1 definitions alone. | **Yes** — specifies an experiment that could contradict it. | Exact statement + falsifying experiment + operational observables involved. |
| **L3** | **Mathematical Theorem** | Deductive consequence of L1 + L2 + explicit auxiliary hypotheses. | No (assuming logic holds); its physical applicability fails if an auxiliary hypothesis fails. | Explicit premise list (every hidden assumption stated!) + proof sketch + counterexample when an auxiliary assumption is dropped. |
| **L4** | **Constitutive / Regime Approximation** | Empirical material, geometric, or asymptotic relation valid only in a bounded parameter regime. | **Yes** — fails cleanly outside its dimensionless domain. | Explicit dimensionless validity parameter(s) (e.g., $L/\lambda \ll 1$, $\mathrm{Re} \ll 1$, $\epsilon \ll \epsilon_y$, $\theta \ll 1$) + explicit failure mechanism. |

### Classification Decision Tree

1. *Could nature behave differently without changing our measuring protocol?*
   - **No** $\to$ Either **L1** (if it introduces a new symbol/protocol) or **L3** (if it follows by mathematics from already-introduced L1/L2 statements).
   - **Yes** $\to$ Either **L2** (if claimed to hold universally within the current framework's domain) or **L4** (if it depends on material composition, geometry, or an asymptotic small-parameter limit).
2. *Beware disguised L2s inside L1s*: An operational protocol only yields a well-defined physical property if nature obeys an **L2 consistency postulate**. Example: Defining mass ratios via two-body acceleration ratios $m_2/m_1 := -a_1/a_2$ is **L1** for a single pair, but the claim that the ratio is independent of interaction type, velocity, and satisfies transitivity $m_{13} = m_{12}m_{23}$ is **L2**.

---

## 3. Implication Audit Rules

Whenever a chapter relates two physical conditions $A$ and $B$, it must explicitly state and verify the logical arrow:

- **$A \Rightarrow B$ (Sufficient)**: State every hidden auxiliary assumption required for the proof.
- **$A \Leftrightarrow B$ (Equivalent)**: Prove both directions explicitly.
- **$A \not\Rightarrow B$ (Non-implication)**: Provide a **concrete physical counterexample** satisfying $A$ and violating $B$.

Every chapter must include at least one dedicated **Implication Audit Table** summarizing the key $A \Rightarrow B$, $A \Leftrightarrow B$, and $A \not\Rightarrow B$ distinctions for that chapter.

---

## 4. Zero-Circularity & Topological Firewall

The curriculum is a strict Directed Acyclic Graph (DAG) documented in `docs/EPISTEMIC_LOGIC_GRAPH.md`.

- **Backward-Only Dependencies**: A derivation in Act $k$ may only cite nodes from Acts $0, \dots, k$ that have already been operationally defined.
- **No Premature Instruments**: You may not use a spring scale to define force before Hooke's law is calibrated without circularity; you may not invoke "atoms", "electric repulsion between electron clouds", or "thermal energy" in Act 1 to *define* normal force or friction.
- **Forward Pointers Allowed Only as Explicit Metadata**: You may mark a structural signpost (e.g., *"Forward Pointer [Act 3]: $\dot{\mathbf{L}} = \boldsymbol{\Omega}\times\mathbf{L}$ is the exact Lie-algebraic structure behind Larmor precession in NMR"*) provided it is visually separated and **never used as a premise** in the current Act.

---

## 5. Chapter Authoring Template

Every chapter in `guide/` should follow this structure:

1. **Act & Beat Header**: Scope, Prerequisites (node IDs from `EPISTEMIC_LOGIC_GRAPH.md`), Forbidden Concepts (firewall list), and Target Unlock Connection.
2. **Operational Foundations**: L1 definitions and L2 postulates with explicit lab protocols.
3. **Derivations & Theorems (L3)**: Full premise enumeration + derivation.
4. **Constitutive Models & Dimensionless Boundaries (L4)**: Table of models, validity parameters, and breakdown physics.
5. **Implication Audit**: Explicit $A \Rightarrow B$, $A \Leftrightarrow B$, $A \not\Rightarrow B$ table with counterexamples.
6. **Hardware Reverse-Engineering & Error Budget**: Real instrument architecture, parasitic rejection, and quantitative error budget.
7. **Socratic Probes**: 2–4 high-leverage conceptual/experimental-design questions (no arithmetic busywork).

---

## 6. Specialist Subagent Protocol

Three specialist roles govern creation and QA of every new Beat, chapter, or interactive experiment:

1. **`epistemic-auditor`**: Runs an adversarial read-only audit checking zero circularity, L1–L4 accuracy, hidden assumptions in L3 theorems, counterexample validity in $A \not\Rightarrow B$, absence of poetic metaphors, and numerical/dimensional correctness in simulator code. Output is triaged into `CRITICAL / MAJOR / MINOR`; all `CRITICAL` and `MAJOR` findings must be resolved before committing.
2. **`tech-reverse-engineer`**: Supplies SI-exact apparatus geometry, transfer functions, error budgets, parasitic coupling estimates, and realistic simulator parameters connecting the Beat to real laboratory metrology and the 7-Act Technology Unlocks.
3. **`socratic-tutor`**: Designs the interactive Beat launch lesson, tailoring analogies strictly to the learner's mathematical/DSP/CS toolkit (e.g., $\mathrm{SO}(3)$ generators, LTI response, variational functionals, OLS/FFT) and writing sharp conceptual probes.

---

## 7. Worked Authoring Examples

### Worked Example A — Non-Circular Mass & Force (Act 1)

- **Forbidden (Circular)**: *"Newton's 2nd Law says $F = ma$. Mass is the amount of matter that resists force, and force is what accelerates a mass."*
- **Required (Compliant)**:
  - **L1 (Operational Inertial Frame)**: Choose a reference frame in which a test particle mechanically isolated from nearby bodies exhibits $\mathbf{a} = \mathbf{0}$ (verified operationally by verifying zero deflection relative to an orthogonal triad of free-floating markers / zero Sagnac-style Coriolis deflection on a low-friction table).
  - **L1 (Mass Ratio Protocol)**: Place two isolated bodies $1, 2$ in mutual interaction (e.g., compressed spring released between two air-track gliders). Measure their instantaneous accelerations $\mathbf{a}_1, \mathbf{a}_2$. Whenever $\mathbf{a}_1$ and $\mathbf{a}_2$ are antiparallel along the interaction unit axis $\hat{\mathbf{u}}$ ($\hat{\mathbf{a}}_1 = -\hat{\mathbf{a}}_2$), define the positive inertial mass ratio relative to a standard artifact $m_0 := 1\text{ kg}$ by
    $$\frac{m_2}{m_1} := +\frac{\|\mathbf{a}_1\|}{\|\mathbf{a}_2\|} = -\frac{\mathbf{a}_1\cdot\hat{\mathbf{u}}}{\mathbf{a}_2\cdot\hat{\mathbf{u}}} \qquad \Longleftrightarrow \qquad \mathbf{a}_2 = -\frac{m_1}{m_2}\mathbf{a}_1.$$
  - **L2 (Mach's Empirical Postulate)**: For any pair of isolated interacting bodies, (i) $\mathbf{a}_1$ and $\mathbf{a}_2$ are antiparallel, (ii) the scalar ratio $\|\mathbf{a}_1\|/\|\mathbf{a}_2\|$ is invariant across interaction mechanisms (spring, collision, gravity) and speeds ($v/c \ll 1$), and (iii) the ratio is transitive: $m_{13} = m_{12}m_{23}$.
  - **L1 (Operational Net Force)**: Given operationally calibrated $m$, define $\mathbf{F}_{\text{net}} := m\mathbf{a}$.
  - **L2 (Force-Law Predictability & Superposition)**: $\mathbf{F}_{\text{net}}$ decomposes into a vector sum $\sum_j \mathbf{F}_j(\mathbf{r}, \mathbf{v}, t)$ of reproducible, pair-specific functions of kinematic state that predict accelerations in **new** configurations.

### Worked Example B — Quasi-Static Regime vs. Constitutive Linearity (Act 0)

- **Forbidden (Conflated)**: *"When a system is small compared to wavelength, it behaves linearly."*
- **Required (Compliant)**:
  - **Dimensionless Geometric Boundary (L4)**: Quasi-static (lumped-element) validity requires $L/\lambda \ll 1$ (equivalently signal transit time $\tau_{\text{prop}} = L/c_{\text{sig}} \ll \tau_{\text{drive}} = 1/f$).
  - **Constitutive Linearity (L4)**: Small-signal linearity requires perturbation amplitude $\delta u / u_0 \ll 1$ so the Taylor expansion $y(u_0 + \delta u) = y(u_0) + y'(u_0)\delta u + \mathcal{O}(\delta u^2)$ truncates accurately.
  - **Implication Audit**:
    - $L/\lambda \ll 1 \not\Rightarrow$ Constitutive Linearity. *Counterexample*: A $1\text{ cm}$ audio diode driven at $1\text{ kHz}$ has $L/\lambda \approx 3\times 10^{-8} \ll 1$ (deeply quasi-static), yet its $I$–$V$ curve $I = I_s(e^{V/V_T}-1)$ is strongly nonlinear for $V \gtrsim V_T$.
    - Constitutive Linearity $\not\Rightarrow L/\lambda \ll 1$. *Counterexample*: A $10\text{ m}$ coaxial transmission line (velocity factor $v_p \approx 0.66c$) carrying a $10\text{ mV}$, $100\text{ MHz}$ sine wave is strictly linear in amplitude (superposition holds to $<10^{-6}$), yet $L/\lambda \approx 5 \not\ll 1$, so lumped-element Kirchhoff voltage equality around the loop fails due to phase delay.

### Worked Example C — Static vs. Dynamic Hooke's Law (Act 1)

- **L4 (Static Constitutive Calibration)**: Hang calibrated masses $m$ (calibrated via Mach protocol, weighted in uniform local $g$ verified by common free-fall acceleration) from a helical spring. Measure equilibrium extension $x$. In the regime $\epsilon = x/L_0 \ll \epsilon_{\text{yield}}$, the empirical fit is $F_{\text{spring}}(x) = -k_{\text{stat}} x$.
- **L3 (Dynamic Prediction)**: Assuming (a) massless spring ($m_s/m \ll 1$), (b) quasi-static force law applies instantaneously during motion ($\dot{x}/c_{\text{sound}} \ll 1$), (c) zero viscoelastic hysteresis (rate-independent $k_{\text{dyn}} = k_{\text{stat}}$), and (d) zero damping, solving $m\ddot{x} = -k_{\text{stat}}x$ yields $\omega_{\text{pred}} = \sqrt{k_{\text{stat}}/m}$.
- **Falsifiable Lab Test (L2 + L4 Consistency)**: Measure free oscillation frequency $\omega_{\text{meas}}$ dynamically. Agreement $\omega_{\text{meas}} = \omega_{\text{pred}}$ is **not** circular: static equilibrium determines $k_{\text{stat}}$, and dynamics tests whether the static constitutive law remains rate-independent (and, across distinct materials using a single calibrated $g$, confirms $m_g = m_i$).
- **Implication Audit**: Static linearity ($F = -kx$) $\not\Rightarrow$ harmonic oscillation at $\sqrt{k/m}$ if $m_s/m$ is non-negligible (effective mass becomes $m + m_s/3$) or viscoelastic hysteresis is present (polymer bands).

### Worked Example D — Cavendish Self-Calibration & Error Budget (Act 1)

- **Why the Protocol Is Non-Circular**: The fiber torsion constant $\kappa$ is unknown and hard to measure directly at $\sim 10^{-8}\text{ N}\cdot\text{m/rad}$. Instead, measure the in-position undamped oscillation period $T_A = 2\pi\sqrt{I/(\kappa - k_g)}$ (L3 from $I\ddot{\theta} + (\kappa - k_g)\theta = 0$ for $\zeta \ll 1$, where $k_g = \partial\tau_{\text{grav}}/\partial\theta$ is the gravitational stiffness). Substituting $\kappa - k_g = 4\pi^2 I / T_A^2$ into static torque balance $(\kappa - k_g)\Delta\theta = \tau_{\text{grav}}(0, \phi_A)$ eliminates $\kappa$ and $k_g$ completely, and with $I = 2mL^2\eta_I$ the primary test mass $m$ cancels identically as well:
  $$G = \frac{4\pi^2 L r_0^2 \Delta\theta}{M T_A^2} \cdot \frac{\eta_I}{1 - \beta}, \qquad \eta_I = 1 + \frac{m_{\text{rod}}}{6m} + \frac{2}{5}\left(\frac{R_m}{L}\right)^2, \qquad \beta = \left(1 + \frac{4L^2}{r_0^2}\right)^{-3/2}$$
  where $\eta_I$ corrects for finite crossbar and sphere self-inertia and $\beta$ corrects for opposite-side large-sphere cross-pull.
- **Differential $+A/-B$ Reversal**: Measuring $\Delta\theta = (\theta_{+A} - \theta_{-B})/2$ cancels any static angular zero-offset $\theta_0$ and constant background gravitational gradient to first order.
