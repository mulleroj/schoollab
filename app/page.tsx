"use client";

import { CircuitBoard, LanguageGlobe, ProjectArt } from "./illustrations";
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

export default function Home() {
  const [powered, setPowered] = useState(false);
  const [activeZone, setActiveZone] = useState<ProjectCategory | null>(null);
  const [studyToolsVisible, setStudyToolsVisible] = useState(false);
  const studyToolsRef = useRef<HTMLElement | null>(null);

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
  const activeFutureLabs = futureLabs.filter((lab) => lab.url !== null);
  const plannedFutureLabs = futureLabs.filter((lab) => lab.url === null);

  const formatTrailerDuration = (durationSeconds: number) => {
    const elapsedSeconds = Math.floor(durationSeconds);
    const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
    const seconds = String(elapsedSeconds % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const renderLibraryBook = (book: LibraryBook) => {
    const content = (
      <>
        <div className={`book-cover${book.cover ? " book-cover-image" : ""}`} aria-hidden="true">
          {book.cover ? (
            <img src={book.cover} alt="" loading="lazy" decoding="async" />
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
        <div className="library-book-content">
          <div className="library-book-meta">
            <span>INTERACTIVE READING</span>
            <span>{book.level}</span>
          </div>
          <h3>{book.title}</h3>
          <p className="library-book-subtitle">{book.subtitle}</p>
          <p className="library-book-description">{book.description}</p>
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
          <div className="library-book-trailer">
            <p className="library-book-trailer-label">
              BOOK TRAILER{book.trailerDurationSeconds == null ? "" : ` · ${formatTrailerDuration(book.trailerDurationSeconds)}`}
            </p>
            {/* The supplied trailer has no caption asset. */}
            {/* eslint-disable-next-line jsx-a11y/media-has-caption -- no captions were supplied with the source video */}
            <video
              aria-label={`${book.title} – book trailer`}
              controls
              playsInline
              preload="metadata"
              src={book.trailer}
            />
          </div>
        )}
      </>
    );

    return book.status === "active" && book.url ? (
      <article className="library-book" key={book.id}>
        {content}
      </article>
    ) : (
      <article className="library-book library-book-planned" key={book.id}>
        {content}
      </article>
    );
  };

  const renderFutureLab = (lab: (typeof futureLabs)[number]) => {
    const content = (
      <>
        <span className="future-node" aria-hidden="true" />
        <span className="future-glyph" aria-hidden="true">{lab.glyph}</span>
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
        <span className="future-status" aria-label="Aktivní">
          <span className="future-status-dot" aria-hidden="true" />
          Aktivní
        </span>
        <span className="future-arrow" aria-hidden="true">↗</span>
      </a>
    ) : (
      <span className="future-lab future-lab-planned" key={lab.id}>
        {content}
        <span className="future-status future-status-planned" aria-label="Připravujeme">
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
      data-active-zone={activeZone ?? "none"}
    >
      <div className="ambient-grid" aria-hidden="true" />

      <header className="topbar">
        <a className="brand-mark" href="#top" aria-label={`${siteConfig.name} – začátek stránky`}>
          <span className="brand-glyph" aria-hidden="true"><span /></span>
          <span>{siteConfig.name}</span>
        </a>
        <nav aria-label="Sekce stránky">
          <a href="#projects">Projekty</a>
          <a href="#study-tools">AI učitel</a>
          <a href="#library">Knihovna</a>
          <a href="#more">Další projekty</a>
        </nav>
        <button
          className="power-switch"
          type="button"
          role="switch"
          aria-checked={powered}
          aria-label="Rozsvítit LAB"
          aria-describedby="lab-note"
          onClick={() => setPowered((value) => !value)}
        >
          <span className="switch-track" aria-hidden="true"><span className="switch-knob" /></span>
          <span className="switch-label">{powered ? "LAB ON" : "ROZSVÍTIT LAB"}</span>
        </button>
        <span id="lab-note" className="sr-only">
          {powered
            ? "SchoolLab je aktivní. Oba světy i projektová síť jsou pod proudem."
            : "Všechny projekty jsou dostupné. Rozsviť SchoolLab a aktivuj jeho atmosféru."}
        </span>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="language-world" aria-hidden="true">
          <LanguageGlobe />
        </div>

        <div className="hero-center">
          <div className="hero-copy">
            <p className="eyebrow">Digitální školní laboratoř</p>
            <h1 id="hero-title">SCHOOLLAB</h1>
            <p className="hero-slogan" aria-label={siteConfig.slogan}>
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

        <div className="brand-connection" aria-hidden="true">
          <svg viewBox="0 0 1440 122" preserveAspectRatio="none" focusable="false">
            <defs>
              <linearGradient id="brand-line-gradient" x1="0" x2="1">
                <stop offset="0" stopColor="var(--cyan)" />
                <stop offset="0.48" stopColor="#c6d6d7" />
                <stop offset="1" stopColor="var(--amber)" />
              </linearGradient>
            </defs>
            <path className="connection-ghost" d="M0 61H620L640 36H800L820 61H1440" />
            <path className="connection-line" pathLength="1" d="M0 61H620L640 36H800L820 61H1440" />
            <path className="connection-pulse" pathLength="1" d="M0 61H620L640 36H800L820 61H1440" />
          </svg>
        </div>
      </section>

      <section className="project-network" id="projects" aria-labelledby="zones-title">
        <div className="section-heading">
          <h2 id="zones-title">Kam se dnes vydáš?</h2>
          <p>Interaktivní projekty pro výuku, procvičování, čtení i vlastní objevování.</p>
        </div>

        <div className="zones-grid">
          <div className="network-core" aria-hidden="true"><span className="core-node" /></div>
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
          <div className="study-tool-visual" aria-hidden="true">
            <svg viewBox="0 0 240 200" focusable="false">
              <path className="study-orbit" d="M35 101c0-39 38-70 85-70s85 31 85 70-38 70-85 70-85-31-85-70Z" />
              <path className="study-book" pathLength="1" d="M53 63c23-8 45-5 67 9v91c-22-14-44-17-67-9V63Zm134 0c-23-8-45-5-67 9v91c22-14 44-17 67-9V63Z" />
              <path className="study-book-trace" pathLength="1" d="M53 63c23-8 45-5 67 9v91c-22-14-44-17-67-9V63Zm134 0c-23-8-45-5-67 9v91c22-14 44-17 67-9V63Z" />
              <path className="study-book-lines" d="M67 80c14-3 27-1 39 5m-39 9c14-3 27-1 39 5m28-9c12-6 25-8 39-5m-39 19c12-6 25-8 39-5" />
              <circle className="study-spark" cx="120" cy="41" r="5" />
              <circle className="study-node" cx="44" cy="123" r="4" />
              <circle className="study-node" cx="196" cy="123" r="4" />
              <path className="study-flow-rail study-flow-left" d="M106 69C96 78 91 88 87 98c-5 11-20 17-39 24" />
              <path className="study-flow-rail study-flow-right" d="M134 69c10 9 15 19 19 29 5 11 20 17 39 24" />
              <path className="study-flow-pulse study-flow-pulse-left study-flow-pulse-cyan" d="M106 69C96 78 91 88 87 98c-5 11-20 17-39 24" pathLength="100" />
              <path className="study-flow-pulse study-flow-pulse-right study-flow-pulse-gold" d="M134 69c10 9 15 19 19 29 5 11 20 17 39 24" pathLength="100" />
              <path className="study-brain" d="M106 44c-8-8-21-2-20 8-9 4-8 17 1 20 1 10 14 13 20 5m7-33c8-8 21-2 20 8 9 4 8 17-1 20-1 10-14 13-20 5m-2-31v31" />
            </svg>
            <span>LEARN · PRACTICE · REMEMBER</span>
          </div>
        </article>
      </section>

      <section className="library-section" id="library" aria-labelledby="library-title">
        <div className="library-heading">
          <div className="library-intro">
            <p className="eyebrow">INTERACTIVE READING</p>
            <h2 id="library-title">SchoolLab Library</h2>
          </div>
          <p>Klasická literatura jako interaktivní čtenářské dobrodružství. Čti, rozhoduj se a sleduj, jak tvoje volby mění příběh.</p>
        </div>

        <div className="library-shelf" aria-label="Knihy ve SchoolLab Library">
          <div className="library-books">
            {libraryBooks.filter((book) => book.status === "active" && book.url).map(renderLibraryBook)}
          </div>

          <aside className="library-coming-soon" aria-labelledby="library-coming-title">
            <div className="library-spines" aria-hidden="true">
              <span className="library-spine spine-one" />
              <span className="library-spine spine-two" />
              <span className="library-spine spine-three" />
              <span className="library-spine spine-four" />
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
          <div className="future-expansion-mark" aria-hidden="true">
            <span className="future-expansion-code">EXPANSION NODE / 05</span>
            <span className="future-expansion-track"><span /></span>
          </div>
          <p className="eyebrow">SchoolLab se rozšiřuje</p>
          <h2 id="future-title">Nové projekty přibývají.</h2>
          <p>Některé už můžeš otevřít, další oblasti postupně připravujeme.</p>
        </div>
        <div className="future-network">
          <span className="future-network-rail" aria-hidden="true"><span /></span>
          <div className="future-groups">
            <div className="future-group" role="group" aria-labelledby="future-active-title">
              <div className="future-group-heading">
                <div>
                  <p className="future-group-kicker">Aktivní projekty</p>
                  <h3 id="future-active-title">Dostupné nyní</h3>
                </div>
                <span className="future-group-count" aria-label={`${activeFutureLabs.length} aktivní projekty`}>
                  {String(activeFutureLabs.length).padStart(2, "0")}
                </span>
              </div>
              <div className="future-list" aria-label="Dostupné projekty">
                {activeFutureLabs.map(renderFutureLab)}
              </div>
            </div>

            <div className="future-group future-group-planned" role="group" aria-labelledby="future-planned-title">
              <div className="future-group-heading">
                <div>
                  <p className="future-group-kicker">Další směry</p>
                  <h3 id="future-planned-title">Připravujeme</h3>
                </div>
                <span className="future-group-count" aria-label={`${plannedFutureLabs.length} připravované projekty`}>
                  {String(plannedFutureLabs.length).padStart(2, "0")}
                </span>
              </div>
              <div className="future-list" aria-label="Připravované projekty">
                {plannedFutureLabs.map(renderFutureLab)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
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
