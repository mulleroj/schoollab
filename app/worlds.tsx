import { useEffect, useRef, useState, type ReactNode } from "react";

// The optional scenery is keyed by existing book IDs. Other books use the neutral reading room.
const scenery: Record<string, string> = {
  "the-portraits-secret": "portrait", pygmalion: "london", "the-speckled-band": "baker-street",
};

export function filmPoster(id: string) {
  return scenery[id] ? `/media/${scenery[id]}-poster.webp` : undefined;
}

export function ReadingRoom({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const room = useRef<HTMLElement>(null);
  const scene = scenery[id];

  useEffect(() => {
    const node = room.current;
    if (!node) return;
    const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      node?.style.removeProperty("--shift");
    }
    function follow(event: PointerEvent) {
      if (!motion.matches || frame || !node) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = node.getBoundingClientRect();
        const offset = (event.clientX - bounds.left) / bounds.width - .5;
        node.style.setProperty("--shift", offset.toFixed(3));
      });
    }
    node.addEventListener("pointermove", follow);
    node.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      reset();
      node.removeEventListener("pointermove", follow);
      node.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return (
    <article id={`book-${id}`} ref={room} className="library-book" data-scene={scene} aria-label={title}>
      {scene && (
        // Pre-encoded local WebP, served directly by the static Vite build.
        // eslint-disable-next-line @next/next/no-img-element
        <img className="scenery" loading="lazy" decoding="async" alt="" src={`/media/${scene}-scene.webp`}
          width={scene === "london" ? 960 : scene === "baker-street" ? 1080 : 1280}
          height={scene === "london" ? 540 : 720} />
      )}
      <div className="room-light" aria-hidden="true" />
      {children}
    </article>
  );
}

export function ReadingLamp() {
  return (
    <svg className="reading-lamp" viewBox="0 0 180 190" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="brass-stand">
          <stop stopColor="#482616" /><stop offset=".35" stopColor="#fcd98c" />
          <stop offset=".55" stopColor="#b77930" /><stop offset=".84" stopColor="#472511" /><stop offset="1" stopColor="#daa757" />
        </linearGradient>
        <linearGradient id="lamp-glass" x2="0" y2="1">
          <stop stopColor="#0d443b" /><stop offset=".34" stopColor="#469f7c" /><stop offset=".65" stopColor="#1f755a" /><stop offset="1" stopColor="#092b28" />
        </linearGradient>
        <linearGradient id="lamplight" x2="0" y2="1">
          <stop stopColor="#ffde88" stopOpacity=".7" /><stop offset="1" stopColor="#ffcf82" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M37 67h107l66 124H-41Z" fill="url(#lamplight)" />
      <path d="M23 51v24q0 11 12 11h110q12 0 12-11V51" stroke="url(#brass-stand)" strokeWidth="5" />
      <g fill="url(#brass-stand)" stroke="#442507">
        <path d="M80 82h20v8l-4 5v55l6 9q20 3 26 15H52q6-12 26-15l6-9V95l-4-5Z"/>
        <ellipse cx="90" cy="176" rx="45" ry="8" />
        <path d="M46 175v6q44 12 88 0v-6q-44 10-88 0Z" />
        <circle cx="23" cy="51" r="6" /><circle cx="157" cy="51" r="6" />
        <circle cx="90" cy="23" r="7" />
      </g>
      <path d="M25 67Q23 19 90 21q67-2 65 46Z" fill="url(#lamp-glass)" stroke="#bf9045" strokeWidth="2" />
      <path d="M49 40q18-17 63-11" stroke="#ddffdf" opacity=".58" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="90" cy="68" rx="65" ry="5" fill="#ffdd83" stroke="#edb75d" strokeWidth="2" />
      <path d="M127 70v49" stroke="#ecb65b" strokeWidth="2" strokeDasharray="2 2" />
      <circle cx="127" cy="122" r="4" fill="url(#brass-stand)" />
    </svg>
  );
}

export function ProjectGlyph({ id, fallback }: { id: string; fallback: string }) {
  const symbols: Record<string, ReactNode> = {
    ai: <><path d="M20 5Q21 19 35 20 21 21 20 35 19 21 5 20 19 19 20 5Z" /><path d="M32 3v9m-4.5-4.5h9M8 28v8m-4-4h8" /></>,
    podopraxe: <><path d="M23 33H8V5h16l7 7v7M23 5v8h8M14 17h10m-10 6h6" /><circle cx="29" cy="28" r="8" /><path d="m25 28 3 3 5-6" /></>,
    society: <><circle cx="20" cy="13" r="6" /><path d="M10 33q0-12 10-12t10 12M9 10a5 5 0 0 0 0 10m22-10a5 5 0 0 1 0 10M3 31q0-7 6-7m28 7q0-7-6-7" /></>,
    economy: <path d="M6 35h29M9 30v-6m9 6V19m9 11V16M6 17l9-7 6 3L33 4m-9 0h9v8"/>,
    vr: <path d="M5 12q1-3 5-3h20q4 0 5 3l2 14q0 4-5 4h-5l-7-7-7 7H8q-5 0-5-4ZM10 18h6m8 0h6" />,
  };
  return <span aria-hidden="true" className="future-glyph">
    {symbols[id] ? <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">{symbols[id]}</svg> : fallback}
  </span>;
}

export function ProjectHub() {
  const core = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!core.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .4), { threshold: .4 });
    observer.observe(core.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="future-network-rail" aria-hidden="true">
      <span className="mobile-signal" />
      <svg className="hub-wires" viewBox="0 0 480 320" preserveAspectRatio="none" fill="none">
        {["M240 160H142C98 160 110 86 69 86H0", "M240 160H142C98 160 110 234 69 234H0"].map((d,i)=>
          <g key={d} className={`cable cable-${i}`}>
            <path d={d} /><path pathLength="100" className="transmit" d={d} />
          </g>
        )}
        <path className="offline" d="M240 160H335C377 160 376 54 421 54H480M240 160H480M240 160H335C377 160 376 266 421 266H480" />
      </svg>
      <div ref={core} className="hub-medallion" data-visible={visible}>
        <svg viewBox="0 0 200 200" fill="none">
          <defs>
            <radialGradient id="reactor">
              <stop stopColor="#17525f" /><stop offset="1" stopColor="#081d28" />
            </radialGradient>
          </defs>
          <circle r="97" cx="100" cy="100" stroke="#3b6871" strokeDasharray="1 5" />
          <circle r="84" cx="100" cy="100" stroke="#264959" />
          <circle className="rotor" r="84" cx="100" cy="100" stroke="#7ee8e7" strokeWidth="3" strokeDasharray="47 85"/>
          <circle r="69" cx="100" cy="100" stroke="#76dce5" fill="url(#reactor)" />
          <g transform="translate(68 50)">
            <circle cx="32" cy="32" r="25" stroke="#56d4dd" strokeWidth="3" />
            <path d="M32 8v22L19 43h26" stroke="#e8ffff" strokeWidth="4" strokeLinejoin="round"/>
            <circle cx="45" cy="43" r="5" fill="#efb74b" />
          </g>
          <text x="100" y="134" fill="#ddf8ff" fontSize="13" fontWeight="750" letterSpacing="1.5" textAnchor="middle">SCHOOLLAB</text>
        </svg>
      </div>
    </div>
  );
}
