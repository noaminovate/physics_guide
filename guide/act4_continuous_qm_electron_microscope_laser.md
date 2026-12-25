# Act 4 — Continuous Quantum Mechanics & Unlocks: Electron Microscope & Laser

In Act 3, spin-$\frac{1}{2}$ lived in a 2-dimensional complex vector space $\mathbb{C}^2$. Now we lift the exact same four quantum postulates onto infinite-dimensional square-integrable wavefunctions $\psi \in L^2(\mathbb{R}^3)$ describing a particle's position and momentum. For a reader fluent in Fourier analysis and DSP, the centerpiece of continuous quantum mechanics—Heisenberg uncertainty—turns out to be the familiar **time–frequency bandwidth theorem**, and quantum tunneling turns out to be **evanescent wave matching**.

---

## 1. $L^2(\mathbb{R})$, Fourier Duality & Exact Uncertainty (`A4.1`, `A4.2`)

Promote position and momentum from numbers to Hermitian operators on $L^2(\mathbb{R})$ (**`L2`** canonical quantization):
$$(\hat{x}\psi)(x) = x\,\psi(x), \qquad (\hat{p}\psi)(x) = -i\hbar\frac{d\psi}{dx}.$$
The Born probability density of finding the particle in $[x, x+dx]$ is $|\psi(x)|^2\,dx$ ($\int_{-\infty}^{\infty} |\psi(x)|^2\,dx = 1$).

### Fourier Duality Theorem (`L3`)
What are the eigenfunctions of $\hat{p} = -i\hbar\partial_x$? Plain complex exponentials $e^{i p x / \hbar}$! Therefore, switching from the position basis $\psi(x)$ to the momentum basis $\tilde{\psi}(p)$ is literally the **unitary Fourier transform**:
$$\tilde{\psi}(p) = \frac{1}{\sqrt{2\pi\hbar}}\int_{-\infty}^{\infty} \psi(x)\,e^{-ipx/\hbar}\,dx, \qquad P(p)\,dp = |\tilde{\psi}(p)|^2\,dp.$$
And applying $\hat{x}\hat{p} - \hat{p}\hat{x}$ to any smooth $\psi(x)$ yields the **canonical commutation relation (`L3` from `L2`)**:
$$[\hat{x}, \hat{p}] = i\hbar.$$

### Robertson–Schrödinger Uncertainty Theorem (`A4.2` — `L3` Cauchy–Schwarz)
Textbooks often claim uncertainty comes from *"a clumsy microscope kicking the particle"*. That metaphor is false. Uncertainty is an exact **Cauchy–Schwarz theorem (`L3`)** about the intrinsic variances $\sigma_A^2 := \langle(\hat{A} - \langle\hat{A}\rangle)^2\rangle$ of any two Hermitian operators $\hat{A}, \hat{B}$ prepared on an ensemble of identical states $|\psi\rangle$:
$$\sigma_A\,\sigma_B \ge \frac{1}{2}\big|\langle[\hat{A}, \hat{B}]\rangle\big| \quad \xRightarrow{\;\hat{A}=\hat{x},\;\hat{B}=\hat{p}\;}\quad \sigma_x\,\sigma_p \ge \frac{\hbar}{2}.$$
Just as a narrow time pulse $\Delta t$ cannot simultaneously have a narrow Fourier spectrum $\Delta\omega$ ($\Delta t\,\Delta\omega \ge 1/2$), a localized wavefunction $\psi(x)$ **cannot** have a sharp momentum distribution $\tilde{\psi}(p)$—equality holds iff $\psi(x)$ is a Gaussian!

---

## 2. Matter Waves & UNLOCK: The Transmission Electron Microscope (`A4.3`)

A momentum eigenstate $\psi(x) \propto e^{ipx/\hbar} = e^{i 2\pi x/\lambda}$ has spatial wavelength given by the **de Broglie relation (`L3` from Fourier duality)**:
$$\lambda = \frac{h}{p}.$$
Why can an optical microscope never resolve single atoms ($d_{\text{atom}} \sim 0.1\text{–}0.2\text{ nm}$)? Because diffraction limits any imaging system of wavelength $\lambda$ and aperture half-angle $\alpha$ to the Rayleigh blur $d_{\text{diff}} = 0.61\lambda/\alpha$. Visible light ($\lambda \approx 500\text{ nm}$) hits a hard wall near $200\text{ nm}$.

### Relativistic Electron Wavelength (Using Act 2!)
Accelerate electrons through electrostatic voltage $V$. In Act 2 we proved $E^2 = (pc)^2 + (m_e c^2)^2$ with $E = m_e c^2 + eV$, giving the exact relativistic de Broglie wavelength (`L3`):
$$\lambda_{\text{rel}} = \frac{h}{\sqrt{2 m_e e V \left(1 + \dfrac{eV}{2 m_e c^2}\right)}}, \qquad \frac{2 m_e c^2}{e} = 1.0220\text{ MV}.$$

| Accelerating Voltage $V$ | $v/c$ | Naive $\lambda_{\text{NR}}$ (pm) | Exact $\lambda_{\text{rel}}$ (pm) | Naive Error |
| :---: | :---: | :---: | :---: | :---: |
| **100 kV** | $0.548$ | $3.878$ | **$3.701$** | $+4.78\%$ |
| **200 kV** | $0.695$ | $2.742$ | **$2.508$** | **$+9.35\%$** |

Notice the non-circular payoff of Act 2: at $200\text{ kV}$, ignoring special relativity biases crystal diffraction calibration by nearly $10\%$!

### The Real Engineering Bottleneck: Diffraction vs. Spherical Aberration ($C_s$)
If $\lambda_{\text{rel}} = 2.5\text{ pm}$ at $200\text{ kV}$, why doesn't a standard TEM resolve $2.5\text{ pm}$? By **Scherzer's theorem**, every rotationally symmetric static magnetic electron lens has unavoidable positive **spherical aberration** $C_s \approx 0.5\text{–}1.2\text{ mm}$: marginal rays at angle $\alpha$ focus closer than paraxial rays, producing a blur $d_{\text{sph}} \sim \frac{1}{2}C_s\alpha^3$.

Balancing diffraction ($0.61\lambda/\alpha$, shrinks as $\alpha$ grows) against spherical aberration ($\propto C_s\alpha^3$, explodes as $\alpha$ grows) forces tiny apertures ($\alpha_{\text{opt}} \approx 10\text{–}13\text{ mrad}$) and yields the **Scherzer point resolution (`L3`)**:
$$d_{\text{Sch}} = 0.66\,C_s^{1/4}\lambda^{3/4}.$$
- Standard $200\text{ kV}$ polepiece ($C_s = 0.5\text{ mm}$): **$d_{\text{Sch}} = 0.197\text{ nm}$** ($\approx 80\,\lambda_{\text{rel}}$—right at atomic spacing!).
- Modern multipole **$C_s$-corrected TEM** ($C_s \approx 5\ \mu\text{m}$): pushes resolution down to **$\sim 0.06\text{ nm}$**, imaging individual atomic columns directly!

---

## 3. Quantum Tunneling = Evanescent Wave Matching (`A4.4`)

Consider the time-independent Schrödinger equation (`L3` from stationary $\psi(x, t) = \phi(x)e^{-iEt/\hbar}$) for a particle of energy $E$ striking a rectangular potential barrier of height $V_0 > E$ and width $d$:
$$-\frac{\hbar^2}{2m}\frac{d^2\phi}{dx^2} + V(x)\phi(x) = E\,\phi(x).$$

- **Outside the barrier ($V = 0$):** $\phi'' = -k^2\phi$ with $k = \sqrt{2mE}/\hbar$ $\implies$ propagating oscillations $e^{\pm ikx}$.
- **Inside the barrier ($0 < x < d$, $E < V_0$):** The sign flips! $\phi'' = +\kappa^2\phi$ with real decay constant
  $$\kappa := \frac{\sqrt{2m(V_0 - E)}}{\hbar} \implies \phi(x) = A e^{-\kappa x} + B e^{+\kappa x}.$$

There is zero mysticism here—it is the **exact same mathematics as an electromagnetic wave below cutoff in a hollow waveguide**. Because $\phi$ and $\phi'$ must be continuous at $x = 0$ and $x = d$ (`L3`), the exponentially decaying evanescent tail connects to a nonzero propagating wave on the far side! Solving the $4\times 4$ boundary-value problem gives the exact transmission probability (`L3`):
$$T(E) = \left[1 + \frac{V_0^2 \sinh^2(\kappa d)}{4E(V_0 - E)}\right]^{-1} \;\xrightarrow{\;\kappa d \gg 1\;}\; \frac{16 E(V_0 - E)}{V_0^2}\,e^{-2\kappa d}.$$

Exponential sensitivity to barrier thickness $d$ ($e^{-2\kappa d}$) powers both **Scanning Tunneling Microscopy (STM)** (sub-angstrom height sensitivity) and **3D NAND Flash Memory** (Fowler–Nordheim tunneling through an oxide dielectric, Act 6!).

<!-- DIAGRAM: act4-tunneling-and-laser -->

<!-- LAB: act4-tunneling -->

---

## 4. Bosons, Fermions & UNLOCK: The Laser (`A4.5`, `A4.6`)

### Indistinguishable Particles: Exchange Symmetry (`A4.5` — `L2`)
For two truly identical particles, swapping their labels $\mathbf{r}_1 \leftrightarrow \mathbf{r}_2$ cannot change any observable probability $|\Psi(\mathbf{r}_1, \mathbf{r}_2)|^2$. In 3D, all elementary particles fall into two strict symmetry classes (`L2`):
- **Fermions (half-integer spin, e.g. electrons, protons):** Antisymmetric under exchange, $\Psi(2, 1) = -\Psi(1, 2)$. Immediately implies (`L3`) the **Pauli Exclusion Principle**: two identical fermions cannot occupy the same single-particle quantum state ($\Psi(a, a) = -\Psi(a, a) \implies \Psi \equiv 0$). This prevents atomic collapse and builds the periodic table (Act 5) and semiconductor bands (Act 6).
- **Bosons (integer spin, e.g. photons):** Symmetric under exchange, $\Psi(2, 1) = +\Psi(1, 2)$. Not only can arbitrarily many photons occupy the exact same optical mode—the transition amplitude for emitting a photon into a mode already holding $n$ identical photons is **enhanced by $(n + 1)$** (**stimulated emission**!).

### Einstein $A/B$ Coefficients & Why a 2-Level Laser Is Mathematically Impossible (`A4.6` — `L3`)
Consider two atomic energy levels $E_1 < E_2$ (degeneracies $g_1, g_2$, populations $N_1, N_2$) bathed in radiation of spectral energy density $\rho(\nu)$ at $\nu = (E_2 - E_1)/h$. Three processes compete:
1. **Absorption:** rate $B_{12}\rho(\nu) N_1$.
2. **Spontaneous emission:** rate $A_{21} N_2$ (random phase/direction).
3. **Stimulated emission:** rate $B_{21}\rho(\nu) N_2$ (exact clone of the incident photon's frequency, phase, polarization, and direction!).

By Einstein detailed balance with thermal radiation, $g_1 B_{12} = g_2 B_{21}$. Let $W_p := B_{21}\rho(\nu) \ge 0$ be the pump rate and $1/\tau_2 = A_{21} + \gamma_{\text{nr}}$ be total upper-state decay. In a **2-level system** ($N_1 + N_2 = N_{\text{tot}}$):
$$\frac{dN_2}{dt} = W_p\!\left(\frac{g_2}{g_1}N_1 - N_2\right) - \frac{N_2}{\tau_2}.$$
Setting $dN_2/dt = 0$ at steady state gives a crisp **`L3` impossibility theorem**:
$$\frac{N_2/g_2}{N_1/g_1} = \frac{W_p \tau_2}{1 + W_p \tau_2} < 1 \qquad \forall\, W_p \in [0, \infty).$$
Net optical amplification requires **population inversion** ($N_2/g_2 > N_1/g_1$). No matter how hard you pump a 2-level system, stimulated downward emission cancels upward absorption and saturates at transparency ($N_2 = N_1$), never net gain!

### 4-Level Inversion & Fabry–Pérot Cavity Threshold (`L3` + Hardware Budget)
Real continuous-wave lasers (HeNe $632.8\text{ nm}$, Nd:YAG $1064\text{ nm}$) decouple pumping from lasing using a **4-level architecture**: pump $E_0 \to E_3$, fast non-radiative drop $E_3 \to E_2$ (long-lived metastable upper laser level, e.g. $\tau_2 \approx 230\ \mu\text{s}$ in Nd:YAG), lasing transition $E_2 \to E_1$, and ultra-fast drainage $E_1 \to E_0$ keeping $N_1 \approx 0$ so inversion $N_2 > N_1$ occurs at low pump power.

Place the gain medium (length $L_g$) between two mirrors of reflectivities $R_1, R_2$ separated by optical length $L_{\text{opt}}$:
- **Standing-wave cavity modes (`L3`):** Only wavelengths fitting an integer number of half-waves ($m\lambda/2 = L_{\text{opt}}$) interfere constructively, giving longitudinal mode spacing (free spectral range) $\Delta f = \frac{c}{2L_{\text{opt}}}$.
- **Lasing threshold (`L3`):** Round-trip amplification must match mirror + internal loss:
  $$R_1 R_2 \exp\!\big(2(g_{\text{th}} - \alpha_i) L_g\big) = 1 \;\xRightarrow{\;\alpha_i = 0\;}\; g_{\text{th}} = \frac{1}{2L_g}\ln\!\left(\frac{1}{R_1 R_2}\right).$$

| Parameter | HeNe Laser ($632.8\text{ nm}$) | Nd:YAG Laser ($1064\text{ nm}$) |
| :--- | :--- | :--- |
| Gain bandwidth $\Delta\nu_g$ | $1.51\text{ GHz}$ (Doppler) | $\sim 150\text{ GHz}$ (homogeneous) |
| Cavity $L$ / Mode spacing $\Delta f$ | $0.30\text{ m}$ / **$500\text{ MHz}$** (2–3 modes) | $0.25\text{ m}$ ($n=1.82$) / **$515\text{ MHz}$** |
| Mirrors $R_1, R_2$ | $99.9\%,\ 99.0\%$ | $99.9\%,\ 95.0\%$ |
| Threshold gain $g_{\text{th}}$ ($\alpha_i = 0$) | **$0.0221\text{ m}^{-1}$** ($0.55\%$/pass) | **$0.523\text{ m}^{-1}$** |
| Cold-cavity finesse $\mathcal{F}$ / $Q$ | $569$ / $5.39 \times 10^8$ | $120$ / $6.56 \times 10^7$ |

---

## 5. Master Implication Audit (Act 4)

| Claim | Verdict | Exact Condition or Counterexample |
| :--- | :---: | :--- |
| $\sigma_x\sigma_p \ge \hbar/2$ $\to$ Result of clumsy measurement disturbance | **$\not\Rightarrow$** | Pure `L3` Cauchy–Schwarz theorem on Fourier dual pairs in $L^2(\mathbb{R})$; holds intrinsically on identically prepared ensembles. |
| TEM electron has $\lambda_{\text{rel}} = 2.5\text{ pm}$ at $200\text{ kV}$ $\to$ Resolution is $2.5\text{ pm}$ | **$\not\Rightarrow$** | Counterexample: Positive spherical aberration $C_s \sim 0.5\text{ mm}$ limits uncorrected Scherzer resolution to $0.20\text{ nm}$ ($\sim 80\lambda_{\text{rel}}$). |
| Particle energy $E < V_0$ $\to$ Zero transmission across finite barrier of width $d$ | **$\not\Rightarrow$** | Exact boundary matching gives nonzero evanescent tunneling $T \sim e^{-2\kappa d} > 0$. |
| Intense optical pumping of a 2-level atom $\to$ Steady-state population inversion ($N_2 > N_1$) | **$\not\Rightarrow$** | Rate-equation theorem (`L3`): $\frac{N_2/g_2}{N_1/g_1} = \frac{W_p\tau_2}{1+W_p\tau_2} < 1$ for all finite $W_p$; saturates at transparency. |
