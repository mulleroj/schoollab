import { useEffect, useRef, useState } from "react";
import { drawSanta } from "./santa";
import land from "./land.json";
import { startLab, type GlobeFrame } from "./living-lab";

// Sampled from Natural Earth 1:110m land (public domain).
// Each scanline holds latitude, sample count and half-open runs of dry land.
const rad = Math.PI / 180;
const tau = 2 * Math.PI;
const radius = 129;

function unit(lon: number, lat: number) {
  const ring = Math.cos(lat * rad);
  return [ring * Math.sin(lon * rad), Math.sin(lat * rad), ring * Math.cos(lon * rad)];
}

// Thin both axes. Keep the first point in each land run on sampled rows.
function sampleLand(stride: number) {
  return land.flatMap(([lat, count, ...runs], row) => {
    if (row % stride) return [];
    const points = [];
    for (let i = 0; i < runs.length; i += 2) {
      for (let col = runs[i]; col < runs[i + 1]; col += stride) {
        points.push(unit((col + 0.5) * 360 / count - 180, lat));
      }
    }
    return points;
  });
}

// Build only the geometry used by the first visible frame. Cache each
// resolution separately so a later quality change never resamples per frame.
let dots: number[][] | undefined;
let compactDots: number[][] | undefined;

let graticule: number[][][] | undefined;
const buildGrid = () => [
  ...Array.from({ length: 18 }, (_, i) =>
    Array.from({ length: 61 }, (_, j) => unit(i * 20, j * 3 - 90))),
  ...Array.from({ length: 11 }, (_, i) =>
    Array.from({ length: 121 }, (_, j) => unit(j * 3, i * 15 - 75))),
];

const stations = [
  unit(14.4, 50.1), unit(-74, 40.7), unit(36.8, -1.3), unit(-43.2, -22.9),
  unit(55.3, 25.2), unit(-3.7, 40.4), unit(77.2, 28.6), unit(18.4, -33.9),
];

// City centres, in longitude/latitude pairs, share the exact land projection.
// Separate envelopes keep neighbouring lights from switching on as a group.
const cities = [
  [-.13,51.51], [2.35,48.86], [13.41,52.52], [12.5,41.9], [18.07,59.33],
  [-9.14,38.72], [24.94,60.17], [30.52,50.45], [37.62,55.75], [28.98,41.01],
  [31.24,30.04], [-7.59,33.57], [-17.45,14.7], [3.39,6.45], [15.32,-4.32],
  [38.76,9.03], [28.05,-26.2], [47.51,-18.88], [46.68,24.71], [51.39,35.69],
  [67.01,24.86], [72.88,19.08], [80.27,13.08], [90.41,23.81], [69.24,41.31],
  [82.92,55.03], [100.5,13.76], [103.82,1.35], [106.85,-6.21], [120.98,14.6],
  [116.41,39.9], [121.47,31.23], [114.17,22.32], [126.98,37.57], [139.69,35.69],
  [131.89,43.12], [115.86,-31.95], [144.96,-37.81], [151.21,-33.87], [153.03,-27.47],
  [147.18,-9.44], [174.76,-36.85], [178.45,-18.14], [-157.86,21.31], [-149.9,61.22],
  [-123.12,49.28], [-122.42,37.77], [-118.24,34.05], [-104.99,39.74], [-96.8,32.78],
  [-87.63,41.88], [-79.38,43.65], [-71.06,42.36], [-80.19,25.76], [-99.13,19.43],
  [-82.37,23.11], [-74.07,4.71], [-77.04,-12.05], [-70.67,-33.45], [-58.38,-34.6],
  [-46.63,-23.55], [-47.88,-15.79], [-60.02,-3.12], [-38.5,-12.97],
].map(([lon, lat], index) => ({
  point: unit(lon, lat),
  offset: index * 2.4,
  rate: .61 + .22 * Math.sin(index * 17),
}));

function drawEarth(ctx: CanvasRenderingContext2D, frame: GlobeFrame) {
  const { compact, yaw, tilt, phase, light: power, seconds, volts } = frame;
  const sin = Math.sin(yaw), cos = Math.cos(yaw);
  const c = Math.cos(tilt), s = Math.sin(tilt);
  const project = ([x, y, z]: number[]) => {
    const depth = z * cos + x * sin;
    return [(x * cos - z * sin) * radius, (s * depth - y * c) * radius, c * depth + s * y];
  };
  ctx.clearRect(-215, -185, 430, 370);
  ctx.save();
  ctx.rotate(-0.2);
  ctx.beginPath();
  for (const ring of (graticule ??= buildGrid())) {
    let tracing = false;
    for (let k = 0; k < ring.length; k += compact ? 3 : 1) {
      const [x, y, depth] = project(ring[k]);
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
  // Avoid allocating a projected array for each of the 6,000+ samples per frame.
  const samples = compact ? (compactDots ??= sampleLand(2)) : (dots ??= sampleLand(1));
  for (let i = 0; i < samples.length; i++) {
    const point = samples[i], px = point[0], py = point[1], pz = point[2];
    const z = pz * cos + px * sin;
    const depth = c * z + s * py;
    if (depth <= 0) continue;
    const size = (.64 + depth * 1.5) * (compact ? 1.85 : 1);
    ctx.fillRect((px * cos - pz * sin) * radius - size / 2, (s * z - py * c) * radius - size / 2, size, size);
  }

  if (power > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, tau);
    ctx.clip();
    for (const city of cities) {
      const [x, y, depth] = project(city.point);
      if (depth <= 0) continue;
      const t = seconds * city.rate + city.offset;
      const rise = Math.max(0, Math.sin(t + .62 * Math.sin(seconds * .36 + city.offset)));
      if (rise < .04) continue;
      const shimmer = .91 + .09 * Math.sin(2.4 * seconds + city.offset);
      ctx.globalAlpha = power * Math.min(1, depth * 4) * rise ** 1.5 * shimmer;
      const r = (4 + depth * 5) * (.8 + volts * .026);
      const halo = ctx.createRadialGradient(x, y, 0, x, y, r);
      halo.addColorStop(0, "#ffffff");
      halo.addColorStop(.17, "#fffad0");
      halo.addColorStop(.3, "#ffcb5fce");
      halo.addColorStop(1, "#ffb43600");
      ctx.fillStyle = halo;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    ctx.restore();
  }

  const screen = stations.map(project);
  for (const [i, j] of [[0, 2], [1, 0], [3, 5], [2, 4], [6, 0], [7, 3], [5, 6]]) {
    const [ax, ay, az] = screen[i], [bx, by, bz] = screen[j];
    if (Math.min(az,bz) <= 0) continue;
    const height = Math.hypot(ax - bx, ay - by) * .44;
    const mx = (ax + bx) / 2, my = (ay + by) / 2 - height;
    ctx.globalAlpha = Math.min(1, Math.min(az,bz) * 6);
    ctx.strokeStyle = power ? "#8affee" : "#6ce9f7";
    ctx.lineWidth = .85 + power * .4;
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

export function LanguageGlobe({ powered, christmas }: { powered: boolean; christmas: boolean }) {
  const flight = useRef({ christmas, powered });
  const canvas = useRef<HTMLCanvasElement>(null);
  const [region, setRegion] = useState(0);
  const [paused, setPaused] = useState(false);
  const lab = useRef<ReturnType<typeof startLab> | null>(null);

  function rotate() {
    if (lab.current) setRegion(lab.current.rotate());
  }

  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;
    let ctx: CanvasRenderingContext2D | null = null;
    function resizeCanvas(compact: boolean) {
      if (!surface) return;
      ctx ??= surface.getContext("2d");
      const scale = Math.min(compact ? 1.5 : 2, window.devicePixelRatio || 1) * surface.clientWidth / 420;
      if (surface.width === Math.round(420 * scale) && surface.height === Math.round(360 * scale)) return;
      surface.width = Math.round(420 * scale);
      surface.height = Math.round(360 * scale);
      ctx?.setTransform(scale, 0, 0, scale, surface.width / 2, surface.height / 2);
    }
    const controller = startLab(surface, frame => {
      if (!ctx) return;
      drawEarth(ctx, frame);
      if (flight.current.christmas) {
        drawSanta(ctx, flight.current.powered ? frame.seconds : 0, radius, frame.compact);
      }
    }, resizeCanvas);
    lab.current = controller;
    return () => {
      controller.destroy();
      lab.current = null;
    };
  }, []);

  useEffect(() => {
    flight.current = { christmas, powered };
    lab.current?.configure(powered, paused);
  }, [powered, paused, christmas]);

  return (
    <>
      {powered && (
        <button className="lab-motion" type="button" onClick={() => setPaused(value => !value)}
          aria-label={paused ? "Obnovit pohyb laboratoře" : "Pozastavit pohyb laboratoře"}
          title={paused ? "Obnovit pohyb" : "Pozastavit pohyb"}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M4 2v12l10-6Z" /> : <path d="M3 2h3.5v12H3zm6.5 0H13v12H9.5z" />}
          </svg>
          <span>{paused ? "Obnovit pohyb" : "Pozastavit pohyb"}</span>
        </button>
      )}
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
    </>
  );
}
