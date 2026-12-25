import 'katex/dist/katex.min.css';
import './style.css';

import { renderMarkdownWithMath } from './markdown.js';
import { mountCavendishLab } from './labs/cavendish_embed.js';
import {
  mountDipoleLab,
  mountGyroLab,
  mountNmrEchoLab,
  mountScalingLab,
  mountTunnelingLab,
} from './labs/interactive_labs.js';

// Single-source-of-truth Markdown imports straight from /guide/
import act0Md from '../../guide/act0_epistemic_grammar_and_scaling.md?raw';
import act1b1Md from '../../guide/act1_mechanics_foundations.md?raw';
import act1b2Md from '../../guide/act1_beat2_angular_momentum_and_lagrangians.md?raw';
import act2Md from '../../guide/act2_electromagnetism_and_relativity.md?raw';
import act3Md from '../../guide/act3_quantum_spin_and_nmr.md?raw';
import act4Md from '../../guide/act4_continuous_qm_electron_microscope_laser.md?raw';

const LAB_MOUNTERS = {
  'act0-scaling': mountScalingLab,
  'act1-cavendish': mountCavendishLab,
  'act1b2-gyro': mountGyroLab,
  'act2-dipole': mountDipoleLab,
  'act3-nmr-echo': mountNmrEchoLab,
  'act4-tunneling': mountTunnelingLab,
};

const CHAPTERS = [
  {
    id: 'overview',
    code: 'INDEX',
    title: 'Overview & 7-Act Spine',
    shortTitle: 'Curriculum Overview',
    lead: 'An operational, zero-circularity physics monograph tailored for mathematical and DSP fluency—connecting first-principles measurements directly to Cavendish metrology, NMR/MRI, Electron Microscopes, and Lasers.',
    labBadge: '6 LABS',
  },
  {
    id: 'act0',
    code: 'ACT 0',
    title: 'Epistemic Grammar & Scaling',
    shortTitle: 'Epistemic Grammar & Scaling',
    lead: 'Separating operational definitions (L1), empirical postulates (L2), theorems (L3), and regime approximations (L4)—through Buckingham Π, L/λ vs. linearity, capillary length ℓ_c, and Reynolds number Re.',
    prereq: 'Base Metrology (L, T)',
    unlock: 'Scaling & Regime Lab',
    labBadge: 'LAB',
    md: act0Md,
  },
  {
    id: 'act1-beat1',
    code: 'ACT 1 · B1',
    title: 'Operational Mechanics & Cavendish',
    shortTitle: 'Inertial Frames, Mass & Cavendish',
    lead: 'Breaking circularity in inertial frames, Mach mass calibration, and classical force laws—culminating in a full 3D RK4 reverse-engineering of the Cavendish torsion balance.',
    prereq: 'Act 0 (A0.1–A0.7)',
    unlock: '3D Cavendish RK4 Lab',
    labBadge: '3D LAB',
    md: act1b1Md,
  },
  {
    id: 'act1-beat2',
    code: 'ACT 1 · B2',
    title: 'Energy, Angular Momentum & Precession',
    shortTitle: 'Energy, L, Gyroscopes & Noether',
    lead: 'Work–energy vs. exact 1-forms, Weak vs. Strong Newton’s 3rd Law, so(3) gyroscopic precession (the classical root of NMR), Euler–Lagrange equations, and Noether’s Theorem.',
    prereq: 'Act 1 Beat 1 (A1.1–A1.12)',
    unlock: 'Gyroscope Precession Lab',
    labBadge: 'LAB',
    md: act1b2Md,
  },
  {
    id: 'act2',
    code: 'ACT 2',
    title: 'Electromagnetism & Special Relativity',
    shortTitle: 'E&M, Magnetic Dipoles & SR',
    lead: 'Velocity-sweep separation of E and B, Maxwell’s equations, magnetic dipole torque τ = μ × B, Stern–Gerlach gradient force F = ∇(μ·B), Faraday NMR pickup coils, and Lorentz invariance.',
    prereq: 'Act 1 Beats 1–2',
    unlock: 'Dipole & Stern–Gerlach Lab',
    labBadge: 'LAB',
    md: act2Md,
  },
  {
    id: 'act3',
    code: 'ACT 3',
    title: 'Quantum Spin (ℂ²) & Unlock #1: NMR / MRI',
    shortTitle: 'Stern–Gerlach QM & NMR / MRI',
    lead: 'Sequential Stern–Gerlach falsification, Pauli matrices on ℂ², the 1-session Boltzmann thermal polarization bridge (5–10 ppm), Hahn Spin Echoes, and 2D k-space MRI Fourier imaging.',
    prereq: 'Act 2 (Dipoles & Faraday)',
    unlock: 'UNLOCK #1: NMR & MRI Lab',
    labBadge: 'UNLOCK #1',
    md: act3Md,
  },
  {
    id: 'act4',
    code: 'ACT 4',
    title: 'Continuous QM: Electron Microscope & Laser',
    shortTitle: 'Tunneling, TEM & Lasers',
    lead: 'L²(ℝ) Fourier duality and Cauchy–Schwarz uncertainty, relativistic electron diffraction vs. spherical aberration in TEMs, evanescent quantum tunneling, Bosons/Fermions, and 4-level laser inversion.',
    prereq: 'Act 2 (SR) & Act 3 (QM)',
    unlock: 'UNLOCKS: TEM & Laser',
    labBadge: 'UNLOCKS',
    md: act4Md,
  },
];

let activeCleanups = [];

const navList = document.getElementById('nav-list');
const chapterRoot = document.getElementById('chapter-root');
const mobileActLabel = document.getElementById('mobile-act-label');
const sidebar = document.getElementById('sidebar');
const backdrop = document.getElementById('sidebar-backdrop');
const btnMenu = document.getElementById('btn-menu');

function closeMobileNav() {
  sidebar.classList.remove('open');
  backdrop.classList.remove('open');
  btnMenu.setAttribute('aria-expanded', 'false');
}

btnMenu.addEventListener('click', () => {
  const open = !sidebar.classList.contains('open');
  sidebar.classList.toggle('open', open);
  backdrop.classList.toggle('open', open);
  btnMenu.setAttribute('aria-expanded', String(open));
});
backdrop.addEventListener('click', closeMobileNav);

function buildSidebar(activeId) {
  navList.innerHTML = `
    <div class="nav-section-label">Acts 0–4 (Complete + Interactive Labs)</div>
    ${CHAPTERS.map(
      (ch) => `
      <a href="#${ch.id}" class="nav-item ${ch.id === activeId ? 'active' : ''}" data-route="${ch.id}">
        <div class="nav-item-top">
          <span class="nav-code">${ch.code}</span>
          ${ch.labBadge ? `<span class="nav-lab-dot">${ch.labBadge}</span>` : ''}
        </div>
        <span class="nav-title">${ch.shortTitle}</span>
      </a>
    `
    ).join('')}
    <div class="nav-section-label">Upcoming Roadmap</div>
    <div class="nav-item" style="opacity:0.65; cursor:default;">
      <div class="nav-item-top"><span class="nav-code">ACT 5</span><span class="nav-sub">Planned</span></div>
      <span class="nav-title">Thermodynamics, Bio &amp; DNA Seq</span>
    </div>
    <div class="nav-item" style="opacity:0.65; cursor:default;">
      <div class="nav-item-top"><span class="nav-code">ACT 6</span><span class="nav-sub">Planned</span></div>
      <span class="nav-title">Bands, MOSFETs &amp; 3D NAND</span>
    </div>
  `;

  navList.querySelectorAll('a[data-route]').forEach((a) => {
    a.addEventListener('click', () => closeMobileNav());
  });
}

function renderOverview() {
  const actCards = CHAPTERS.slice(1)
    .map(
      (ch) => `
    <a href="#${ch.id}" class="spine-card">
      <div class="spine-card-head">
        <span>${ch.code}</span>
        <span class="spine-status">COMPLETE</span>
      </div>
      <h3>${ch.title}</h3>
      <p>${ch.lead}</p>
      <div class="spine-unlock">Interactive Lab: ${ch.unlock}</div>
    </a>
  `
    )
    .join('');

  return `
    <header class="chapter-header">
      <div class="chapter-kicker">NMR-FIRST EPISTEMIC PHYSICS MONOGRAPH</div>
      <h1>Epistemic Science Guide</h1>
      <p class="chapter-lead">
        Operational definitions and mathematics first. Zero poetic metaphors. Zero circularity. Every formula is tagged by epistemic layer (<span class="ltag l1">L1</span>–<span class="ltag l4">L4</span>), illustrated with vector geometry, and paired with live physics simulations.
      </p>
      <div class="chapter-meta">
        <span><strong>Completed:</strong> Acts 0, 1 (Beats 1 &amp; 2), 2, 3 &amp; 4</span>
        <span><strong>Embedded Labs:</strong> 6 Interactive Simulators (Scaling, 3D Cavendish, Gyroscope, Dipole, NMR Hahn Echo &amp; Quantum Tunneling)</span>
      </div>
    </header>

    <div class="prose">
      <h2>Read the Complete Guide (Acts 0–4)</h2>
      <p>
        Select any chapter below to read with typeset KaTeX mathematics, precision scientific diagrams, implication/counterexample audits, and live interactive experiments embedded directly in the text.
      </p>
      <div class="spine-grid">
        ${actCards}
        <div class="spine-card" style="opacity:0.75; cursor:default;">
          <div class="spine-card-head"><span>ACT 5</span><span class="spine-status planned">PLANNED</span></div>
          <h3>Thermodynamics, Chemistry &amp; Bio-Machines</h3>
          <p>Statistical entropy, Gibbs free energy, chemical kinetics, ATP molecular motors, and DNA sequencing.</p>
          <div class="spine-unlock">Target Unlocks: Bio-Machines &amp; DNA Sequencing</div>
        </div>
        <div class="spine-card" style="opacity:0.75; cursor:default;">
          <div class="spine-card-head"><span>ACT 6</span><span class="spine-status planned">PLANNED</span></div>
          <h3>Condensed Matter, MOSFETs &amp; 3D NAND</h3>
          <p>Bloch bands, Fermi–Dirac statistics, field-effect inversion layers, and Fowler–Nordheim charge-trap flash.</p>
          <div class="spine-unlock">Target Unlock: 3D NAND Flash Memory</div>
        </div>
      </div>

      <h2>Epistemic Contract at a Glance</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Layer</th><th>Meaning</th><th>Falsifiable?</th><th>Example</th></tr>
          </thead>
          <tbody>
            <tr><td><span class="ltag l1">L1</span></td><td><strong>Operational Definition</strong> — lab protocol or exact abbreviation over prior L1s.</td><td>No</td><td>Mach mass ratio, L = r × p, Re = ρvL/η</td></tr>
            <tr><td><span class="ltag l2">L2</span></td><td><strong>Empirical Postulate</strong> — universal falsifiable claim about nature.</td><td>Yes</td><td>Newton 1st/Gravitation, Maxwell, Born Rule</td></tr>
            <tr><td><span class="ltag l3">L3</span></td><td><strong>Mathematical Theorem</strong> — deduction from L1 + L2 + explicit assumptions.</td><td>No (conditional)</td><td>Work–Energy, Noether, Cauchy–Schwarz Uncertainty</td></tr>
            <tr><td><span class="ltag l4">L4</span></td><td><strong>Regime Approximation</strong> — material/asymptotic law with dimensionless bound.</td><td>Yes</td><td>Hooke's law, Fast-spin precession, Bloch T₁/T₂</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderChapter(chIdx) {
  const ch = CHAPTERS[chIdx];
  const prev = chIdx > 0 ? CHAPTERS[chIdx - 1] : null;
  const next = chIdx < CHAPTERS.length - 1 ? CHAPTERS[chIdx + 1] : null;

  const bodyHtml = renderMarkdownWithMath(ch.md);

  return `
    <header class="chapter-header">
      <div class="chapter-kicker">${ch.code}</div>
      <h1>${ch.title}</h1>
      <p class="chapter-lead">${ch.lead}</p>
      <div class="chapter-meta">
        <span><strong>Prerequisites:</strong> ${ch.prereq}</span>
        <span><strong>Interactive Lab:</strong> ${ch.unlock}</span>
      </div>
    </header>

    <div class="prose">${bodyHtml}</div>

    <nav class="chapter-pager" aria-label="Chapter pagination">
      ${
        prev
          ? `<a href="#${prev.id}" class="pager-btn"><span class="pager-dir">← Previous</span><span class="pager-title">${prev.code}: ${prev.shortTitle}</span></a>`
          : '<div></div>'
      }
      ${
        next
          ? `<a href="#${next.id}" class="pager-btn" style="text-align:right;"><span class="pager-dir">Next →</span><span class="pager-title">${next.code}: ${next.shortTitle}</span></a>`
          : ''
      }
    </nav>
  `;
}

function navigate() {
  // Unmount any running WebGL/Canvas labs cleanly
  for (const fn of activeCleanups) {
    try {
      fn();
    } catch (_) {
      // ignore teardown errors
    }
  }
  activeCleanups = [];

  const hash = (window.location.hash || '#overview').replace('#', '');
  const idx = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === hash)
  );
  const ch = CHAPTERS[idx];

  buildSidebar(ch.id);
  mobileActLabel.textContent = ch.code;
  document.title = `${ch.code} · ${ch.title} — Epistemic Science Guide`;

  chapterRoot.innerHTML = ch.id === 'overview' ? renderOverview() : renderChapter(idx);
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Mount interactive labs embedded in this chapter
  chapterRoot.querySelectorAll('.lab-mount').forEach((slot) => {
    const labId = slot.dataset.lab;
    const mounter = LAB_MOUNTERS[labId];
    if (mounter) {
      const cleanup = mounter(slot);
      if (typeof cleanup === 'function') activeCleanups.push(cleanup);
    }
  });
}

window.addEventListener('hashchange', navigate);
navigate();
