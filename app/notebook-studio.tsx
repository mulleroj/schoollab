import { useEffect, useRef, useState, type RefObject } from "react";
import { Feed } from "./instruments";

const generators = [
  {
    name: "Immersive Audio",
    symbol: "headphones",
    lang: "en",
    description: "Generátor pomáhá připravit scénář podcastu, dramatizace nebo jazykového poslechu včetně dialogů a zvukových efektů.",
  },
  {
    name: "Audio & Video",
    symbol: "camera",
    lang: "en",
    description: "V nabídce jsou zadání pro zvukové shrnutí učiva, videopřehled i krátké filmové vyprávění.",
  },
  {
    name: "Prezentace",
    symbol: "slides",
    description: "Generátor pomáhá rozvrhnout učivo do snímků a přizpůsobit jejich vzhled i obsah publiku.",
  },
  {
    name: "Infografiky a komiksy",
    symbol: "comic",
    description: "U infografiky i komiksu lze zvolit výtvarný styl a přizpůsobit obsah věku žáků.",
  },
  {
    name: "Gemini Notebook Sites",
    symbol: "web",
    lang: "en",
    description: "Generátor pomáhá navrhnout výukový web s kvízy, pracovními listy, časovými osami nebo simulátory.",
  },
] as const;

type StudioSymbol = (typeof generators)[number]["symbol"];

function greet(player: HTMLVideoElement | null, showSymbol = false) {
  if (!player || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!player.paused && !(showSymbol && player.currentTime > 3.1)) return;
  player.currentTime = showSymbol ? 1.95 : 0;
  // Keep the portrait visible if the browser blocks playback.
  void player.play().catch(() => {});
}

function Headphones() {
  return (
    <g stroke="#ffdf91" strokeWidth="2" fill="#062f29">
      <path d="M-59 2C-59-82 59-82 59 2" fill="none" strokeWidth="9" />
      <path d="M-59 2C-59-82 59-82 59 2" fill="none" stroke="#075043" strokeWidth="5" />
      {[-1, 1].map(side => (
        <g key={side} transform={`scale(${side} 1)`}>
          <rect x="48" y="-15" width="17" height="35" rx="8" />
          <rect x="59" y="-10" width="11" height="25" rx="5" fill="#10745b" />
          <path d="M53-7V12M76-4Q80 2 76 9M82-9Q89 2 82 14" stroke="#87ffde" fill="none" />
        </g>
      ))}
    </g>
  );
}

function HandSymbol({ kind }: { kind: StudioSymbol }) {
  if (kind === "camera") return (
    <g fill="#064437">
      <path d="M78 36L98 26V56L78 46ZM49 54L41 65M60 54L68 65" />
      <rect x="27" y="26" width="51" height="29" rx="5" />
      <path d="M36 35H50M36 42H44" stroke="#82ffde" />
      {[39, 66].map(x => (
        <g key={x} transform={`translate(${x} 14)`}>
          <circle r="12" />
          <circle r="6" stroke="#82ffde" strokeWidth="4" strokeDasharray="1.5 7.925" />
        </g>
      ))}
    </g>
  );
  if (kind === "comic") return (
    <g fill="#064437">
      <path d="M24 24Q24 6 52 6T80 24Q80 42 46 41L30 52L34 37Q24 33 24 24Z" />
      <path d="M42 25H62" stroke="#82ffde" strokeWidth="5" strokeDasharray="1 9" />
      <path d="M57 43Q57 28 78 28T99 43Q99 51 91 55L94 65L80 58Q57 58 57 43Z" />
      <path d="M78 36V43M78 50V50.2" stroke="#82ffde" strokeWidth="4" />
    </g>
  );
  if (kind === "web") return (
    <g fill="#064437">
      <rect x="24" y="6" width="72" height="49" rx="6" />
      <path d="M24 19H96M32 13H48" />
      <g stroke="#82ffde" strokeWidth="2.5">
        <circle cx="52" cy="37" r="13" />
        <ellipse cx="52" cy="37" rx="5" ry="13" />
        <path d="M39 37H65" />
      </g>
      <path d="M72 34L75 61L82 54L89 64L95 59L88 49L98 47Z" fill="#fff4bf" />
    </g>
  );
  return (
    <>
      <rect x="28" y="7" width="64" height="42" rx="3" fill="#064437" fillOpacity=".94" />
      <path d="M24 6H96M60 49V56M49 63L60 56L71 63" />
      <path d="M40 38V28M49 38V22M58 38V16" stroke="#82ffde" strokeWidth="5" />
      <path d="M69 21H82M69 28H82M69 35H77" />
    </>
  );
}

function StudioLight({ video, kind }: { video: RefObject<HTMLVideoElement | null>; kind: StudioSymbol }) {
  const light = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const player = video.current;
    const symbol = light.current;
    if (!player || !symbol) return;
    let frame: number;
    // The palms are open only during this part of vojta-pozdrav.mp4.
    function sync() {
      if (!player || !symbol) return;
      const time = player.currentTime;
      const intensity = Math.max(0, Math.min(1, (time - 2.33) / .2, (3.3 - time) / .18));
      const speed = 1 - intensity * .55;
      if (Math.abs(player.playbackRate - speed) > .01) player.playbackRate = speed;
      symbol.style.opacity = String(intensity);
      if (kind === "headphones") {
        // Follow the head tilt in the 270 × 360 portrait coordinate system.
        const tilt = Math.max(0, Math.min(1, (time - 2.45) / .48));
        const shift = Math.min(1, (time - 2.38) / .37);
        symbol.style.transform = `translate(${(shift - 1) * 4}%, ${(intensity - 1) * 12}%) rotate(${tilt * 13 - 1}deg)`;
      } else {
        symbol.style.transform = `scale(${.55 + intensity * .45})`;
      }
      if (time < 3.3) frame = requestAnimationFrame(sync);
    }
    const restart = () => {
      cancelAnimationFrame(frame);
      sync();
    };
    player.addEventListener("seeked", restart);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      player.removeEventListener("seeked", restart);
      player.playbackRate = 1;
    };
  }, [video, kind]);

  return (
    <svg ref={light} className="studio-light" data-symbol={kind} aria-hidden="true" viewBox="0 0 270 360"
      fill="none" strokeLinecap="round" strokeLinejoin="round">
      {kind === "headphones" ? (
        <g transform="translate(134 135)"><Headphones /></g>
      ) : (
        <g transform="translate(81 173) scale(.967)" stroke="#fff4bf" strokeWidth="3">
          <path d="M4 13L28 30M116 13L92 30" stroke="#fff4ba" strokeDasharray="1 5" strokeWidth="2" />
          <HandSymbol kind={kind} />
        </g>
      )}
    </svg>
  );
}

function Vojta({ active, video, symbol }: {
  active: boolean;
  video: RefObject<HTMLVideoElement | null>;
  symbol?: StudioSymbol;
}) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!active || !player) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => {
      if (motion.matches) player.pause();
      else greet(player);
    };
    motion.addEventListener("change", updatePlayback);
    updatePlayback();
    return () => {
      motion.removeEventListener("change", updatePlayback);
      player.pause();
    };
  }, [active, video]);

  return (
    <div className="notebook-studio-art">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/ziva-knihovna-vojta.png" alt="Robot Vojta sedí na hromádce knih pod zlatou lampou."
        width={528} height={704} loading="lazy" decoding="async" />
      <video ref={video} src="/media/vojta-pozdrav.mp4" muted playsInline preload="none"
        aria-hidden="true" data-playing={active && playing}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)} onError={() => setPlaying(false)} />
      {active && playing && symbol && <StudioLight video={video} kind={symbol} />}
    </div>
  );
}

export function NotebookStudio({ powered }: { powered: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const active = powered && visible;

  function showGenerator(index: number) {
    setSelected(index);
    if (active) greet(video.current, true);
  }

  useEffect(() => {
    if (!card.current || typeof IntersectionObserver === "undefined") return;

    const threshold = 0.25;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= threshold);
    }, { threshold });

    observer.observe(card.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="notebook-studio" id="ziva-knihovna" aria-labelledby="notebook-studio-title">
      <Feed />
      <div className="notebook-studio-card" data-visible={visible} ref={card}>
        <div className="notebook-studio-intro">
          <h2 id="notebook-studio-title">
            Živá knihovna <span lang="en">Gemini Notebook Studio</span>
          </h2>
          <p>V Živé knihovně najdeš pět generátorů promptů pro Gemini Notebook. Vyber název a podívej se, s čím ti pomůže.</p>
        </div>

        <Vojta active={active} video={video} symbol={selected === null ? undefined : generators[selected].symbol} />

        <div className="notebook-studio-controls">
          <div className="notebook-studio-generators" role="group" aria-label="Generátory promptů">
            {generators.map((generator, index) => (
              <button
                key={generator.name}
                type="button"
                lang={"lang" in generator ? generator.lang : undefined}
                aria-pressed={(selected ?? 0) === index}
                onPointerEnter={event => {
                  if (event.pointerType === "mouse") showGenerator(index);
                }}
                onFocus={() => showGenerator(index)}
                onClick={() => showGenerator(index)}
              >
                {generator.name}
              </button>
            ))}
          </div>
          <p className="notebook-studio-description" aria-live="polite" aria-atomic="true">{generators[selected ?? 0].description}</p>
          <a
            className="notebook-studio-cta"
            href="https://ai-ve-vyuce-ziva-knihovna.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Vstoupit do Živé knihovny</span>
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (otevře se v nové kartě)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
