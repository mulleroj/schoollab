"use client";

import { ChristmasSwitch, isChristmasSeason, WinterSky } from "./christmas";
import { LearningPath } from "./learning";
import { NotebookStudio } from "./notebook-studio";
import { filmPoster, ProjectGlyph, ProjectHub, ReadingLamp, ReadingRoom } from "./worlds";
import { LanguageGlobe } from "./globe";
import { CircuitBoard, Feed, Transfer } from "./instruments";
import { ProjectArt } from "./illustrations";
import { useEffect, useRef, useState } from "react";
import {
  categoryConfig,
  futureLabs,
  libraryBooks,
  projects,
  siteConfig,
  studyTool,
  type LibraryBook,
  type ProjectCategory,
} from "./data/projects";

function BookDescription({ book }: { book: LibraryBook }) {
  const [expanded, setExpanded] = useState(false);
  const [czech, setCzech] = useState(false);
  if (!book.synopsis) return <p className="library-book-description">{book.description}</p>;

  const paragraphs = czech ? book.synopsis.cs : [book.description, ...book.synopsis.en];
  return (
    <div className="library-book-description synopsis">
      <div id={`synopsis-${book.id}`} lang={czech ? "cs" : "en"}>
        {(expanded ? paragraphs : paragraphs.slice(0, 1)).map(text => <p key={text}>{text}</p>)}
      </div>
      <button type="button" aria-expanded={expanded} aria-controls={`synopsis-${book.id}`}
        onClick={() => setExpanded(!expanded)}>{expanded ? "Skrýt anotaci" : "Celá anotace"}</button>
      <button type="button" onClick={() => setCzech(!czech)}>{czech ? "English" : "Česky"}</button>
    </div>
  );
}

function BookTrailer({ book, duration }: { book: LibraryBook; duration: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const { closable, aspectRatio, preload = "metadata" } = book.trailerOptions ?? {};

  useEffect(() => {
    const player = video.current;
    if (!player || !closable) return;
    const pause = () => player.pause();
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) pause();
    };
    player.addEventListener("fullscreenchange", onFullscreenChange);
    player.addEventListener("webkitendfullscreen", pause);
    window.addEventListener("pagehide", pause);
    return () => {
      pause();
      player.removeEventListener("fullscreenchange", onFullscreenChange);
      player.removeEventListener("webkitendfullscreen", pause);
      window.removeEventListener("pagehide", pause);
    };
  }, [closable]);

  function close() {
    video.current?.pause();
    video.current?.load();
    video.current?.focus({ preventScroll: true });
    setStarted(false);
  }

  return (
    <div className="library-book-trailer">
      <p className="library-book-trailer-label">
        BOOK TRAILER{` · ${duration}`}
        {started && <button type="button" onClick={close} aria-label="Zavřít přehrávač">Zavřít ×</button>}
      </p>
      {/* Native lazy loading is not yet in the installed React video types. */}
      <video
        ref={video}
        {...{ loading: "lazy" }}
        aria-label={`${book.title} – book trailer`}
        controls
        playsInline
        poster={filmPoster(book.id)}
        preload={preload}
        style={aspectRatio ? { aspectRatio } : undefined}
        onPlay={closable ? () => setStarted(true) : undefined}
        src={book.trailer}
      >
        <track kind="captions" src={book.captions} srcLang="en" label="English" />
      </video>
    </div>
  );
}

export default function Home() {
  const [season, setSeason] = useState(() => isChristmasSeason(new Date()));
  const [christmas, setChristmas] = useState(season);
  const [powered, setPowered] = useState(false);
  const [activeZone, setActiveZone] = useState<ProjectCategory | null>(null);
  const [studyToolsVisible, setStudyToolsVisible] = useState(false);
  const studyToolsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let timer: number;
    function checkSeason() {
      window.clearTimeout(timer);
      const now = new Date();
      const active = isChristmasSeason(now);
      // Respect the visitor's switch until the season actually changes.
      if (active !== season) {
        setSeason(active);
        setChristmas(active);
      }
      // Prague midnight is always on a whole UTC hour, even for visitors abroad.
      const hour = 3_600_000;
      timer = window.setTimeout(checkSeason, hour - now.getTime() % hour);
    }
    checkSeason();
    document.addEventListener("visibilitychange", checkSeason);
    window.addEventListener("pageshow", checkSeason);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", checkSeason);
      window.removeEventListener("pageshow", checkSeason);
    };
  }, [season]);

  useEffect(() => {
    const section = studyToolsRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      setStudyToolsVisible(entry.intersectionRatio >= 0.3);
    }, { threshold: [0, 0.3] });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const zones = Object.entries(categoryConfig) as [
    ProjectCategory,
    (typeof categoryConfig)[ProjectCategory],
  ][];
  const activeBooks = libraryBooks.filter(book => book.status === "active" && book.url);
  const activeFutureLabs = futureLabs.filter((lab) => lab.url !== null);
  const plannedFutureLabs = futureLabs.filter((lab) => lab.url === null);

  const formatTrailerDuration = (durationSeconds: number) => {
    const elapsedSeconds = Math.floor(durationSeconds);
    const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
    const seconds = String(elapsedSeconds % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const renderLibraryBook = (book: LibraryBook) => {
    return (
      <ReadingRoom key={book.id} id={book.id} title={book.title}>
        <div className="binding">
          <div className="volume">
            <div className={`book-cover${book.cover ? " book-cover-image" : ""}`} aria-hidden="true">
              {book.cover ? (
                // Static Vite output has no Next image server. Keep the approved lazy WebP.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={book.cover} alt="" loading="lazy" decoding="async" width="1024" height="1536" />
              ) : (
                <div className="book-cover-frame">
                  <span className="book-cover-kicker">TITUL {String(book.number).padStart(2, "0")}</span>
                  <span className="book-cover-ornament">✦</span>
                  <strong className="book-cover-title">{book.title}</strong>
                  <span className="book-cover-rule" />
                  <span className="book-cover-subtitle">{book.subtitle}</span>
                  <span className="book-cover-author">{book.author}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="library-book-content">
          <div className="library-book-meta">
            <span>{book.author}</span>
            <span>{book.level}</span>
          </div>
          <h3>{book.title}</h3>
          <p className="library-book-subtitle">{book.subtitle}</p>
          <BookDescription book={book} />
          <div className="library-book-tags">
            {book.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <a
            aria-label={`${book.title} – otevřít knihu`}
            className="library-book-cta"
            href={book.url}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span>Otevřít knihu</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        {book.trailer && (
          <BookTrailer book={book} duration={formatTrailerDuration(book.trailerDurationSeconds)} />
        )}
      </ReadingRoom>
    );
  };

  const renderFutureLab = (lab: (typeof futureLabs)[number]) => {
    const content = (
      <>
        <span className="future-node" aria-hidden="true" />
        <ProjectGlyph id={lab.id} fallback={lab.glyph} />
        <strong>{lab.title}</strong>
      </>
    );

    return lab.url ? (
      <a
        aria-label={`${lab.title} – aktivní, otevřít projekt`}
        className="future-lab future-lab-active"
        href={lab.url}
        key={lab.id}
        rel="noopener noreferrer"
        target="_blank"
      >
        {content}
        <span className="future-status">
          <span className="future-status-dot" aria-hidden="true" />
          Aktivní
        </span>
        <span className="future-arrow" aria-hidden="true">↗</span>
      </a>
    ) : (
      <span className="future-lab future-lab-planned" key={lab.id}>
        {content}
        <span className="future-status future-status-planned">
          <span className="future-status-dot" aria-hidden="true" />
          Připravujeme
        </span>
      </span>
    );
  };

  return (
    <main
      className="site-shell"
      data-powered={powered}
      data-christmas={christmas || undefined}
      data-active-zone={activeZone ?? "none"}
    >
      <div className="ambient-grid" aria-hidden="true" />

      <header className="topbar">
        <div className="brand-tools">
          <a className="brand-mark" href="#top" aria-label={`${siteConfig.name} – začátek stránky`}>
            <span className="brand-glyph" aria-hidden="true"><span /></span>
            <span>{siteConfig.name}</span>
          </a>
          {season && <ChristmasSwitch active={christmas} toggle={() => setChristmas(value => !value)} />}
        </div>
        <nav aria-label="Sekce stránky">
          <a href="#projects">Projekty</a>
          <a href="#study-tools">AI učitel</a>
          <a href="#ziva-knihovna">Živá knihovna</a>
          <a href="#library">Knihovna</a>
          <a href="#more">Další projekty</a>
        </nav>
        <button
          className="power-switch"
          type="button"
          role="switch"
          aria-checked={powered}
          aria-describedby="lab-note"
          onClick={() => setPowered((value) => !value)}
        >
          <span className="switch-track" aria-hidden="true">
            <span className="switch-knob">
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M10 2v8m-4.5-5a7 7 0 1 0 9 0" />
              </svg>
            </span>
          </span>
          <span className="switch-label">{powered ? "ZHASNOUT LAB" : "ROZSVÍTIT LAB"}</span>
        </button>
        <span id="lab-note" className="sr-only">
          {powered
            ? "SchoolLab je aktivní. Animace výukových sekcí a projektové sítě jsou zapnuté."
            : "Všechny projekty jsou dostupné. Rozsviť SchoolLab a aktivuj jeho atmosféru."}
        </span>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        {christmas && <WinterSky />}
        <LanguageGlobe powered={powered} christmas={christmas} />

        <div className="hero-center">
          <div className="hero-copy">
            <p className="eyebrow">
              {christmas ? <>Veselé Vánoce <span aria-hidden="true">✦</span> <span lang="en">Merry Christmas</span></> : "Digitální školní laboratoř"}
            </p>
            <h1 id="hero-title">SCHOOLLAB</h1>
            <p className="hero-slogan" lang="en">
              <span>Explore.</span> <span>Learn.</span> <span>Build.</span>
            </p>
            <p className="hero-lead">Digitální prostor pro výuku, experimentování, čtení a objevování.</p>
            <a className="hero-link" href="#projects">
              Prohlédnout projekty <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="electro-world" aria-hidden="true">
          <CircuitBoard />
        </div>

        <Transfer />
      </section>

      <section className="project-network" id="projects" aria-labelledby="zones-title">
        <div className="section-heading">
          <h2 id="zones-title">Kam se dnes vydáš?</h2>
          <p>Interaktivní projekty pro výuku, procvičování, čtení i vlastní objevování.</p>
        </div>

        <div className="zones-grid">
          <div className="network-core" aria-hidden="true">
            <span className="core-node">
              <span className="core-charge" />
              <span className="core-word" />
            </span>
            <span className="core-twin twin-english" />
            <span className="core-twin twin-electro" />
            <span className="core-wave" />
          </div>
          {zones.map(([category, zone]) => {
            const zoneProjects = projects
              .filter((project) => project.category === category && project.status === "active")
              .sort((a, b) => a.order - b.order);

            return (
              <article
                className={`zone zone-${category}`}
                key={category}
                onMouseEnter={() => setActiveZone(category)}
                onMouseLeave={() => setActiveZone(null)}
                onFocus={() => setActiveZone(category)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setActiveZone(null);
                }}
              >
                <div className="zone-branch" aria-hidden="true"><span /></div>
                <header className="zone-header">
                  <span className="zone-symbol" aria-hidden="true">{category === "english" ? "Aa" : "Ω"}</span>
                  <div>
                    <p>{zone.label}</p>
                    <h3>{zone.title}</h3>
                  </div>
                </header>
                <p className="zone-description">{zone.description}</p>
                <div className="portal-list">
                  {zoneProjects.map((project) => (
                    <a
                      className="project-portal"
                      href={project.url ?? undefined}
                      key={project.id}
                      aria-label={`${project.cta}: ${project.title}`}
                    >
                      <span className="portal-rail" aria-hidden="true"><span /></span>
                      <svg className="portal-pulse" aria-hidden="true" focusable="false">
                        <rect width="100%" height="100%" rx="14" />
                      </svg>
                      <ProjectArt visual={project.visual} label={project.visualLabel} />
                      <span className="portal-content">
                        <span className="portal-meta">{project.shortTitle}</span>
                        <strong>{project.title}</strong>
                        <span className="portal-description">{project.description}</span>
                        <span className="portal-tags">
                          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                        </span>
                        <span className="portal-cta">
                          <span>{project.cta}</span>
                          <span aria-hidden="true">↗</span>
                        </span>
                      </span>
                    </a>
                  ))}
                  <span className="return-spark" aria-hidden="true" />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="study-tools"
        data-visible={studyToolsVisible}
        id="study-tools"
        ref={studyToolsRef}
        aria-labelledby="study-tools-title"
      >
        <Feed />
        <article className="study-tool-card">
          <div className="study-tool-copy">
            <p className="study-tool-kicker">{studyTool.label}</p>
            <h2 id="study-tools-title">{studyTool.title}</h2>
            <p className="study-tool-description">{studyTool.description}</p>
            <ul className="study-tool-benefits" aria-label="Co můžeš se studijním promptem dělat">
              {studyTool.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
            </ul>
            <div className="study-tool-actions">
              <a className="study-tool-cta" href={studyTool.url} rel="noopener noreferrer" target="_blank">
                <span>{studyTool.cta}</span><span aria-hidden="true">↗</span>
              </a>
              <p>{studyTool.note}</p>
            </div>
          </div>
          <LearningPath>
            <div className="study-tool-visual" aria-hidden="true">
              <svg viewBox="0 0 240 200" focusable="false">
                <defs>
                  <linearGradient id="lesson-page">
                    <stop stopColor="#307598"/><stop offset=".44" stopColor="#103752"/>
                    <stop offset=".5" stopColor="#6271a3"/><stop offset=".56" stopColor="#192a55"/><stop offset="1" stopColor="#61548b"/>
                  </linearGradient>
                </defs>
                <ellipse className="study-orbit" cx="120" cy="111" rx="107" ry="81" />
                <ellipse cx="120" cy="175" rx="96" ry="13" fill="#728bef" fillOpacity=".15" stroke="#90c7ff" strokeOpacity=".6" />
                <g transform="translate(0 53) scale(1 .72)">
                  <path d="M43 69h154v98H43Z" fill="#0c233c" stroke="#87cbea" strokeWidth="2" />
                  <path className="study-book" pathLength="1" d="M48 53q40-5 72 22 32-27 72-22v99q-42-3-72 16-30-19-72-16Z" />
                  <path className="study-book-trace" pathLength="1" d="M48 53q40-5 72 22 32-27 72-22v99q-42-3-72 16-30-19-72-16Z" />
                  <path className="study-book-lines" d="M120 75v93M59 73q24 0 48 14M59 91q24 0 48 14M59 109q24 0 36 7m86-43q-24 0-48 14m48 4q-24 0-48 14m48 4q-24 0-36 7" />
                </g>
                <path className="study-flow-rail study-flow-left" d="M109 65Q59 99 35 73T12 141" />
                <path className="study-flow-rail study-flow-right" d="M131 65Q181 99 205 73T228 141" />
                <path className="study-flow-pulse study-flow-pulse-left study-flow-pulse-cyan" d="M109 65Q59 99 35 73T12 141" pathLength="100" />
                <path className="study-flow-pulse study-flow-pulse-right study-flow-pulse-gold" d="M131 65Q181 99 205 73T228 141" pathLength="100" />
                <path className="study-brain" d="M119 26q-9-18-26-5-16-2-19 16-16 5-12 22-10 18 10 26 6 19 23 14 12 12 24-1Zm2 0q9-18 26-5 16-2 19 16 16 5 12 22 10 18-10 26-6 19-23 14-12 12-24-1Z" />
                <path d="M74 37 94 53 119 26M62 59l32-6-4 23-18 9m18-9 5 23m-5-23 29-8-25-15-1-32m26 77L90 76M166 37l-20 16-25-27m57 33-32-6 4 23 18 9m-18-9-5 23m5-23-29-8 25-15 1-32m-26 77 29-22" stroke="url(#synapse)" strokeWidth="1.7" fill="none" />
                {[[74,37],[94,53],[90,76],[168,85],[146,53],[150,76],[147,21]].map(([x,y]) =>
                  <circle key={x} className="study-node" cx={x} cy={y} r="3.2" />)}
                <circle className="study-spark" cx="120" cy="68" r="5" />
              </svg>
            </div>
          </LearningPath>
        </article>
      </section>

      <NotebookStudio powered={powered} />

      <section className="library-section" id="library" aria-labelledby="library-title">
        <Feed />
        <div className="library-heading">
          <div className="library-intro">
            <p className="eyebrow">INTERACTIVE READING</p>
            <h2 id="library-title">SchoolLab Library</h2>
          </div>
          <p>Klasická literatura jako interaktivní čtenářské dobrodružství. Čti, rozhoduj se a sleduj, jak tvoje volby mění příběh.</p>
        </div>

        <div className="library-shelf" role="group" aria-label="Knihy ve SchoolLab Library">
          <div className="library-books">
            {activeBooks.map(renderLibraryBook)}
          </div>

          <aside className="library-coming-soon" aria-labelledby="library-coming-title">
            <div className="bookcase">
              <ReadingLamp />
              <nav className="shelf-index" aria-label="Přejít na titul v knihovně">
                {activeBooks.map(book =>
                  <a key={book.id} href={`#book-${book.id}`}><span>{book.title}</span></a>
                )}
              </nav>
              <div className="library-spines" aria-hidden="true">
                {["one", "two", "three", "four", "five", "six"].map(spine =>
                  <span key={spine} className={`library-spine spine-${spine}`}>✦</span>
                )}
              </div>
            </div>
            <p className="library-coming-kicker">DALŠÍ TITULY PŘIPRAVUJEME</p>
            <h3 id="library-coming-title">Knihovna se bude postupně rozrůstat.</h3>
            <p>Další interaktivní svazky přibudou na polici postupně.</p>
          </aside>

          <div className="library-shelf-line" aria-hidden="true" />
        </div>
      </section>

      <section className="future-section" id="more" aria-labelledby="future-title">
        <div className="future-intro">
          <span className="future-expansion-mark" aria-hidden="true">EXPANSION NODE / 05</span>
          <p className="eyebrow">SchoolLab se rozšiřuje</p>
          <h2 id="future-title">Nové projekty přibývají.</h2>
          <p>Některé už můžeš otevřít, další oblasti postupně připravujeme.</p>
        </div>
        <div className="future-network">
          <ProjectHub />
          <div className="future-groups">
            <div className="future-group" role="group" aria-labelledby="future-active-title">
              <div className="future-group-heading">
                <div>
                  <p className="future-group-kicker">Aktivní projekty</p>
                  <h3 id="future-active-title">Dostupné nyní</h3>
                </div>
                <span className="future-group-count">
                  {String(activeFutureLabs.length).padStart(2, "0")}
                </span>
              </div>
              <div className="future-list">
                {activeFutureLabs.map(renderFutureLab)}
              </div>
            </div>

            <div className="future-group future-group-planned" role="group" aria-labelledby="future-planned-title">
              <div className="future-group-heading">
                <div>
                  <p className="future-group-kicker">Další směry</p>
                  <h3 id="future-planned-title">Připravujeme</h3>
                </div>
                <span className="future-group-count">
                  {String(plannedFutureLabs.length).padStart(2, "0")}
                </span>
              </div>
              <div className="future-list">
                {plannedFutureLabs.map(renderFutureLab)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer lang="en">
        <div className="footer-brand">
          <span className="brand-glyph" aria-hidden="true"><span /></span>
          <strong>{siteConfig.name}</strong>
        </div>
        <p>{siteConfig.slogan}</p>
        <div className="footer-meta">
          <p>
            DIGITAL LEARNING PROJECTS
            <span className="footer-divider" aria-hidden="true">·</span>
            <span className="footer-signature">AI + 👤 | HUMAN IN THE LOOP</span>
          </p>
        </div>
      </footer>
    </main>
  );
}
