import { useEffect, useRef, useState } from "react";
import { Feed } from "./instruments";

const generators = [
  {
    name: "Immersive Audio",
    lang: "en",
    description: "Připrav zadání pro podcast, dramatizaci nebo jazykový poslech s vypravěčem, dialogy a zvukovou režií.",
  },
  {
    name: "Audio & Video",
    lang: "en",
    description: "Vytvoř prompt pro zvukový přehled, videosouhrn nebo filmově zpracované představení tématu.",
  },
  {
    name: "Prezentace",
    description: "Sestav zadání pro prezentaci podle tématu, publika, struktury a zvoleného vizuálního stylu.",
  },
  {
    name: "Infografiky a komiksy",
    description: "Navrhni prompt pro infografiku nebo komiks podle věku žáků, formátu a výtvarného stylu.",
  },
  {
    name: "Gemini Notebook Sites",
    lang: "en",
    description: "Připrav zadání pro interaktivní výukový web s pracovními listy, kvízy, časovými osami nebo simulátory.",
  },
] as const;

export function NotebookStudio() {
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(false);
  const card = useRef<HTMLDivElement>(null);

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
          <p>S robotem Vojtou si připravíš prompty pro Gemini Notebook. Vyber si formát výukového materiálu a sestav zadání podle toho, co chceš se třídou prozkoumat.</p>
        </div>

        <div className="notebook-studio-art">
          {/* Original Vojta portrait from the published Živá knihovna. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/ziva-knihovna-vojta.png"
            alt="Robot Vojta sedí na hromádce knih pod zlatou lampou."
            width={528}
            height={704}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="notebook-studio-controls">
          <div className="notebook-studio-generators" role="group" aria-label="Generátory promptů">
            {generators.map((generator, index) => (
              <button
                key={generator.name}
                type="button"
                lang={"lang" in generator ? generator.lang : undefined}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                {generator.name}
              </button>
            ))}
          </div>
          <p className="notebook-studio-description" aria-live="polite" aria-atomic="true">{generators[selected].description}</p>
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
