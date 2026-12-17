import { useState, type ReactNode } from "react";

const steps = ["Pochopit", "Procvičit", "Zapamatovat si", "Ověřit"];
const answers = ["borrow", "lend"];

// Four independent paths converge in the synapses above the book.
const routes = [
  "M30 196Q42 95 158 109L185 73L220 81",
  "M173 207L137 159L160 115L210 121L220 81",
  "M307 207L341 161L329 118L275 116L258 74",
  "M450 196Q430 85 329 118L296 72L258 74",
];

export function LearningPath({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const expected = step === 1 ? "borrow" : "lend";
  const correct = choice === expected;
  const next = (step + 1) % steps.length;

  function chooseStep(index: number) {
    if (step === index) return;
    setStep(index);
    setChoice(null);
    setRevealed(false);
  }

  return (
    <div className="lesson" role="group" aria-label="Ukázka čtyř kroků učení">
      <div className="lesson-art" aria-hidden="true">
        <svg className="lesson-map" viewBox="0 0 480 218" fill="none">
          <defs>
            <radialGradient id="memory-light">
              <stop stopColor="#7473ff" stopOpacity=".42" />
              <stop offset="1" stopColor="#6366ea" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="synapse">
              <stop stopColor="#56e6f4" /><stop offset=".5" stopColor="#b8afff" /><stop offset="1" stopColor="#ffce76" />
            </linearGradient>
          </defs>
          <ellipse cx="240" cy="106" rx="211" ry="111" fill="url(#memory-light)" />
          <g stroke="url(#synapse)" strokeOpacity=".37">
            <ellipse cx="240" cy="116" rx="189" ry="59" transform="rotate(-12 240 116)" />
            <ellipse cx="240" cy="116" rx="201" ry="69" transform="rotate(12 240 116)" strokeDasharray="2 5" />
            <path d="m22 107 55-51 63 36 50-47 50 34 46-42 61 46 64-21 39 61-42 35-39-55-39 15-48-50-64 8-8 43-86-8-42 46-60-50m55-51 5 101 58-65 18 67m188-76 62 75 3-96" />
          </g>
          {routes.map((path, i) => (
            <g key={path} className={step === i ? "route selected" : "route"}>
              <path d={path} />
              {step === i && <path className="lesson-signal" d={path} pathLength="100" />}
            </g>
          ))}
          {[[22,107],[77,56],[84,156],[140,92],[190,45],[286,37],[347,83],[411,62],[450,123],[408,158],[369,103],[158,109],[329,118],[185,73],[296,72],[275,116]].map(([x,y],i) =>
            <circle key={x} className={i%4 === step ? "lit-star" : undefined} cx={x} cy={y} r={i%4 === step ? 3.8 : 2.2} fill={x > 270 ? "#ffd28c" : "#86dfff"} />
          )}
        </svg>
        {children}
      </div>
      <div className="lesson-steps" role="group" aria-label="Vyber krok učení">
        {steps.map((label, index) => (
          <button key={label} type="button" aria-pressed={index === step} aria-controls="lesson-example"
            onClick={() => chooseStep(index)}>
            <span aria-hidden="true">{index + 1}</span>{label}
          </button>
        ))}
      </div>
      <div className="lesson-example" id="lesson-example">
        <div className="lesson-header">
          <p>Ukázka učení<span> · Angličtina</span></p>
          <button type="button" aria-controls="lesson-example"
            aria-label={next ? `Další krok – ${steps[next]}` : "Znovu od začátku"}
            onClick={() => chooseStep(next)}>
            {next ? "Další krok" : "Znovu"} <span aria-hidden="true">{next ? "→" : "↺"}</span>
          </button>
        </div>
        <span className="sr-only" aria-live="polite">Krok {step + 1} ze 4 – {steps[step]}</span>
        <div key={step} className="lesson-task">
          {step === 0 && (
            <>
              <h3>Kdo komu půjčuje?</h3>
              <p><b lang="en">Borrow</b> znamená půjčit <strong>si</strong>. <b lang="en">Lend</b> znamená půjčit <strong>někomu</strong>.</p>
              <p lang="en">I borrow a book from you. <span aria-hidden="true">⇄</span> You lend me a book.</p>
            </>
          )}
          {step === 2 && (
            <>
              <h3>Jak řekneš anglicky „půjčit si“?</h3>
              <button type="button" className="lesson-recall" onClick={() => setRevealed(!revealed)} aria-expanded={revealed}>
                {revealed ? "Skrýt odpověď" : "Odkrýt odpověď"}
              </button>
              <p aria-live="polite">{revealed && <><b lang="en">Borrow.</b> Beru si knihu. Obě slova začínají na B.</>}</p>
            </>
          )}
          {(step === 1 || step === 3) && (
            <>
              <h3 lang="en">{step === 1 ? "Can I ___ your pen?" : "I can ___ you my notes."}</h3>
              <div role="group" aria-label="Vyber správné slovo">
                {answers.map(word =>
                  <button type="button" key={word} lang="en" aria-pressed={choice === word}
                    onClick={() => setChoice(word)}>{word}</button>
                )}
              </div>
              <p aria-live="polite" className={choice ? (correct ? "correct" : "retry") : undefined}>{!choice ? "Které slovo patří do věty?" :
                correct ? step === 1 ? "Správně. Ptám se, jestli si můžu půjčit pero." : "Správně. Nabízím ti své poznámky." :
                step === 1 ? "Zkus to znovu. Kdo si chce pero půjčit?" : "Ještě jednou. Kdo tu nabízí své poznámky?"}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
