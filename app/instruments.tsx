const traces = [
  "M192 104H98L65 71H24", "M148 118H93L66 91H43", "M181 65L154 38H87L69 20H39",
  "M106 145H60L37 168H25", "M102 164H73L48 189H26", "M107 203H52L32 223H27",
  "M124 234H76L37 273H17", "M168 254H86L58 282v28H22", "M185 271v33l-25 25H76",
  "M228 85l47-47h34l18-18h37", "M270 89h47l35-35h46", "M309 116h25l31-31h45",
  "M295 149h54l27-27h25", "M314 171h55l24-24h20", "M312 202h71l19 19h11",
  "M315 218h42l28 28h20", "M280 242h55l34 34h37", "M239 274v20l33 33h78",
  "M274 263l42 42h78",
];

export function CircuitBoard() {
  return (
    <svg viewBox="0 0 420 360" focusable="false" className="board" fill="none">
      <defs>
        <linearGradient id="brass" x2=".8" y2="1">
          <stop stopColor="#613514" /><stop offset=".23" stopColor="#ffde99" />
          <stop offset=".42" stopColor="#945622" /><stop offset=".56" stopColor="#4a2815" />
          <stop offset=".78" stopColor="#ffc275" /><stop offset="1" stopColor="#492310" />
        </linearGradient>
        <linearGradient id="steel" x2=".55" y2="1">
          <stop stopColor="#5a6265" /><stop offset=".43" stopColor="#222727" />
          <stop offset=".68" stopColor="#090c0d" /><stop offset="1" stopColor="#393839" />
        </linearGradient>
        <radialGradient id="porcelain" cx=".49" cy=".54" r=".55">
          <stop stopColor="#fff5d5" /><stop offset=".72" stopColor="#ebd5ac" />
          <stop offset=".87" stopColor="#c39b6c" /><stop offset="1" stopColor="#422e1e" />
        </radialGradient>
        <linearGradient id="reflection" x2=".6" y2="1">
          <stop stopColor="white" stopOpacity=".52" /><stop offset=".75" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <pattern id="copper-vias" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.25" fill="#c48844" opacity=".55" />
        </pattern>
        <clipPath id="glass"><circle cx="210" cy="180" r="114" /></clipPath>
        <marker id="terminal" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="5" refY="5">
          <circle cx="5" cy="5" r="3.1" stroke="#dc9d4c" strokeWidth="1.4" fill="#1e1713" />
        </marker>
      </defs>
      <path d="M24 111h45v25H24zM369 10h45v27h-45zM360 319h45v27h-45zM78 297h58v18H78z" fill="url(#copper-vias)" />
      <g stroke="#b17438" strokeOpacity=".7" strokeWidth="1.25" markerEnd="url(#terminal)">
        {traces.map(d => <path key={d} d={d} />)}
      </g>
      <g className="charge" strokeWidth="2.25" strokeLinecap="round">
        {traces.map(d => <path key={d} d={d} pathLength="100" />)}
      </g>
      <g className="gauge">
        <circle cx="210" cy="184" r="140" fill="#0b0d0e" stroke="#523318" strokeWidth="2" />
        <circle cx="210" cy="180" r="138" fill="url(#steel)" stroke="url(#brass)" strokeWidth="3" />
        <circle cx="210" cy="180" r="133" stroke="#0a1012" strokeWidth="2" />
        <circle cx="210" cy="180" r="122" stroke="url(#brass)" strokeWidth="6" fill="#0a0d0e" />
        <circle cx="210" cy="180" r="116" fill="url(#porcelain)" />
        {Array.from({ length: 8 }, (_, i) =>
          <g key={i} transform={`rotate(${i * 45 + 22.5} 210 180)`}>
            <circle cx="210" cy="51" r="4.3" stroke="#080b0f" fill="url(#brass)" />
            <path d="M207 51h6" stroke="#2a2216" strokeWidth="1.6" />
          </g>
        )}
        <g clipPath="url(#glass)">
          <circle className="backlight" cx="210" cy="180" r="115" fill="#ffb535" />
          <g transform="translate(210 213)">
            <path d="M-101.6-41.2A109.6 109.6 0 0 1 101.6-41.2" stroke="#392c23" />
            <path d="M70-94A117 117 0 0 1 108.5-43.9" stroke="#bb4527" strokeWidth="4" />
            {Array.from({length: 61}, (_,i) =>
              <path key={i} transform={`rotate(${i * 136 / 60 - 68})`} stroke={i >= 47 ? "#a42c17" : "#182023"}
                strokeWidth={i % 5 ? 1.1 : 2.4} d={i % 5 ? "M0-110v7" : "M0-110v15"} />
            )}
            {Array.from({length: 7}, (_,i) => {
              const t = (i / 6 - .5) * 136 * Math.PI / 180;
              return <text key={i} x={82 * Math.sin(t)} y={-82 * Math.cos(t) + 6} fontSize="18">{i*2}</text>;
            })}
            <text y="-34" fontSize="25">V</text>
            <text y="47" fontSize="10" letterSpacing="2">SCHOOLLAB</text>
            <path d="M-14 56h28m-28 4h7m3 0h8m3 0h7" stroke="#473c2b" />
            <g className="needle">
              <path d="M-2 17-.8-106H1L3 17Z" fill="#70421d" opacity=".28" transform="translate(3 3)" />
              <path d="M-3 15-1-110H1L3 15Z" fill="#c73617" />
              <path d="M-4 17-2-29h4l2 46Z" fill="#292423" />
            </g>
            <circle r="13" fill="#121619" stroke="#b38956" strokeWidth="2" />
            <circle r="8" fill="url(#brass)" stroke="#ffdc91" />
            <circle r="2" fill="#573e26" />
          </g>
          <path className="glint" fill="url(#reflection)" d="M75 186Q180 152 344 167L374 23H63Z" />
          <path d="M108 156A105 105 0 0 1 242 80" stroke="white" strokeWidth="3" strokeOpacity=".5" strokeLinecap="round" />
        </g>
        <circle cx="210" cy="309" r="6" fill="#101214" stroke="url(#brass)" strokeWidth="2" />
        <circle className="pilot" cx="210" cy="309" r="4" />
      </g>
    </svg>
  );
}


export function Feed() {
  const traces = "M0 26H252L268 10H522L537 25H663L678 10H932L948 26H1200";
  return (
    <svg aria-hidden="true" focusable="false" className="feed" viewBox="0 0 1200 36" preserveAspectRatio="none" fill="none">
      <path d={traces} stroke="currentColor" strokeOpacity=".44" />
      <path d={traces} stroke="currentColor" strokeWidth="2" pathLength="100" />
    </svg>
  );
}

export function Transfer() {
  return (
    <div className="brand-connection" aria-hidden="true">
      <svg viewBox="0 0 1200 52" preserveAspectRatio="none" fill="none" focusable="false">
        <defs>
          <linearGradient id="fiber">
            <stop stopColor="#20e3fe" /><stop offset=".5" stopColor="#edfffa" /><stop offset="1" stopColor="#ffad3b" />
          </linearGradient>
        </defs>
        <path className="link-path" d="M0 26H526l8-6h23l9 6h12l6-8 9 23 10-36 9 28 7-7h17l8-6h22l8 6h526" stroke="url(#fiber)" />
        <path className="link-flash" d="M1200 26H674l-8-6h-22l-8 6h-17l-7 7-9-28-10 36-9-23-6 8h-12l-9-6h-23l-8 6H0" pathLength="100" stroke="white" />
        <path className="link-secondary" stroke="url(#fiber)" d="M110 33h169l6 6h184m262 0h184l6-6h169" />
      </svg>
    </div>
  );
}
