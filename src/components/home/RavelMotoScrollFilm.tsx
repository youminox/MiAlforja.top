"use client";

import { useEffect, useRef } from "react";

/**
 * Exact 361-frame sky hex palette from the Ravel rebuild specification
 * (6 hex digits per frame, frame 0..360) for seamless non-cropped mobile sky continuity.
 */
const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

const OVERLAY_TIMINGS = {
  s0: [-1, -0.5, 0.3, 0.55],
  s1: [1.4, 1.65, 2.05, 2.25],
  s2: [2.85, 3.1, 3.55, 3.75],
  s3: [4.2, 4.32, 4.55, 4.68],
  s4: [5.15, 5.5, 9, 10],
} as const;

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

function drawMotoSilhouette(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  tiltRad: number,
  luggageColor: string,
  accentColor: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tiltRad);
  ctx.scale(scale, scale);

  // Ground shadow
  ctx.fillStyle = "rgba(16, 13, 12, 0.16)";
  ctx.beginPath();
  ctx.ellipse(0, 56, 108, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rear & Front tires
  for (const wx of [-62, 64]) {
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.arc(wx, 28, 25, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#ece0d8";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(wx, 28, 13, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Chassis & tank silhouette
  ctx.fillStyle = "#100d0c";
  ctx.beginPath();
  ctx.moveTo(-64, 24);
  ctx.lineTo(-22, -6);
  ctx.lineTo(18, -14);
  ctx.lineTo(48, -32);
  ctx.lineTo(66, 22);
  ctx.lineTo(36, 26);
  ctx.lineTo(14, 24);
  ctx.lineTo(-18, 24);
  ctx.closePath();
  ctx.fill();

  // Windscreen + Handlebars
  ctx.strokeStyle = "#100d0c";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(42, -26);
  ctx.lineTo(54, -56);
  ctx.moveTo(36, -34);
  ctx.lineTo(28, -46);
  ctx.stroke();

  // Rider silhouette
  ctx.fillStyle = "#100d0c";
  ctx.beginPath();
  ctx.arc(4, -58, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-14, -10);
  ctx.quadraticCurveTo(-4, -44, 18, -44);
  ctx.lineTo(30, -34);
  ctx.lineTo(8, -10);
  ctx.closePath();
  ctx.fill();

  // Side pannier / saddlebag
  ctx.fillStyle = luggageColor;
  ctx.strokeStyle = "#100d0c";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(-86, -12, 46, 34, 6);
  ctx.fill();
  ctx.stroke();

  // Top case / Roll bag
  ctx.fillStyle = accentColor;
  ctx.beginPath();
  ctx.roundRect(-84, -40, 36, 24, 6);
  ctx.fill();
  ctx.stroke();

  // Tank bag
  ctx.fillStyle = accentColor;
  ctx.beginPath();
  ctx.roundRect(12, -26, 22, 13, 4);
  ctx.fill();
  ctx.stroke();

  // Crimson tie-down strap highlight
  ctx.strokeStyle = "#c8101a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-70, -12);
  ctx.lineTo(-70, 22);
  ctx.moveTo(-54, -12);
  ctx.lineTo(-54, 22);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws a 16:9 motorcycle touring & luggage scroll film frame (1600x900 virtual coordinates)
 * faithful to Ravel's 5-act tactile pacing adapted to MiAlforja.top:
 * 0-3.5s: Cream hills, winding mountain pass, red touring route trail & loaded ADV bike
 * 3.5-6.2s: Deep cobalt coastal storm waves (#0a2a9c) proving waterproof luggage ("Cobalto.")
 * 6.2-9.2s: Warm ochre off-road desert dunes (#7a4a00) with lightweight rackless bags ("Tierra.")
 * 9.2-12.2s: Rapid pullback revealing all 3 terrain bands mapped across a saddlebag chassis diagram ("Espera.")
 * 12.2-15.0s: Warm reveal of three motorcycle travelers framed below "Una / alforja."
 */
function renderMotoSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const pCobalt = seg(t, 2.2, 4.9) * (1 - seg(t, 5.8, 7.6));
  const pOchre = seg(t, 5.4, 7.2) * (1 - seg(t, 8.6, 10.6));
  const pPullback = seg(t, 8.2, 11.4);
  const pReveal = seg(t, 11.1, 14.3);

  // Subtle topographic elevation lines
  ctx.save();
  ctx.strokeStyle = "rgba(16, 13, 12, 0.055)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    const cy = 200 + i * 95;
    for (let x = 0; x <= W; x += 40) {
      const y = cy + Math.sin(x * 0.003 + t * 0.35 + i) * 24;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // ACT 1: Cream cable-ridge hills & winding asphalt pass
  const creamAlpha = 1 - seg(t, 3.0, 4.8);
  if (creamAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = creamAlpha;

    // Back hill
    ctx.fillStyle = "#dfd0c5";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 32) {
      const y = 515 + Math.sin(x * 0.0032 - t * 0.4) * 65 + Math.cos(x * 0.0018) * 35;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Front textured touring hill
    ctx.fillStyle = "#d3c0b3";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 28) {
      const y = 635 + Math.sin(x * 0.0042 + t * 0.55) * 48;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Winding crimson route strap across hills
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    const trailEndX = 360 + seg(t, 0, 3.4) * 1020;
    for (let x = 80; x <= trailEndX; x += 20) {
      const y = 655 + Math.sin(x * 0.0042 + t * 0.55) * 44 - 18;
      if (x === 80) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Touring motorcycle riding the ridge
    const bikeX = clamp(trailEndX, 240, 1260);
    const bikeY = 632 + Math.sin(bikeX * 0.0042 + t * 0.55) * 44;
    const slope = Math.cos(bikeX * 0.0042 + t * 0.55) * 0.14;
    drawMotoSilhouette(ctx, bikeX, bikeY - 26, 1.35, slope, "#ece0d8", "#100d0c");

    // Foreground oversized red strap spool / route marker ball
    const ballX = 820 + seg(t, 0, 2.8) * 420;
    const ballY = 600 - Math.sin(seg(t, 0, 2.8) * Math.PI) * 110;
    const ballR = 84 * (1 - seg(t, 1.5, 3.6) * 0.52);
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#7d070d";
    ctx.lineWidth = 4;
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.arc(ballX + k * 9, ballY, ballR * 0.72, -0.6 + t, 1.8 + t);
      ctx.stroke();
    }

    ctx.restore();
  }

  // ACT 2: Cobalt Atlantic coastal storm waves (#0a2a9c) — Waterproof luggage beat
  if (pCobalt > 0.01) {
    ctx.save();
    ctx.globalAlpha = pCobalt;

    // Deep cobalt ocean wave bands
    const waveColors = ["#153cc4", "#0a2a9c", "#071d70"];
    waveColors.forEach((col, wIdx) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 28) {
        const y =
          500 +
          wIdx * 95 +
          Math.sin(x * 0.0055 + t * 1.4 + wIdx * 1.3) * (46 - wIdx * 6) +
          Math.cos(x * 0.002 - t) * 20;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
    });

    // Diagonal rain streaks
    ctx.strokeStyle = "rgba(236, 224, 216, 0.28)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 36; i++) {
      const rx = ((i * 57 + t * 220) % (W + 120)) - 60;
      const ry = ((i * 89 + t * 340) % 620) + 40;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 18, ry + 48);
      ctx.stroke();
    }

    // Crimson waterproof route line slicing the storm
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(0, 610);
    ctx.bezierCurveTo(420, 480, 960, 660, 1600, 520);
    ctx.stroke();

    // Waterproof bike riding coastal highway crest
    const cx = 420 + seg(t, 3.2, 6.2) * 320;
    const cy = 530 + Math.sin(cx * 0.0055 + t * 1.4) * 32;
    drawMotoSilhouette(ctx, cx, cy - 28, 1.42, -0.05, "#0a2a9c", "#ece0d8");

    ctx.restore();
  }

  // ACT 3: Ochre off-road dunes (#7a4a00) — Soft Rackless Trail Adventure beat
  if (pOchre > 0.01) {
    ctx.save();
    ctx.globalAlpha = pOchre;

    const duneColors = ["#c8933b", "#9b6412", "#7a4a00"];
    duneColors.forEach((col, dIdx) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 32) {
        const y =
          495 +
          dIdx * 100 +
          Math.sin(x * 0.0038 - t * 0.9 + dIdx) * 58 +
          Math.cos(x * 0.0019) * 28;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
    });

    // Crimson track weaving down the dune
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(0, 580);
    ctx.bezierCurveTo(480, 690, 980, 460, 1600, 640);
    ctx.stroke();

    // Trail bike descending ochre track with soft rackless saddlebags
    const tx = 1040 - seg(t, 6.0, 9.2) * 260;
    const ty = 550 + Math.sin(tx * 0.0038 - t * 0.9) * 42;
    drawMotoSilhouette(ctx, tx, ty - 24, 1.45, 0.08, "#7a4a00", "#c8101a");

    ctx.restore();
  }

  // ACT 4: Pullback revealing stacked terrain bands integrated into a technical pannier silhouette
  if (pPullback > 0.01 && pReveal < 0.98) {
    ctx.save();
    ctx.globalAlpha = pPullback * (1 - seg(t, 12.2, 13.8));
    const scale = 1.65 - seg(t, 8.8, 12.2) * 0.75;

    ctx.translate(W / 2, H / 2 + 40);
    ctx.scale(scale, scale);

    // Outer structured pannier shell containing the 3 terrain bands
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-270, -180, 540, 360, 34);
    ctx.clip();

    // Cream band
    ctx.fillStyle = "#dfd0c5";
    ctx.fillRect(-270, -180, 540, 120);
    // Cobalt band
    ctx.fillStyle = "#0a2a9c";
    ctx.fillRect(-270, -60, 540, 120);
    // Ochre band
    ctx.fillStyle = "#7a4a00";
    ctx.fillRect(-270, 60, 540, 120);

    // Continuous crimson strap crossing all three bands
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(-290, -120);
    ctx.bezierCurveTo(-80, -30, 110, 40, 290, 125);
    ctx.stroke();
    ctx.restore();

    // Hardware frame + corner bumpers
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.roundRect(-270, -180, 540, 360, 34);
    ctx.stroke();

    // Top latch & handle
    ctx.fillStyle = "#100d0c";
    ctx.beginPath();
    ctx.roundRect(-75, -206, 150, 26, 10);
    ctx.fill();

    // Center crimson buckle emblem
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(0, 0, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ece0d8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  // ACT 5: Final Reveal — Three touring riders framed warmly below "Una / alforja."
  if (pReveal > 0.01) {
    ctx.save();
    ctx.globalAlpha = pReveal;

    // Warm horizon band
    ctx.fillStyle = "#d9c6ba";
    ctx.fillRect(0, 640, W, 260);

    // Left: Cobalt waterproof touring setup
    drawMotoSilhouette(ctx, 430, 620, 1.32, 0, "#0a2a9c", "#ece0d8");
    // Center: Hero patterned multi-terrain luggage setup
    drawMotoSilhouette(ctx, 800, 610, 1.58, 0, "#c8101a", "#100d0c");
    // Right: Ochre adventure rackless setup
    drawMotoSilhouette(ctx, 1170, 620, 1.32, 0, "#7a4a00", "#ece0d8");

    // Continuous crimson route horizon ribbon linking all three motorcycles
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(160, 725);
    ctx.bezierCurveTo(520, 690, 1080, 755, 1440, 718);
    ctx.stroke();

    ctx.restore();
  }
}

export default function RavelMotoScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const ballRef = useRef<HTMLDivElement | null>(null);
  const sayRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const virtualCanvas = document.createElement("canvas");
    virtualCanvas.width = 1600;
    virtualCanvas.height = 900;
    const vctx = virtualCanvas.getContext("2d", { alpha: false });
    if (!vctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let stageHeight = window.innerHeight || 900;
    let cssW = window.innerWidth || 1280;
    let cssH = stageHeight;
    let dpr = 1;
    let isMobile = false;

    let s = 0;
    let lastDrawnS = -999;
    let lastTime = performance.now();
    let rafId = 0;

    function layout() {
      if (!canvas) return;
      stageHeight = Math.max(1, window.innerHeight);
      cssW = Math.max(1, window.innerWidth);
      cssH = stageHeight;
      isMobile = cssW <= 760 || (cssH > cssW && cssW <= 900);
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 2 : 1.5);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      lastDrawnS = -999;
    }

    function updateOverlays(currS: number) {
      const entries: { el: HTMLDivElement | null; t: readonly [number, number, number, number] }[] =
        [
          { el: sayRefs.current[0], t: OVERLAY_TIMINGS.s0 },
          { el: sayRefs.current[1], t: OVERLAY_TIMINGS.s1 },
          { el: sayRefs.current[2], t: OVERLAY_TIMINGS.s2 },
          { el: sayRefs.current[3], t: OVERLAY_TIMINGS.s3 },
          { el: sayRefs.current[4], t: OVERLAY_TIMINGS.s4 },
        ];

      for (const { el, t } of entries) {
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = t;
        const visible = currS >= inFrom && currS <= outTo;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ln > span");
        lines.forEach((span, n) => {
          if (reducedMotion) {
            span.style.transform = "translateY(0%)";
            return;
          }
          const gap = (inTo - inFrom) * 0.18 * n;
          const a = easeOutCubic(seg(currS, inFrom + gap, inTo + gap));
          const b = seg(currS, outFrom, outTo);
          const pct = (1 - a - b * b) * 112;
          span.style.transform = `translateY(${pct.toFixed(2)}%)`;
        });

        const fades = el.querySelectorAll<HTMLElement>("[data-fade]");
        fades.forEach((node) => {
          if (reducedMotion) {
            node.style.opacity = "1";
            return;
          }
          const a = easeOutCubic(seg(currS, inFrom, inTo));
          const b = seg(currS, outFrom, outTo);
          node.style.opacity = (a * (1 - b)).toFixed(3);
        });
      }
    }

    function drawFrame(currS: number) {
      if (!ctx || !vctx) return;

      let t: number;
      if (reducedMotion) {
        if (currS < 0.9) t = 0;
        else if (currS < 2.5) t = 5.04;
        else if (currS < 4.0) t = 7.625;
        else if (currS < 5.0) t = 11.0;
        else t = 15.0;
      } else {
        t = evalFilmTime(clamp(currS, 0, 6));
      }

      renderMotoSceneToVirtual(vctx, t);

      const cw = canvas!.width;
      const ch = canvas!.height;
      const frameIdx = clamp(Math.round(t * 24), 0, 360);
      const sky = getSkyColor(frameIdx);

      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, cw, ch);

      if (isMobile) {
        const zoom = evalZoom(t);
        const pan = evalPan(t);
        const drawnW = cw / zoom;
        const drawnH = drawnW * (900 / 1600);
        const x = clamp(cw / 2 - pan * drawnW, cw - drawnW, 0);
        const y = ch - drawnH;
        ctx.drawImage(virtualCanvas, x, y, drawnW, drawnH);

        // Seamless 13% top edge sky fade so no horizon seam appears
        const grad = ctx.createLinearGradient(0, y, 0, y + drawnH * 0.13);
        grad.addColorStop(0, sky);
        grad.addColorStop(1, "rgba(228, 217, 212, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, y - 2, cw, drawnH * 0.14);
      } else {
        const scale = Math.max(cw / 1600, ch / 900);
        const dw = 1600 * scale;
        const dh = 900 * scale;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;
        ctx.drawImage(virtualCanvas, dx, dy, dw, dh);
      }
    }

    function updateRail(currS: number) {
      const rail = railRef.current;
      const ball = ballRef.current;
      if (!rail || !ball) return;
      const p = clamp(currS / 6, 0, 1);
      const railH = Math.max(1, rail.clientHeight - 22);
      ball.style.transform = `translateY(${(p * railH).toFixed(1)}px) rotate(${(p * 900).toFixed(
        1
      )}deg)`;
      rail.style.opacity = currS > 6.3 ? "0" : "1";
    }

    function tick(now: number) {
      const dt = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const goal = window.scrollY / stageHeight;
      if (reducedMotion) {
        s = goal;
      } else {
        const diff = goal - s;
        if (Math.abs(diff) < 0.0003) s = goal;
        else s += diff * (1 - Math.exp(-dt / 0.1));
      }

      if (Math.abs(s - lastDrawnS) > 0.0001) {
        lastDrawnS = s;
        window.dispatchEvent(new CustomEvent("mialforja-film-scroll", { detail: { s } }));
        updateRail(s);
        if (s <= 7.1) {
          drawFrame(s);
          updateOverlays(s);
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    s = window.scrollY / stageHeight;
    drawFrame(s);
    updateOverlays(s);
    updateRail(s);

    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout, { passive: true });
    document.fonts?.ready.then(layout).catch(() => {});
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Progress Rail with Rolling Crimson Strap Wheel */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={ballRef} className="ravel-rail-ball">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path
              d="M4.5 9.5C8 7 15.5 7 19.5 9.5M4.5 14.5C8.5 17 15.5 17 19.5 14.5M9 3.5C12.5 8 12.5 16 9 20.5M15 3.5C11.5 8 11.5 16 15 20.5M3 12C8 10 16 14 21 12"
              stroke="#7d070d"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div className="ravel-stage">
          <canvas
            id="film"
            ref={canvasRef}
            role="img"
            aria-label="Secuencia interactiva de una motocicleta viajera recorriendo colinas, costa de lluvia y dunas con alforjas y maletas equilibradas"
          />

          {/* s0: Opening headline */}
          <div
            id="s0"
            ref={(el) => {
              sayRefs.current[0] = el;
            }}
            className="ravel-say"
          >
            <div
              className="ravel-say-s0 absolute"
              style={{ left: "var(--pad)", top: "14%", maxWidth: "min(90vw, 980px)" }}
            >
              <h1
                className="ravel-h"
                style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
              >
                <span className="ln">
                  <span>Todo empieza</span>
                </span>
                <span className="ln">
                  <span>con una ruta.</span>
                </span>
              </h1>
              <p className="sub" style={{ marginTop: "0.9em" }}>
                <span className="ln">
                  <span>Equipaje real para viajar en moto sin límites.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s1: Cobalt waterproof beat */}
          <div
            id="s1"
            ref={(el) => {
              sayRefs.current[1] = el;
            }}
            className="ravel-say"
          >
            <div
              className="ravel-say-s1 absolute"
              style={{ left: "45%", top: "34%", maxWidth: "min(86vw, 680px)" }}
            >
              <h2 className="big" style={{ color: "var(--cobalt)" }}>
                <span className="ln">
                  <span>Cobalto.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Estanco cuando arrecia la lluvia.</span>
                </span>
              </p>
              <div data-fade="" className="mt-2">
                <a href="#blando" className="more">
                  Ver equipaje impermeable
                </a>
              </div>
            </div>
          </div>

          {/* s2: Ochre trail/dunes beat */}
          <div
            id="s2"
            ref={(el) => {
              sayRefs.current[2] = el;
            }}
            className="ravel-say"
          >
            <div
              className="ravel-say-s2 absolute"
              style={{ left: "var(--pad)", top: "13%", maxWidth: "min(86vw, 680px)" }}
            >
              <h2 className="big" style={{ color: "var(--ochre)" }}>
                <span className="ln">
                  <span>Tierra.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Ligero para pistas, firme en cada curva.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s3: Pullback beat */}
          <div
            id="s3"
            ref={(el) => {
              sayRefs.current[3] = el;
            }}
            className="ravel-say"
          >
            <p
              className="ravel-say-s3 absolute font-black tracking-[-0.055em] text-white drop-shadow-[0_2px_16px_rgba(16,13,12,0.55)]"
              style={{ left: "62%", top: "60%", fontSize: "clamp(34px, 4.6vw, 84px)" }}
            >
              <span className="ln">
                <span>Espera.</span>
              </span>
            </p>
          </div>

          {/* s4: Final reveal */}
          <div
            id="s4"
            ref={(el) => {
              sayRefs.current[4] = el;
            }}
            className="ravel-say"
          >
            <h2
              className="ravel-say-s4-h2 ravel-h absolute flex items-center justify-between"
              style={{
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Una</span>
              </span>
              <span className="ln">
                <span>alforja.</span>
              </span>
            </h2>

            <p
              className="ravel-say-s4-sub sub absolute"
              style={{ left: "var(--pad)", bottom: "36px", maxWidth: "12em" }}
            >
              <span className="ln">
                <span>Todo tu viaje, equilibrado en tu moto.</span>
              </span>
            </p>

            <div
              data-fade=""
              className="ravel-say-s4-btn absolute"
              style={{ right: "calc(var(--pad) + 36px)", bottom: "32px" }}
            >
              <a href="#compatibilidad" className="btn">
                Probar mi moto
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
