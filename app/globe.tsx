import { useEffect, useRef, useState } from "react";
import land from "./land.json";

// Sampled from Natural Earth 1:110m land (public domain).
// Each scanline holds latitude, sample count and half-open runs of dry land.
const rad = Math.PI / 180;
const tau = 2 * Math.PI;
const radius = 129;

function unit(lon: number, lat: number) {
  const ring = Math.cos(lat * rad);
  return [ring * Math.sin(lon * rad), Math.sin(lat * rad), ring * Math.cos(lon * rad)];
}

const dots = land.flatMap(([lat, count, ...runs]) => {
  const points = [];
  for (let i = 0; i < runs.length; i += 2) {
    for (let col = runs[i]; col < runs[i + 1]; col++) {
      points.push(unit((col + 0.5) * 360 / count - 180, lat));
    }
  }
  return points;
});

const graticule = [
  ...Array.from({ length: 18 }, (_, i) =>
    Array.from({ length: 61 }, (_, j) => unit(i * 20, j * 3 - 90))),
  ...Array.from({ length: 11 }, (_, i) =>
    Array.from({ length: 121 }, (_, j) => unit(j * 3, i * 15 - 75))),
];

const stations = [
  unit(14.4, 50.1), unit(-74, 40.7), unit(36.8, -1.3), unit(-43.2, -22.9),
  unit(55.3, 25.2), unit(-3.7, 40.4), unit(77.2, 28.6), unit(18.4, -33.9),
];

function drawEarth(ctx: CanvasRenderingContext2D, yaw: number, tilt: number, phase: number) {
  const sin = Math.sin(yaw), cos = Math.cos(yaw);
  const c = Math.cos(tilt), s = Math.sin(tilt);
  const power = Math.min(1, phase * 3);
  const project = ([x, y, z]: number[]) => {
    const depth = z * cos + x * sin;
    return [(x * cos - z * sin) * radius, (s * depth - y * c) * radius, c * depth + s * y];
  };
  ctx.clearRect(-215, -185, 430, 370);
  ctx.save();
  ctx.rotate(-0.2);
  ctx.beginPath();
  for (const ring of graticule) {
    let tracing = false;
    for (const world of ring) {
      const [x, y, depth] = project(world);
      if (depth > 0) {
        if (tracing) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      tracing = depth > 0;
    }
  }
  ctx.strokeStyle = "rgba(102,207,239,.29)";
  ctx.lineWidth = .65;
  ctx.stroke();

  // Shade the sphere from its upper left, with a bright grazing rim.
  const light = ctx.createLinearGradient(-90, -110, 75, 110);
  light.addColorStop(0, "#ccffff");
  light.addColorStop(.4, `rgb(${81+20*power} ${221+34*power} ${237+7*power})`);
  light.addColorStop(.9, `rgb(${29+10*power} ${112+31*power} ${159+48*power})`);
  light.addColorStop(1, "#7bfaff");
  ctx.fillStyle = light;
  for (const point of dots) {
    const [x, y, depth] = project(point);
    if (depth <= 0) continue;
    const size = .64 + depth * 1.5;
    ctx.fillRect(x - size / 2, y - size / 2, size, size);
  }

  const screen = stations.map(project);
  for (const [i, j] of [[0, 2], [1, 0], [3, 5], [2, 4], [6, 0], [7, 3], [5, 6]]) {
    const [ax, ay, az] = screen[i], [bx, by, bz] = screen[j];
    if (Math.min(az,bz) <= 0) continue;
    const height = Math.hypot(ax - bx, ay - by) * .44;
    const mx = (ax + bx) / 2, my = (ay + by) / 2 - height;
    ctx.globalAlpha = Math.min(1, Math.min(az,bz) * 6);
    ctx.strokeStyle = power ? "#8affee" : "#6ce9f7";
    ctx.lineWidth = power ? 1.25 : .85;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(mx, my, bx, by);
    ctx.stroke();
    if (phase > 0 && phase < 1) {
      const t = (phase * 2 + i * .26) % 1;
      const at = (a: number, mid: number, b: number) => (1-t)**2*a + 2*t*(1-t)*mid + t*t*b;
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(at(ax,mx,bx), at(ay,my,by), 2.4, 0, tau);
      ctx.fill();
    }
  }
  for (const [x,y,z] of screen) {
    if (z <= 0) continue;
    ctx.globalAlpha = Math.min(1, z * 5);
    const glow = ctx.createRadialGradient(x, y, 0, x, y, 10 + power * 5);
    glow.addColorStop(0, "white");
    glow.addColorStop(.15, "#c8ffff");
    glow.addColorStop(.3, "#34eaffb0");
    glow.addColorStop(1, "#13caff00");
    ctx.fillStyle = glow;
    ctx.fillRect(x-16,y-16,32,32);
  }
  ctx.restore();
}

const regions = ["Evropa a Afrika", "Amerika", "Tichý oceán", "Asie"];

export function LanguageGlobe({ powered }: { powered: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [region, setRegion] = useState(0);
  const longitude = useRef(0);
  const target = useRef(0);
  const wake = useRef<(() => void) | null>(null);

  function rotate() {
    target.current -= Math.PI / 2;
    setRegion(current => (current + 1) % regions.length);
    wake.current?.();
  }

  useEffect(() => {
    const surface = canvas.current;
    const hero = surface?.closest(".hero") as HTMLElement | null;
    const ctx = surface?.getContext("2d");
    if (!surface || !ctx || !hero) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const start = performance.now();
    let frame = 0, visible = true;
    let x = 0, y = 0, destX = 0, destY = 0;
    let last = start, drawnPhase = -1;

    function request() {
      if (!frame && visible) frame = requestAnimationFrame(update);
    }
    function update(now: number) {
      frame = 0;
      if (!hero || !ctx) return;
      const duration = now - start;
      const phase = powered ? (reduce.matches ? 1 : Math.max(0, Math.min(1, (duration - 880) / 1650))) : 0;
      const gap = target.current - longitude.current;
      const moving = Math.abs(destX-x) + Math.abs(destY-y) > .003;
      const amount = 1 - Math.exp(-Math.min(now - last, 42) / 105);
      last = now;
      if (moving || drawnPhase < 0 || reduce.matches) {
        x = reduce.matches ? 0 : x + (destX - x) * amount;
        y = reduce.matches ? 0 : y + (destY - y) * amount;
        hero.style.setProperty("--look-x", x.toFixed(3));
        hero.style.setProperty("--look-y", y.toFixed(3));
      }
      if (!reduce.matches && (moving || Math.abs(gap) > .001 || (powered && phase < 1))) request();
      if (drawnPhase === phase && !moving && !gap && !reduce.matches) return;
      // The switch briefly sweeps across the Atlantic; manual turns persist.
      const sweep = Math.sin(Math.PI * phase) ** 2;
      longitude.current += reduce.matches || Math.abs(gap) < .001 ? gap : gap * amount * .64;
      drawEarth(ctx, longitude.current - .04 + x * .49 - sweep * 1.6 + phase * .15, .41 + y * .2, phase);
      drawnPhase = phase;
    }
    function point(e: PointerEvent) {
      if (!hero || !fine.matches || reduce.matches || e.pointerType === "touch") return;
      const bounds = hero.getBoundingClientRect();
      destX = (e.clientX - bounds.left) / bounds.width * 2 - 1;
      destY = (e.clientY - bounds.top) / bounds.height * 2 - 1;
      request();
    }
    function reset() { destX = destY = 0; request(); }
    function size() {
      if (!surface || !ctx) return;
      const scale = Math.min(2, window.devicePixelRatio || 1) * surface.clientWidth / 420;
      if (surface.width === Math.round(420 * scale) && surface.height === Math.round(360 * scale)) {
        request();
        return;
      }
      drawnPhase = -1;
      surface.width = Math.round(420 * scale);
      surface.height = Math.round(360 * scale);
      ctx.setTransform(scale, 0, 0, scale, surface.width / 2, surface.height / 2);
      request();
    }
    wake.current = request;
    const resize = new ResizeObserver(size);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) request();
      else { cancelAnimationFrame(frame); frame = 0; }
    });
    view.observe(hero);
    resize.observe(surface);
    size();
    hero.addEventListener("pointermove", point);
    hero.addEventListener("pointerleave", reset);
    reduce.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      wake.current = null;
      view.disconnect();
      resize.disconnect();
      hero.removeEventListener("pointermove", point);
      hero.removeEventListener("pointerleave", reset);
      reduce.removeEventListener("change", reset);
    };
  }, [powered]);

  return (
    <div className="earth-station">
      <div className="language-world" aria-hidden="true">
        <div className="earth">
          <div className="atmosphere" />
          <canvas ref={canvas} />
          <svg viewBox="0 0 420 360" focusable="false" className="satellites" fill="none">
            <circle cx="210" cy="180" r="151" stroke="#46819a" strokeDasharray="1 6" />
            <path stroke="#7ab9ce" d="M210 19v17m0 289v16M49 180h17m288 0h17" />
            <g transform="rotate(-23 210 180)">
              <path stroke="#6bdeff" strokeOpacity=".5" d="M21 180a189 50 0 0 1 70-39M399 180a189 50 0 0 0-70-39" />
              <path stroke="#96fbff" d="M21 180a189 50 0 0 0 378 0" />
              <path className="orbit-beam" stroke="white" pathLength="100" d="M21 180a189 50 0 0 0 378 0" />
              <circle className="orbiter" cx="113" cy="223" r="4" fill="white" />
            </g>
          </svg>
          <span className="hello greeting">Hello!</span>
          <span className="ahoj greeting">Ahoj</span>
        </div>
      </div>
      <button className="rotate-earth" type="button" onClick={rotate} aria-label="Otočit glóbus" title="Otočit glóbus">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 8a8 8 0 1 1-1 7M5 3v5h5" />
        </svg>
      </button>
      <span className="sr-only" role="status">Glóbus – {regions[region]}</span>
    </div>
  );
}
