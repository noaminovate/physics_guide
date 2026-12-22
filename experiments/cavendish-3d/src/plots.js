/**
 * High-DPI 2D Instrument Canvases:
 * 1. Live Laser Oscilloscope: theta(t) [mrad] & laser spot s(t) [mm]
 * 2. 1/r^2 Log-Log Regression Proof: ln(|Delta theta|) vs ln(r)
 */

export function drawOscilloscope(canvas, history, thetaEqTheory, boomMode, D) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#090e17';
  ctx.fillRect(0, 0, w, h);

  const padL = 46;
  const padR = 46;
  const padT = 14;
  const padB = 22;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  // Determine vertical scale dynamically (min +-12 mrad)
  let maxAbsMrad = 12;
  for (const pt of history) {
    const mrad = Math.abs(pt.theta * 1000);
    if (mrad * 1.25 > maxAbsMrad) maxAbsMrad = mrad * 1.25;
  }
  const eqMrad = thetaEqTheory * 1000;
  if (Math.abs(eqMrad) * 1.35 > maxAbsMrad) maxAbsMrad = Math.abs(eqMrad) * 1.35;
  maxAbsMrad = Math.ceil(maxAbsMrad / 2) * 2;

  const yOfMrad = (mrad) => padT + plotH * (0.5 - mrad / (2 * maxAbsMrad));

  // Grid lines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
  ctx.lineWidth = 1;
  ctx.font = '10px "JetBrains Mono", monospace';

  const yTicks = [-maxAbsMrad, -maxAbsMrad / 2, 0, maxAbsMrad / 2, maxAbsMrad];
  for (const yt of yTicks) {
    const y = yOfMrad(yt);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(padL + plotW, y);
    ctx.stroke();

    // Left axis: mrad
    ctx.fillStyle = '#8ea0b8';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(yt.toFixed(0), padL - 6, y);

    // Right axis: laser spot s in mm (2 * D * theta)
    const spotMm = 2 * D * yt; // since D in m and yt in mrad -> 2*D*yt in mm
    ctx.fillStyle = '#ff6b86';
    ctx.textAlign = 'left';
    ctx.fillText(spotMm.toFixed(0), padL + plotW + 6, y);
  }

  // Axis titles
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('θ (mrad)', 4, 2);
  ctx.fillStyle = '#ff6b86';
  ctx.textAlign = 'right';
  ctx.fillText('s (mm)', w - 4, 2);

  // Zero centerline stronger
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.beginPath();
  ctx.moveTo(padL, yOfMrad(0));
  ctx.lineTo(padL + plotW, yOfMrad(0));
  ctx.stroke();

  // Equilibrium target dashed line
  if (boomMode !== '0') {
    const yEq = yOfMrad(eqMrad);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.7)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, yEq);
    ctx.lineTo(padL + plotW, yEq);
    ctx.stroke();
    ctx.restore();
  }

  // Time span
  if (history.length < 2) {
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Running RK4 integrator...', padL + plotW / 2, padT + plotH / 2);
    return;
  }

  const tEnd = history[history.length - 1].t;
  const tSpan = Math.max(tEnd - history[0].t, 300);
  const tStart = tEnd - tSpan;
  const xOfT = (t) => padL + ((t - tStart) / tSpan) * plotW;

  // Vertical time grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  for (let i = 0; i <= 4; i++) {
    const tx = tStart + (i / 4) * tSpan;
    const x = xOfT(tx);
    ctx.beginPath();
    ctx.moveTo(x, padT);
    ctx.lineTo(x, padT + plotH);
    ctx.stroke();
    ctx.fillText(`${Math.round(tx)}s`, x, padT + plotH + 5);
  }

  // Waveform trace
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  let started = false;
  for (const pt of history) {
    const x = xOfT(pt.t);
    const y = yOfMrad(pt.theta * 1000);
    if (!started) {
      ctx.moveTo(x, y);
      started = true;
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();

  // Live laser cursor dot at right edge
  const last = history[history.length - 1];
  const lx = xOfT(last.t);
  const ly = yOfMrad(last.theta * 1000);
  ctx.fillStyle = '#ff3b5c';
  ctx.beginPath();
  ctx.arc(lx, ly, 3.6, 0, Math.PI * 2);
  ctx.fill();
}

export function drawLogLogPlot(canvas, records, fitRaw, fitCorr) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#090e17';
  ctx.fillRect(0, 0, w, h);

  const padL = 48;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  ctx.font = '10px "JetBrains Mono", monospace';

  if (records.length === 0) {
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      'Click "Run 6-Point r Sweep" or log measurements at varying r',
      padL + plotW / 2,
      padT + plotH / 2
    );
    return;
  }

  const xs = records.map((d) => Math.log(d.r));
  const ysAll = records.flatMap((d) => [Math.log(d.dtheta), Math.log(d.dthetaCorr)]);
  let xMin = Math.min(...xs) - 0.1;
  let xMax = Math.max(...xs) + 0.1;
  let yMin = Math.min(...ysAll) - 0.2;
  let yMax = Math.max(...ysAll) + 0.2;
  if (xMax - xMin < 0.2) {
    xMin -= 0.15;
    xMax += 0.15;
  }
  if (yMax - yMin < 0.3) {
    yMin -= 0.2;
    yMax += 0.2;
  }

  const xMap = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const yMap = (y) => padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  // Grid & axes
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const xv = xMin + (i / 4) * (xMax - xMin);
    const x = xMap(xv);
    ctx.beginPath();
    ctx.moveTo(x, padT);
    ctx.lineTo(x, padT + plotH);
    ctx.stroke();
    ctx.fillStyle = '#8ea0b8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(xv.toFixed(2), x, padT + plotH + 4);

    const yv = yMin + (i / 4) * (yMax - yMin);
    const y = yMap(yv);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(padL + plotW, y);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(yv.toFixed(1), padL - 5, y);
  }

  // Axis labels
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText('ln(r / m)', padL + plotW / 2, h - 2);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('ln|Δθ|', 4, 2);

  // Fit line (corrected — green)
  if (fitCorr) {
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(xMap(xMin), yMap(fitCorr.slope * xMin + fitCorr.intercept));
    ctx.lineTo(xMap(xMax), yMap(fitCorr.slope * xMax + fitCorr.intercept));
    ctx.stroke();
  }

  // Fit line (raw — amber dashed)
  if (fitRaw) {
    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(xMap(xMin), yMap(fitRaw.slope * xMin + fitRaw.intercept));
    ctx.lineTo(xMap(xMax), yMap(fitRaw.slope * xMax + fitRaw.intercept));
    ctx.stroke();
    ctx.restore();
  }

  // Data points
  for (const rec of records) {
    const x = xMap(Math.log(rec.r));
    const yRaw = yMap(Math.log(rec.dtheta));
    const yCorr = yMap(Math.log(rec.dthetaCorr));

    // Raw point (amber hollow circle)
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, yRaw, 3.6, 0, Math.PI * 2);
    ctx.stroke();

    // Corrected point (green filled circle)
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(x, yCorr, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Compact Legend
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#34d399';
  ctx.fillText('● Corrected (1−β, r_eff)', padL + plotW - 4, padT + 2);
  ctx.fillStyle = '#fbbf24';
  ctx.fillText('○ Raw Δθ(r)', padL + plotW - 4, padT + 14);
}
