// The two instruments share a 360 × 320 drawing area and a common baseline.
export function LanguageGlobe() {
  return (
    <svg viewBox="0 0 360 320" fill="none" stroke="currentColor" focusable="false">
      <defs>
        <pattern id="land-dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.15" fill="currentColor" stroke="none" />
        </pattern>
        <radialGradient id="ocean" cx=".35" cy=".35" r=".7">
          <stop stopColor="#154351" />
          <stop offset="1" stopColor="#091922" />
        </radialGradient>
        <clipPath id="globe-edge"><circle cx="175" cy="162" r="109" /></clipPath>
        <path id="globe-route" pathLength="100" d="M37 218C87 236 300 145 315 98" />
      </defs>
      <g opacity=".42">
        <circle cx="175" cy="162" r="128" strokeDasharray="1 6" strokeWidth="2" />
        <path d="M27 162h296M175 15v292" strokeDasharray="2 6" />
        <path d="M39 59h14m-7-7v14M288 257h12m-6-6v12M96 286h10m-5-5v10" />
        <ellipse cx="175" cy="162" rx="72" ry="151" transform="rotate(-40 175 162)" />
      </g>
      <path d="M37 218C-17 194 316 52 315 98" opacity=".8" />
      <g transform="rotate(-15 175 162)">
        <circle cx="175" cy="162" r="109" fill="url(#ocean)" strokeWidth="1.5" />
        <g opacity=".36" strokeWidth=".85">
          {[32, 63, 89, 103].map(r => <ellipse key={r} cx="175" cy="162" rx={r} ry="109" />)}
          <path d="M175 53v218M66 162h218M72 126Q175 144 278 126M72 198Q175 180 278 198M89 95Q175 121 261 95M89 229Q175 203 261 229M114 72Q175 93 236 72M114 252Q175 231 236 252" />
        </g>
        <g clipPath="url(#globe-edge)" strokeWidth=".65" fill="url(#land-dots)" strokeLinejoin="round">
          <path d="M158 136l13-10 15 1 4 5 15 4 3-5 18 5 6 22 12 6-7 12-10 6-5 14 2 9-9 5-6 15-12 8-7-5-4-17-5-9 3-11-7-9-3-12-9-2-10 2-11-9 1-13Z" />
          <path d="M147 121l5-12 11 2 6-7-4-6 11-2 9-9 11 3 6-6-6-4-5 4-5-4 5-10 23-12 8 4 3 7-11-1 6 9 10 1 14-13 12 6 32 41-5 24-11 13-6 15-11-14-1-11-9-1 5 10-13 10-10-19 2-12-13-3-3-6 10-3-8-4-10 2-1 7-8-2-2-10-12-2 8 12-4 3-12-13-8 7-5 9Z" />
          <path d="M98 57l40 5 3 13-17 10-9 12-13-6-2-16ZM156 88l7-1 1 6-6 6-6-1ZM142 92l6-3 2 7-9 2ZM59 100l34-12 10 15-11 9 12 5-12 7-7 17-11-4 9 17-14-8ZM68 164l22 4 12 14 18 5-6 14-9 6-3 19-9 9-6-13-5-28-14-8ZM233 204l7-6-5 18-6 2Z" />
        </g>
      </g>
      <use href="#globe-route" stroke="#90f7f5" strokeWidth="1.5" />
      <use href="#globe-route" className="signal" />
      <path d="M82 150Q130 61 197 119T272 208" strokeDasharray="4 4" />
      {[[82,150],[197,119],[272,208],[61,218],[292,126]].map(([x,y]) =>
        <g key={x} className="beacon" transform={`translate(${x} ${y})`}>
          <circle r="8" fill="#0c2530" strokeOpacity=".65" />
          <circle r="3.5" fill="#a0ffff" />
        </g>
      )}
      <g className="greetings" fill="#0e303b" strokeWidth="1.2">
        <path d="M23 70q0-12 12-12h70q12 0 12 12v22q0 12-12 12h-9l-2 14-16-14H35q-12 0-12-12Z" />
        <path d="M222 226q0-10 10-10h8l12-12 1 12h40q10 0 10 10v20q0 10-10 10h-61q-10 0-10-10Z" />
        <text x="70" y="88" fontSize="21">Hello!</text>
        <text x="262" y="242" fontSize="17">Ahoj</text>
      </g>
    </svg>
  );
}

export function CircuitBoard() {
  return (
    <svg viewBox="0 0 360 320" fill="none" stroke="currentColor" strokeLinejoin="round" focusable="false">
      <defs>
        <pattern id="contacts" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.1" fill="currentColor" stroke="none" />
        </pattern>
        <path id="copper" pathLength="100" d="M20 207h47l29-29h63v-58h111l30-30h35M32 237h54l33-33h60l27 27h36l48-48h46M151 273h48l22-22h53l42-42h14" />
      </defs>
      <g strokeOpacity=".36">
        <path d="M26 104h51l54 54M59 81h24l33 33M85 33v23l58 58M29 193h30l24-24h42M52 256h42l34-34h35l26 26M179 22v82M217 32v59M233 92l40-40h33M230 105h31l34-34h18M245 137h83M220 204h37l36-36h39M246 276h39l37-37h20" />
        <circle cx="178" cy="140" r="110" strokeDasharray="1 6" strokeWidth="2" />
        <path d="M36 58h14m-7-7v14M307 268h12m-6-6v12M128 279h10m-5-5v10" />
        <path d="M22 133h48v36H22zM285 108h45v18h-45z" fill="url(#contacts)" stroke="none" opacity=".65" />
      </g>
      <use href="#copper" strokeWidth="1.6" />
      <use href="#copper" className="signal" />
      <g strokeWidth="1.6" fill="#201e19">
        {[[20,207],[32,237],[85,33],[335,90],[336,183],[151,273],[330,209],[179,22],[26,104],[306,52]].map(([cx,cy]) =>
          <circle key={cx} cx={cx} cy={cy} r="4" />
        )}
        <circle cx="178" cy="140" r="90" fill="#131c20" />
        <circle cx="178" cy="140" r="82" strokeOpacity=".48" />
      </g>
      <g className="meter">
        <path d="M115 153a65 65 0 0 1 126 0" opacity=".65" />
        {Array.from({ length: 31 }, (_, i) =>
          <path key={i} d={i % 5 ? "M178 93v6" : "M178 92v13"} transform={`rotate(${i * 5 - 75} 178 170)`} strokeWidth={i % 5 ? 1 : 2.5} />
        )}
        <text x="126" y="166">0</text><text x="178" y="121">6</text><text x="230" y="166">12</text>
        <text x="178" y="200" fontSize="22">V</text>
        <path className="meter-needle" d="M175 170l3-67 3 67Z" fill="#ffe4a3" stroke="none" />
        <circle cx="178" cy="170" r="7" strokeWidth="2" fill="#423423" />
        <circle cx="178" cy="170" r="2" fill="currentColor" />
        <path d="M131 186h12m70 0h12m-6-6v12" />
      </g>
      <g strokeWidth="1.6">
        <path d="M86 237l19 19h17l5-9 9 18 9-18 6 9h11l17 17" strokeLinecap="round" />
        <path d="M280 210v-19a12 12 0 0 1 24 0v19Zm-3 1h30m-21 0v18m12-18v9" fill="#26241c" className="led-fill" />
        <path d="M286 196v-5q0-5 5-5" stroke="#fff1cd" />
      </g>
    </svg>
  );
}

function Flashcards() {
  return (
    <g strokeWidth="1.8" strokeLinejoin="round">
      <g transform="rotate(13 108 100)">
        <rect x="61" y="46" width="104" height="122" rx="10" fill="#184756" />
        <path d="M92 150h46m-55-8h66" opacity=".65" />
      </g>
      <g transform="rotate(-11 92 94)">
        <rect x="32" y="31" width="113" height="126" rx="10" fill="#10323f" />
        <path d="M45 51h86M45 135h86" opacity=".5" />
        <text x="88" y="103" fontSize="36" fontFamily="Georgia, serif" fontStyle="italic" fill="#ccfbff" stroke="none" textAnchor="middle">Hello!</text>
        <path d="M54 111q28 4 67-1" stroke="#f8bc6d" />
      </g>
      <g className="detail">
        <path d="M118 109h46q10 0 10 10v17q0 9-10 9h-5l-13 12v-12h-28q-10 0-10-9v-17q0-10 10-10Z" fill="#83e9e9" />
        <path d="M125 127h32" stroke="#12323c" strokeWidth="6" strokeLinecap="round" strokeDasharray=".1 15" />
      </g>
    </g>
  );
}

function LetterBlocks() {
  return (
    <g strokeLinejoin="round" strokeWidth="1.4">
      {["A", "B", "C"].map((letter,i) =>
        <g key={letter} transform={`translate(${[60,22,98][i]} ${[20,89,89][i]})`}>
          <g className={i === 0 ? "detail" : undefined}>
            <path d="M0 19 36 0l36 19-36 19Z" fill={i === 0 ? "#57cbce" : "#296779"} />
            <path d="M0 19l36 19v41L0 60Z" fill="#153d55" />
            <path d="M36 38l36-19v41L36 79Z" fill="#0c2539" />
            <text transform="matrix(1 .52 0 1 5 54)" fontWeight="700" fontSize="32" fill="#bafaff" stroke="none">{letter}</text>
            <path d="M47 48l14-7v12l-14 7Z" strokeOpacity=".65" />
          </g>
        </g>
      )}
    </g>
  );
}

function Kingdom() {
  return (
    <g strokeWidth="1.7" strokeLinejoin="round">
      <circle cx="96" cy="97" r="73" strokeDasharray="1 5" />
      <path d="M13 160h166M45 170h102M28 148h136" />
      <path d="M96 53V17l31 9-31 9" fill="#ffbc5b" />
      <path d="M65 148V65l31-22 31 22v83Z" fill="#54391d" />
      {[25,123].map(x =>
        <g key={x} transform={`translate(${x} 73)`}>
          <path d="M4 75V24L0 18V0h10v9h7V0h9v9h7V0h11v18l-5 6v51Z" fill="#382919" />
          <path d="M4 24h35M17 53V39a5 5 0 0 1 10 0v14Z" />
        </g>
      )}
      <path className="detail" d="M101 61 78 96h16l-7 24 28-39H99Z" fill="#ffca63" />
      <path d="M83 148v-12a13 13 0 0 1 26 0v12" fill="#211e1a" />
      <path d="M32 43h14m-7-7v14m100-10h18m-9-9v18" />
    </g>
  );
}

function Bulb() {
  return (
    <g strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <path d="M85 130H32v6l-7 4 14 6-14 6 7 4v4h58m12 0h58v-30h-53M90 148v24m12-18v12" />
      <path className="detail" d="M80 107C80 91 61 86 61 65a35 35 0 0 1 70 0c0 21-19 26-19 42Z" fill="#735126" />
      <path d="M90 106 79 63l12 9 5-9 5 9 12-9-11 43M80 114h32m-29 7h26m-24 0v9m22-9v9" stroke="#fff1bd" />
      <path d="M96 8v11m-34 2 6 9m62-9-6 9M36 65h12m96 0h12M50 104l9-8m83 8-9-8" />
      <circle cx="32" cy="130" r="4" fill="currentColor" />
      <circle cx="160" cy="130" r="4" fill="currentColor" />
    </g>
  );
}

const artwork = { dialogue: Flashcards, language: LetterBlocks, voltage: Kingdom, circuit: Bulb };

export function ProjectArt({ visual, label }: { visual: string; label: string }) {
  const Drawing = Object.hasOwn(artwork, visual) ? artwork[visual as keyof typeof artwork] : null;
  return (
    <span className={`portal-visual visual-${visual}`} aria-hidden="true">
      {Drawing ? (
        <svg viewBox="0 0 192 192" fill="none" stroke="currentColor" focusable="false">
          <Drawing />
        </svg>
      ) : label}
    </span>
  );
}
