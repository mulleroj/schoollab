// The same 420 × 360 coordinate system and visible-time clock as the globe.
const tau = Math.PI * 2;
const lap = 12;
const angularSpeed = tau / lap;
const flightAngle = (seconds: number) => seconds * angularSpeed - .24;
const gold = "#ffda78";
const ivory = "#fff9e6";
const red = "#f42739";
const paths = new Map<string, Path2D>();

function path(data: string) {
  let shape = paths.get(data);
  if (!shape) {
    shape = new Path2D(data);
    paths.set(data, shape);
  }
  return shape;
}

type Pen = CanvasRenderingContext2D;

function paint(ctx: Pen, d: string, fill: string, stroke = "", width = 1.4) {
  const shape = path(d);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill(shape);
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke(shape);
  }
}

function dot(ctx: Pen, x: number, y: number, radius: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, tau);
  ctx.fill();
}

function sleigh(ctx: Pen, toss: number) {
  // Sack, presents, coat and mittens.
  paint(ctx, "M-34 5Q-40-14-23-15L-28-21L-15-20L-19-15Q-8-13-9 5Z", "#bd4027", gold);
  paint(ctx, "M-31-8l13-4 4 15-13 3Z", "#0ab49e", ivory);
  paint(ctx, "M-24-10l4 14M-29-3l13-4M-24-10q-11-7-8-1t8 1q2-9 5-6t-5 6", "", gold, 2);
  paint(ctx, "M-13 7Q-12-11 0-13Q10-13 14-4L24-7L27 2L5 9Z", "#b60827", red, 2);
  paint(ctx, "M20-6L23 1", "", ivory, 4);
  dot(ctx, 26, -5, 3.8, "#133b40");
  // Hat, face and beard.
  paint(ctx, "M-10-20Q-11-6 2-5Q19 3 19-17L12-23Z", ivory, "#ffdeaa");
  dot(ctx, 5, -20, 10, "#ffb17a");
  paint(ctx, "M-12-21Q-13-29-22-24Q-10-44 8-33L14-26Z", red, "#ffd287");
  paint(ctx, "M-11-22Q1-29 14-25", "", ivory, 5.6);
  dot(ctx, -22, -24, 4.1, ivory);
  dot(ctx, 9, -21, 1.55, "#371c20");
  dot(ctx, 15, -18, 3, "#ff7755");
  paint(ctx, "M14-16Q11-20 1-14Q10-11 14-16Z", ivory);
  // Santa reaches back to toss a parcel while his other hand holds the reins.
  if (toss > 0) {
    ctx.save();
    ctx.translate(-5, -4);
    ctx.rotate(.85 * toss - .4);
    ctx.scale(toss, 1);
    paint(ctx, "M0 0L-18 0", "", "#c4072c", 7);
    paint(ctx, "M-17-3V3", "", ivory, 3);
    dot(ctx, -22, 0, 4, "#133b40");
    ctx.restore();
  }
  // Gilt runners and curled prow.
  paint(ctx, "M-27 13l-2 8M18 11l4 10M-38 19q1 3 7 3H30Q44 22 41 13Q39 9 36 13", "", gold, 2.2);
  paint(ctx, "M-38-5Q-30-10-17 0Q-3 9 19 0Q24-12 34-7Q40-3 33 0Q31 15 13 15H-19Q-32 15-38-5Z", "#c4072c", gold, 2);
  paint(ctx, "M-34-4Q-27-4-18 4Q4 14 29-3", "", red, 3);
  paint(ctx, "M-20 14Q-32 6-24 3Q-17 2-19 8Q-21 11-23 7", "", gold);
  paint(ctx, "M0 5L2 9L6 10L2 11L0 15L-2 11L-6 10L-2 9Z", ivory);
}

function deer(ctx: Pen, beat: number, lead: boolean) {
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      ctx.save();
      ctx.translate(end * 8, 2);
      ctx.scale(end, 1);
      ctx.rotate(.35 * side * Math.sin(beat) - .18);
      paint(ctx, end > 0 ? "M0 0L6 7L15 6" : "M0 0L4 8L13 12", "", side > 0 ? "#ffc17f" : "#b7623e", 2.7);
      ctx.restore();
    }
  }
  paint(ctx, "M-13-1Q-19 0-20-6L-11-4", ivory);
  paint(ctx, "M-14 0C-12-12 5 1 10-13L15-12Q14 5 5 5Q-13 8-14 0Z", "#b96739", "#ffc081");
  paint(ctx, "M14-11Q16-2 8 3L7-5Z", ivory);
  paint(ctx, "M13-16Q4-20 4-28M9-19L1-20L-2-24M10-20L10-26M3-20L0-27M13-16L15-25M15-21L19-24", "", gold, 1.9);
  paint(ctx, "M10-13Q4-13 3-17L10-16Q15-22 19-16L25-14Q24-7 12-10Z", "#d9884a", "#ffe4ae");
  dot(ctx, 17, -15, 1.35, "#311e26");
  dot(ctx, 24, -14, lead ? 3 : 2, lead ? "#ff3744" : "#462024");
  paint(ctx, "M8-9L15-6", "", red, 3.4);
  dot(ctx, 14, -5, 2, gold);
}

function orbit(a: number) {
  const depth = Math.cos(a);
  const x = 170 * Math.sin(a);
  const y = 62 * depth - .32 * x;
  return { x, y, depth };
}

function pose(a: number) {
  const { x, y, depth } = orbit(a);
  const size = .78 + .22 * depth;
  const facing = Math.tanh(9 * depth);
  const dx = 170 * depth, dy = -62 * Math.sin(a) - .32 * dx;
  const tilt = Math.atan2(dy * facing, Math.abs(dx) + 35);
  const width = facing * size * (.36 + .64 * Math.abs(depth));
  return { x, y, depth, size, tilt, width };
}

// Release only on the near side of the globe. Reconstruct each flight from
// the lab clock so pausing or skipping frames never changes its trajectory.
const presents = [
  { at: .35, paper: "#ed2451", ribbon: gold, spin: -1.5 },
  { at: 1.2, paper: "#00a993", ribbon: ivory, spin: 1.8 },
  { at: 2, paper: "#ffba32", ribbon: "#c81943", spin: -2 },
  { at: 2.85, paper: "#9654e8", ribbon: gold, spin: 1.4 },
  { at: 11.45, paper: "#00a993", ribbon: gold, spin: 1.6 },
];

function throwPresents(ctx: Pen, seconds: number) {
  let toss = 0;
  for (const { at, paper, ribbon, spin } of presents) {
    const age = seconds - at - lap * Math.floor((seconds - at + .24) / lap);
    if (seconds < at - .24 || age > 1.45) continue;
    if (age < .24) toss = Math.cos(age * Math.PI / .48) ** 2;
    if (age < 0) continue;

    const start = pose(flightAngle(at));
    const c = Math.cos(start.tilt), s = Math.sin(start.tilt);
    // Project the mitten into globe coordinates, then add a backwards throw
    // to the sleigh's horizontal velocity and let gravity take over.
    const x0 = start.x - 31 * start.width * c + 14 * start.size * s;
    const y0 = start.y - 31 * start.width * s - 14 * start.size * c;
    const vx = 170 * angularSpeed * start.depth - 112;
    const vy = -78 + spin * 5;
    const x = x0 + vx * age;
    const y = y0 + (vy + 94 * age) * age;
    ctx.save();
    ctx.globalAlpha = Math.min(1, age * 10, (1.45 - age) * 4);
    ctx.translate(x, y);
    for (let i = 1; i <= 3; i++) {
      const dt = i * .065;
      if (age > dt) dot(ctx, -vx * dt, (94 * dt - vy - 188 * age) * dt, 2.6 - i * .5, gold);
    }
    ctx.rotate(start.tilt + spin * age);
    const size = start.size * (1 - .2 * age);
    ctx.scale(size, size);
    paint(ctx, "M-10-6H10V10H-10Z", paper, "#381b35", 2);
    paint(ctx, "M-11-8H11V-3H-11Z", paper, ivory, 1);
    paint(ctx, "M-2-8H2V10H-2Z", ribbon);
    paint(ctx, "M0-8Q-12-9-7-14Q-3-17 0-8Q3-17 7-14Q12-9 0-8", "", ribbon, 2.5);
    ctx.restore();
  }
  return toss;
}

function clipHorizon(ctx: Pen, radius: number) {
  ctx.beginPath();
  ctx.rect(-210, -180, 420, 360);
  ctx.moveTo(radius, 0);
  ctx.arc(0, 0, radius, 0, tau);
  ctx.clip("evenodd");
}

export function drawSanta(ctx: Pen, seconds: number, radius: number, compact: boolean) {
  const angle = flightAngle(seconds);
  ctx.save();
  ctx.lineJoin = ctx.lineCap = "round";

  // Follow the runner's past positions, so sparks stay in place on tight turns.
  const count = compact ? 38 : 82;
  for (let i = 0; i < count; i++) {
    const age = i / count;
    const { x, y, depth } = orbit(angle - .19 - age * 1.12);
    if (depth < 0 && Math.hypot(x, y) < radius + 12) continue;
    const glint = .5 + .5 * Math.sin(7 * seconds - i * 3.8);
    const spread = 3 + age * 8;
    ctx.globalAlpha = (1 - age) * (.4 + .6 * glint);
    const px = x + spread * Math.cos(i * 5), py = y + 9 + spread * Math.sin(i * 7);
    if (i % 3 === 0) dot(ctx, px, py, 5 + 2 * glint, "#ffb52442");
    dot(ctx, px, py, .8 + 1.65 * glint, i % 2 ? ivory : gold);
    if (i % 6 === 0) {
      ctx.fillStyle = ivory;
      ctx.fillRect(px - 5, py - .65, 10, 1.3);
      ctx.fillRect(px - .65, py - 5, 1.3, 10);
    }
  }
  ctx.globalAlpha = 1;
  const toss = throwPresents(ctx, seconds);
  let previous = orbit(angle);
  for (const offset of [0, .45, .79]) {
    const a = angle + offset;
    const point = pose(a);
    const { x, y, depth, size, tilt, width } = point;
    const beat = seconds * 7 + offset * 9;
    ctx.save();
    if (depth < 0) clipHorizon(ctx, radius);
    if (offset) {
      ctx.beginPath();
      ctx.moveTo(previous.x, previous.y - 2);
      ctx.quadraticCurveTo((previous.x + x) / 2, (previous.y + y) / 2 + 5, x, y - 4);
      ctx.strokeStyle = gold;
      ctx.lineWidth = 1.55 * size;
      ctx.stroke();
    }
    ctx.translate(x, y + (offset ? 2 * Math.sin(beat) : 0));
    // Foreshorten at the two turns, keeping the passengers upright.
    ctx.rotate(tilt);
    ctx.scale(width, size);
    if (offset) deer(ctx, beat, offset > .5);
    else sleigh(ctx, toss);
    ctx.restore();
    previous = point;
  }
  ctx.restore();
}
