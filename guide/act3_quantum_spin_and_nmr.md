# Act 3 — Quantum Spin ($\mathbb{C}^2$), Boltzmann Bridge & Unlock #1: NMR / MRI

In Act 2 we proved that an inhomogeneous magnetic field exerts a vertical force $F_z = \mu_z \,\partial B_z / \partial z$ on a magnetic dipole, turning its hidden orientation $\mu_z$ into a measurable position on a detector screen. When Otto Stern and Walther Gerlach fired silver atoms through that exact magnet in 1922, classical physics predicted a smooth continuous vertical smear. Nature delivered **two sharp spots**—and cracked open quantum mechanics in the simplest possible mathematical space: $\mathbb{C}^2$.

---

## 1. The Stern–Gerlach Operational Falsification (`A3.1`)

Send a beam of neutral silver atoms (each carrying one unpaired valence electron magnetic moment) through a Stern–Gerlach magnet oriented along $\hat{\mathbf{z}}$ (`SG_z`):

- **Classical prediction (`A2.4`):** Since thermal atoms leave the oven with isotropic dipole directions $\cos\theta \in [-1, +1]$, the detector screen should show a **continuous vertical band**.
- **Experimental observation (`L2`):** Every single atom hits one of **exactly two discrete spots**, corresponding to $\mu_z = +\mu_B$ or $\mu_z = -\mu_B$ (spin angular momentum $S_z = +\hbar/2$ or $-\hbar/2$, where $\hbar \approx 1.0546\times 10^{-34}\text{ J}\cdot\text{s}$).

Could the atoms simply have pre-existing hidden classical labels $(S_x, S_y, S_z) \in \{+\frac{\hbar}{2}, -\frac{\hbar}{2}\}^3$? A three-stage cascade falsifies that immediately:

<!-- DIAGRAM: act3-sg-and-echo -->

1. Pass the beam through `SG_z` and block the bottom (`|z−⟩`) exit. Every surviving atom now tests $100\%$ `|z+⟩` if sent into a second `SG_z`.
2. Insert a horizontal magnet `SG_x` in the middle, and block its `|x−⟩` exit. Half the atoms emerge as `|x+⟩`.
3. Send those `|x+⟩` atoms—which were already filtered to have **zero** `|z−⟩` component—into a final `SG_z`.

**Result (`L2`):** The `|z−⟩` spot **reappears at $50\%$ probability!** Filtering by $S_x$ completely destroyed the sharp value of $S_z$. No classical probability distribution over simultaneous pre-existing $(S_x, S_z)$ values can reproduce a $50/50$ revival after an upstream `|z−⟩` block.

---

## 2. Finite-Dimensional Quantum Mechanics on $\mathbb{C}^2$ (`A3.2`, `A3.3`)

For an M.Sc. mathematician, finite-dimensional quantum mechanics is astonishingly clean—four crisp postulates on a complex inner-product space:

> **Quantum Postulates for Spin-$\frac{1}{2}$ (`A3.2` — `L2`):**
> 1. **State Space:** The physical state of a single spin-$\frac{1}{2}$ particle is a unit ray $|\psi\rangle \in \mathbb{C}^2$ ($\langle\psi|\psi\rangle = 1$, defined up to global phase $e^{i\alpha}$).
> 2. **Observables:** Every measurable spin projection along unit vector $\hat{\mathbf{n}} \in S^2$ is a $2\times 2$ Hermitian operator $\hat{S}_{\hat{\mathbf{n}}} = \frac{\hbar}{2}(\hat{\mathbf{n}}\cdot\boldsymbol{\sigma})$ built from the **Pauli matrices**:
>    $$\sigma_x = \begin{pmatrix}0 & 1 \\ 1 & 0\end{pmatrix}, \qquad \sigma_y = \begin{pmatrix}0 & -i \\ i & 0\end{pmatrix}, \qquad \sigma_z = \begin{pmatrix}1 & 0 \\ 0 & -1\end{pmatrix}.$$
>    Its eigenvalues are always $\pm\hbar/2$—explaining the two spots along **every** magnet orientation.
> 3. **Born Rule & State Update:** Measuring $\hat{S}_{\hat{\mathbf{n}}}$ on state $|\psi\rangle$ yields outcome $\lambda_\pm = \pm\hbar/2$ with probability $P(\pm) = |\langle \hat{\mathbf{n}}\pm | \psi \rangle|^2$, and the filtered exit beam is described by the eigenstate $|\hat{\mathbf{n}}\pm\rangle$.
> 4. **Unitary Dynamics (Schrödinger Equation):** Between measurements, $|\psi(t)\rangle$ evolves unitarily under the Hamiltonian $\hat{H}$:
>    $$i\hbar\frac{d}{dt}|\psi(t)\rangle = \hat{H}|\psi(t)\rangle \quad \Longleftrightarrow \quad |\psi(t)\rangle = e^{-i\hat{H}t/\hbar}|\psi(0)\rangle\quad (\text{for time-independent }\hat{H}).$$

### Instant Check on the Three-Stage Cascade (`L3`)
The eigenstates of $\sigma_z$ are $|z+\rangle = \binom{1}{0}$, $|z-\rangle = \binom{0}{1}$, and the eigenstates of $\sigma_x$ are $|x\pm\rangle = \frac{1}{\sqrt{2}}\binom{1}{\pm 1}$. Therefore:
$$P(z- \mid x+) = |\langle z- | x+ \rangle|^2 = \left|\frac{1}{\sqrt{2}}\right|^2 = \frac{1}{2}.$$
The $50\%$ revival is pure complex linear algebra—two orthonormal bases rotated by $45^\circ$ in $\mathbb{C}^2$ (corresponding to $90^\circ$ in physical $\mathbb{R}^3$ via the double cover $\mathrm{SU}(2) \to \mathrm{SO}(3)$).

### Quantum Larmor Precession Matches Act 2 Identically (`A3.3` — `L3`)
Place a spin-$\frac{1}{2}$ dipole $\hat{\boldsymbol{\mu}} = \gamma\hat{\mathbf{S}}$ in a uniform magnetic field $\mathbf{B}_0 = B_0\hat{\mathbf{z}}$. The Zeeman Hamiltonian is $\hat{H} = -\hat{\boldsymbol{\mu}}\cdot\mathbf{B}_0 = -\gamma B_0 \hat{S}_z = -\frac{1}{2}\hbar\omega_0 \sigma_z$, where $\omega_0 := \gamma B_0$.

Using the Pauli commutation relations $[\hat{S}_i, \hat{S}_j] = i\hbar\epsilon_{ijk}\hat{S}_k$ and Ehrenfest's theorem $\frac{d}{dt}\langle \hat{A} \rangle = \frac{1}{i\hbar}\langle[\hat{A}, \hat{H}]\rangle$ gives an **exact `L3` theorem**:
$$\frac{d}{dt}\langle\hat{\mathbf{S}}\rangle = (-\gamma\mathbf{B}_0)\times\langle\hat{\mathbf{S}}\rangle.$$
The quantum expectation vector $\langle\hat{\mathbf{S}}\rangle$ obeys the **exact same $\mathfrak{so}(3)$ Larmor precession equation** we derived for a classical gyroscope in Act 1 Beat 2 and a current loop in Act 2!

---

## 3. The 1-Session Boltzmann Bridge: Why NMR Needs $10^{22}$ Spins (`A3.4`)

One proton's magnetic moment is $\mu_p = 1.41 \times 10^{-26}\text{ J/T}$—far too weak to induce a detectable voltage in a room-temperature pickup coil. NMR and MRI work on macroscopic ensembles of $\sim 10^{22}$ water protons in thermal equilibrium at temperature $T$.

> **Canonical Weight Postulate (Boltzmann Bridge — `L2`, full derivation in Act 5):**  
> In thermal equilibrium with a bath at temperature $T$, two energy eigenstates separated by $\Delta E = E_\uparrow - E_\downarrow = \hbar\omega_0$ have population ratio:
> $$\frac{N_\uparrow}{N_\downarrow} = \exp\!\left(-\frac{\Delta E}{k_B T}\right) = \exp\!\left(-\frac{\hbar\omega_0}{k_B T}\right).$$

For protons ($^1\text{H}$, $\gamma_p / (2\pi) = 42.5775\text{ MHz/T}$) at room temperature ($T = 300\text{ K}$), the fractional excess polarization $P_0 := (N_\downarrow - N_\uparrow)/(N_\downarrow + N_\uparrow) = \tanh(\hbar\omega_0 / 2k_B T) \approx \hbar\omega_0 / (2k_B T)$ is shockingly tiny:

| System | $B_0$ (T) | Larmor $f_0$ (MHz) | Thermal Polarization $P_0$ ($300\text{ K}$) | Equilibrium $M_0$ (A/m) |
| :--- | :---: | :---: | :---: | :---: |
| Benchtop NMR | $1.00$ | $42.58$ | $3.41\text{ ppm}$ | $3.20 \times 10^{-3}$ |
| Clinical 1.5 T MRI | $1.50$ | $63.87$ | **$5.11\text{ ppm}$** | $4.81 \times 10^{-3}$ |
| Clinical 3.0 T MRI | $3.00$ | $127.73$ | **$10.22\text{ ppm}$** | $9.61 \times 10^{-3}$ |

Only about **5 to 10 protons per million** contribute to the net equilibrium magnetization $M_0$! Worse, nuclear static susceptibility ($\chi_n \approx 4.0\times 10^{-9}$) is over $2000\times$ smaller than water's ordinary electronic diamagnetism ($\chi_{\text{dia}} \approx -9.0\times 10^{-6}$). You could never detect $M_0$ with a DC magnetometer. NMR succeeds because **Larmor precession shifts the nuclear signal to $63.87\text{ MHz}$**, where a narrowband Faraday coil rejects DC background completely.

### Bloch Relaxation Equations (`L4` Phenomenological Model)
Once perturbed from equilibrium $\mathbf{M}_{\text{eq}} = M_0\hat{\mathbf{z}}$, the bulk magnetization vector $\mathbf{M}(t)$ relaxes via two physically distinct time constants:
$$\frac{dM_z}{dt} = \gamma(\mathbf{M}\times\mathbf{B})_z + \frac{M_0 - M_z}{T_1}, \qquad \frac{d\mathbf{M}_\perp}{dt} = \gamma(\mathbf{M}\times\mathbf{B})_\perp - \frac{\mathbf{M}_\perp}{T_2}.$$
- **$T_1$ (Spin–Lattice Relaxation):** Energy exchange with thermal molecular motions restoring $M_z \to M_0$ (e.g., $\sim 1000\text{ ms}$ in brain gray matter, $\sim 650\text{ ms}$ in white matter, $\sim 270\text{ ms}$ in fat at $1.5\text{ T}$).
- **$T_2$ (Irreversible Spin–Spin Dephasing):** Random microscopic dipole-dipole fluctuations scrambling the transverse phases ($\sim 85\text{ ms}$ gray matter, $\sim 70\text{ ms}$ white matter, $\sim 2000\text{ ms}$ CSF). Always obeys $T_2 \le T_1$ (strictly $T_2 \le 2T_1$).
- **$T_2^*$ (Apparent Dephasing):** Real magnets have slight spatial inhomogeneity $\Delta B_0(\mathbf{r})$, causing spins in different locations to precess at slightly different rates and fan out rapidly:
  $$\frac{1}{T_2^*} = \frac{1}{T_2} + \gamma\,\Delta B_{\text{inhom}}.$$

---

## 4. UNLOCK #1: NMR Spectroscopy, Hahn Spin Echo & 2D $k$-Space MRI (`A3.5`)

Now every piece from Acts 1–3 clicks into one working instrument:

### 4.1 Rotating Frame & $90^\circ$ Tipping Pulse
In equilibrium, $\mathbf{M} = M_0\hat{\mathbf{z}}$ does not precess, so Faraday induction gives zero voltage. Apply a weak transverse radio-frequency magnetic field $\mathbf{B}_1(t)$ rotating at the exact Larmor frequency $\omega_0$ (circularly polarized amplitude $B_1 \approx 15\ \mu\text{T}$ in clinical MRI).

Transform into the **frame rotating at $\omega_0$ around $\hat{\mathbf{z}}$**! The huge static field $B_0$ cancels identically (just like Coriolis transformation in Act 1), leaving only the static transverse vector $\mathbf{B}_1$ along $\hat{\mathbf{x}}'$. In this frame, $\mathbf{M}$ simply rotates downward around $\hat{\mathbf{x}}'$ at rate $\omega_1 = \gamma B_1$. Turning $\mathbf{B}_1$ on for duration
$$\tau_{90} = \frac{\pi/2}{\gamma B_1} \approx 391\ \mu\text{s} \quad (\text{at } B_1 = 15\ \mu\text{T})$$
tips $\mathbf{M}$ cleanly into the $xy$-plane! Switch the RF pulse off, and $\mathbf{M}_\perp$ precesses freely at $63.87\text{ MHz}$, inducing a decaying sinusoidal voltage in the Faraday pickup coil: the **Free Induction Decay (FID)**.

### 4.2 The Hahn Spin Echo ($90^\circ - \tau - 180^\circ - \tau$)
Because static magnet inhomogeneity $\Delta B_0(\mathbf{r})$ is deterministic and reversible, Erwin Hahn discovered in 1950 that you can **undo $T_2^*$ dephasing**:
1. At $t = 0$: fire a $90^\circ_x$ pulse. All spin isochromats start aligned along $+\hat{\mathbf{y}}'$, then fan out: faster spins run ahead ($+\Delta\omega t$), slower spins lag behind ($-\Delta\omega t$). The FID collapses in time $T_2^*$.
2. At $t = \tau$: fire a $180^\circ_y$ pulse. Every spin's accumulated phase $\phi = \Delta\omega\tau$ is reflected to $-\phi$: the fastest runners are now placed **at the back of the pack**, and the slowest runners **at the front**, while keeping their exact same speeds!
3. At $t = 2\tau$: every single runner crosses the finish line simultaneously! The transverse signal surges back into a sharp **Spin Echo** whose peak height decays purely by irreversible $e^{-2\tau/T_2}$—giving MRI its extraordinary soft-tissue $T_2$ contrast!

<!-- LAB: act3-nmr-echo -->

### 4.3 MRI Spatial Encoding = Direct 2D $k$-Space FFT!
How does an MRI turn a single 1D RF pickup wire into a 2D anatomical image? By turning on controlled **linear magnetic field gradients** $\mathbf{G}(t) = (\partial B_z/\partial x, \partial B_z/\partial y)$ during readout!

At spatial coordinate $\mathbf{r} = (x, y)$, the local Larmor frequency shifts linearly with position:
$$\Delta\omega(\mathbf{r}, t) = \gamma\,\mathbf{G}(t)\cdot\mathbf{r}.$$
After quadrature demodulation at the carrier frequency $\omega_0$, the complex baseband voltage recorded by the Faraday coil integrates over the entire slice density $\rho(\mathbf{r})$:
$$S(t) = \iint \rho(\mathbf{r})\,\exp\!\left(-i\gamma\int_0^t \mathbf{G}(t')\cdot\mathbf{r}\,dt'\right) d^2\mathbf{r} = \iint \rho(\mathbf{r})\,e^{-i 2\pi\,\mathbf{k}(t)\cdot\mathbf{r}}\,d^2\mathbf{r},$$
where the spatial frequency trajectory is directly programmed by the gradient integral (`L1`):
$$\mathbf{k}(t) := \frac{\gamma}{2\pi}\int_0^t \mathbf{G}(t')\,dt' \quad [\text{cycles/m}].$$

**The punchline for a DSP learner:** An MRI scanner does **not** take a photograph—it physically samples the **2D Fourier Transform of proton density $\rho(\mathbf{r})$ directly in $k$-space**, with spatial resolution $\Delta x = 1/(2k_{\max})$ (e.g., $G_x = 11.74\text{ mT/m}$ over $2.0\text{ ms}$ reaches $k_{\max} = 500\text{ m}^{-1} \implies \Delta x = 1.0\text{ mm}$), and reconstructs the image via a single 2D inverse FFT! Even though one $1\text{ mm}^3$ voxel induces only $\sim 8.6\text{ nV}$ at $1.5\text{ T}$, the 2D FFT narrows per-voxel noise bandwidth to $\sim 1\text{–}10\text{ Hz}$, lifting voxel SNR to $10\text{–}50$ above the $0.29\text{ nV}/\sqrt{\text{Hz}}$ thermal coil floor.

---

## 5. Master Implication Audit (Act 3)

| Claim | Verdict | Exact Condition or Counterexample |
| :--- | :---: | :--- |
| Stern–Gerlach produces 2 discrete spots $\to$ Classical hidden binary spin labels $(S_x, S_z)$ exist | **$\not\Rightarrow$** | Counterexample: 3-stage `SG_z → SG_x → SG_z` cascade revives blocked `|z−⟩` at $50\%$. |
| Spin-$\frac{1}{2}$ in uniform $\mathbf{B}_0$ $\to \frac{d}{dt}\langle\hat{\mathbf{S}}\rangle = (-\gamma\mathbf{B}_0)\times\langle\hat{\mathbf{S}}\rangle$ | **$\Rightarrow$ (`L3`)** | Exact Ehrenfest theorem from $[\hat{S}_i, \hat{S}_j] = i\hbar\epsilon_{ijk}\hat{S}_k$. |
| FID decays quickly (short $T_2^*$) $\to$ Tissue has short intrinsic $T_2$ | **$\not\Rightarrow$** | Counterexample: Pure water in an unshimmed magnet has $T_2^* \approx 2.5\text{ ms}$ while true $T_2 \approx 3000\text{ ms}$; Hahn spin echo separates them. |
| Hahn $180^\circ$ pulse $\to$ Restores $100\%$ of initial magnetization $M_0$ | **$\not\Rightarrow$** | Refocuses only static/slow $\Delta B_0(\mathbf{r})$ ($T_2^*$); irreversible stochastic $T_2$ decay ($e^{-2\tau/T_2}$) cannot be reversed. |
