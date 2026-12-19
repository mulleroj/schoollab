import type { ReactNode } from "react";

// Each layer shares the same viewport. Moving a complete layer lets the
// browser reuse the drawing instead of laying out its SVG tree every frame.
function Layer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 260 260" fill="none" focusable="false">
      {children}
    </svg>
  );
}

function Workshop() {
  return <>
    <Layer>
      <defs>
        <linearGradient id="cover-teal" x2=".8" y2="1">
          <stop stopColor="#52bbc1" /><stop offset=".55" stopColor="#177487" /><stop offset="1" stopColor="#0d3d50" />
        </linearGradient>
        <linearGradient id="letter" x2=".68" y2="1">
          <stop stopColor="#fffbee" /><stop offset=".74" stopColor="#f8ebca" /><stop offset="1" stopColor="#cda674" />
        </linearGradient>
        <linearGradient id="pen">
          <stop stopColor="#6b3a19" /><stop offset=".27" stopColor="#ffde8a" /><stop offset="1" stopColor="#9b5521" />
        </linearGradient>
      </defs>
      <g transform="translate(48 37) rotate(12 84 108)" className="cast">
        <rect width="168" height="216" rx="8" fill="#051d2e" />
        <rect width="168" y="-6" height="214" rx="8" fill="url(#cover-teal)" stroke="#77c8cb" />
        <rect x="14" y="6" width="144" height="190" rx="3" stroke="#f4dc9e" />
        <path d="M10-2v205" stroke="#0b5767" strokeWidth="5" />
        <path d="M37 18h90M37 24h68" stroke="#cfddba" />
      </g>
      <g className="postcard">
        <g transform="rotate(-12 135 145)" className="cast">
          <rect x="23" y="75" width="208" height="140" rx="5" fill="#92683c" />
          <rect x="23" y="72" width="208" height="140" rx="5" fill="url(#letter)" />
          <path d="M31 80h192v123H31Z" stroke="#b48164" strokeDasharray="3 4" />
          <g transform="translate(176 87)">
            <path d="M0 0h39v29H0Z" fill="#274265" stroke="white" strokeWidth="4" strokeDasharray="3 2" />
            <path d="M0 0l39 29M0 29 39 0" stroke="#fff1d2" strokeWidth="6" />
            <path d="M0 0l39 29M0 29 39 0" stroke="#b64235" strokeWidth="2" />
            <path d="M19.5 0v29M0 14.5h39" stroke="#fff1d2" strokeWidth="10" />
            <path d="M19.5 0v29M0 14.5h39" stroke="#bb4338" strokeWidth="6" />
          </g>
          <g stroke="#534848" opacity=".8">
            <circle cx="158" cy="106" r="18" /><circle cx="158" cy="106" r="14" />
            {[102,106,110].map(y=><path key={y} d={`M93 ${y}q9-4 18 0t18 0t18 0`} />)}
          </g>
          <text x="127" y="169" fill="#10495a" fontFamily="Georgia, serif" fontSize="57" fontStyle="italic" textAnchor="middle">Hello!</text>
          <path d="M69 181Q123 174 180 184Q111 179 82 187" stroke="#338396" strokeWidth="2" />
          <path className="fresh-ink" pathLength="100" d="M69 181Q123 174 180 184" stroke="#006a94" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
    </Layer>
    <Layer className="workshop-pen">
      <g transform="rotate(32 193 197)" className="cast">
        <g className="nib">
          <rect x="188" y="85" width="16" height="136" rx="8" fill="#061827" stroke="#6b9299" />
          <path d="M188 110h16m-16 5h16m-16 92h16" stroke="#ebbc78" strokeWidth="4" />
          <path d="M193 91v14m0 14v73" stroke="#a9d8db" />
          <path d="M189 215h14l2 15-9 20-9-20Z" fill="url(#pen)" />
          <path d="M196 228v21" stroke="#503419" /><circle cx="196" cy="228" r="2" fill="#503419" />
        </g>
      </g>
    </Layer>
  </>;
}

function Playground() {
  return <>
    <Layer>
      <path d="M-25 210Q53 160 123 161T277 65M-21 234Q36 183 123 177T280 99" stroke="#746fe4" opacity=".65" />
      <ellipse cx="130" cy="150" rx="96" ry="97" stroke="#7eaafa" strokeDasharray="3 8" />
    </Layer>
    {["A","B","C"].map((letter,i) =>
      <Layer key={letter} className={`play-letter letter-${i}`}>
        <g transform={`translate(${[51, 135, 57][i]} ${[39, 93, 158][i]}) rotate(${[-16, 16, -6][i]} 44 44)`}>
          <g className={`key key-${i}`}>
            <rect x="0" y="12" width="86" height="86" rx="19" fill={["#126c8c","#5744a1","#b04549"][i]} />
            <rect width="86" height="86" rx="19" fill={["#8ef1ed","#bcabff","#ffa68d"][i]} stroke="#ffffff9c" strokeWidth="2" />
            <rect x="7" y="6" width="72" height="70" rx="16" fill="white" fillOpacity=".24" stroke="white" strokeOpacity=".6" />
            <text x="43" y="61" fill="#1d2645" fontSize="53" fontWeight="800" textAnchor="middle">{letter}</text>
          </g>
        </g>
      </Layer>
    )}
    <Layer>
      <g fill="#ffdf95">
        <path d="m180 35 5 15 15 5-15 5-5 15-5-15-15-5 15-5ZM26 138l4 9 10 5-10 3-4 11-4-11-11-3 11-5Z" />
        <circle cx="210" cy="227" r="4" />
      </g>
      <path d="m159 206 15 6-14 12Z" stroke="#67fff2" strokeWidth="4" />
      <circle cx="45" cy="48" r="7" stroke="#f08ed5" strokeWidth="4" />
    </Layer>
  </>;
}

function Kingdom() {
  return <>
    <Layer>
      <defs>
        <linearGradient id="dusk" x2="0" y2="1">
          <stop stopColor="#342042" /><stop offset=".48" stopColor="#d55c36" />
          <stop offset=".65" stopColor="#f8bb59" /><stop offset="1" stopColor="#35213d" />
        </linearGradient>
        <linearGradient id="wall">
          <stop stopColor="#371d2a" /><stop offset=".6" stopColor="#83402e" /><stop offset="1" stopColor="#da863b" />
        </linearGradient>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#fff8b6" /><stop offset="1" stopColor="#ff9e38" />
        </linearGradient>
        <pattern id="windows" width="11" height="18" patternUnits="userSpaceOnUse">
          <rect x="4" y="4" width="4" height="9" rx="2" fill="white" />
        </pattern>
        {/* Keep the pattern static while its six window fills change colour. */}
        <mask id="lit-window" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
          <rect width="200" height="200" fill="url(#windows)" />
        </mask>
      </defs>
      <path d="M-100-100h460v500H-100z" fill="url(#dusk)" />
      <g className="sunrise">
        <circle cx="130" cy="132" r="88" fill="url(#sun)" />
        <circle cx="130" cy="132" r="97" stroke="#ffed97" strokeOpacity=".55" />
      </g>
      <path d="M-60 168l90-48 21 21 24-11 60 41 92-58 37 25 94-30v175H-60Z" fill="#a24b39" />
      <path d="M-60 116l90 51 24-8 71 38 122-61 47 15 49-9v154H-60Z" fill="#643046" />
    </Layer>
    <Layer className="castle-light">
      <g className="fortress" strokeLinejoin="round">
        {[[60,125,.65],[182,110,.75],[95,88,.78],[151,78,.95],[118,48,1.18]].map(([x,y,k])=>
          <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
            <path d="M11 5v-21q10-6 28 0L17-9h-6" fill="#cf3e20" stroke="#632c27" />
            <path d="M0 149V40l-5-6h32l-5 6v109" fill="url(#wall)" stroke="#492124"/>
            <path d="M-6 34L11 0l17 34Z" fill="#292034" />
            <path d="M11 0l17 34h-6Z" fill="#bb5e2a" />
            <path d="M-5 35h32" stroke="#fbaa43" strokeWidth="3" />
            <path d="M4 44h14v45H4z" className="window-light" fill="#ffda71" mask="url(#lit-window)" />
          </g>
        )}
        <path d="M68 212v-64h9v10h13v-10h9v10h13v-10h9v10h13v-10h9v10h13v-10h9v10h13v-10h9v64Z" fill="#422033" stroke="#ffa548" />
        <path d="M68 167h119v28H68z" className="window-light" fill="#ffda71" mask="url(#lit-window)" />
        <path d="M111 204v-46l19-16 19 16v46" fill="#3b2030" stroke="#ffc35b" strokeWidth="2" />
        <path className="bolt" d="M136 151l-18 25h11l-5 19 19-28h-11Z" fill="#fff999" />
      </g>
    </Layer>
    <Layer>
      <path d="M-70 219 9 205l29 18 44-27 46 7 54-11 32 19 57-28 92 43v180H-70Z" fill="#241933" />
      <path d="M-30 257 48 237l32 11 68-23 27 9 36-12 98-18v167H-30" fill="#101426" />
      <path d="M130 198q40 14-9 24t1 18 16 28" stroke="#ffbf5d" strokeWidth="4" opacity=".8" />
      <path d="M87 220H54l-14 14H-9m152 6h54l19-19h63" stroke="#e37e36" />
      <g className="kingdom-current" stroke="#fff4ae" strokeWidth="3" strokeLinecap="round">
        <path pathLength="100" d="M-9 234H40l14-14h33" />
        <path pathLength="100" d="M130 198q40 14-9 24t1 18 16 28" />
        <path pathLength="100" d="M143 240h54l19-19h63" />
      </g>
      <circle cx="87" cy="220" r="3" fill="#ffc149" /><circle cx="143" cy="240" r="3" fill="#ffc149" />
      <path d="M50 68l6 10 8-5m130 4 5 7 11-3m-7 11 6 6 9-5" fill="none" stroke="#432036" strokeWidth="2"/>
    </Layer>
  </>;
}

function Bulb() {
  return <>
    <Layer>
      <defs>
        <linearGradient id="glass-bulb" x2=".95" y2=".43">
          <stop stopColor="#e9faff" stopOpacity=".4"/><stop offset=".18" stopColor="#b6def9" stopOpacity=".12"/>
          <stop offset=".45" stopColor="#feca59" stopOpacity=".09"/><stop offset=".9" stopColor="#ffde99" stopOpacity=".24"/>
          <stop offset="1" stopColor="#faeac6" stopOpacity=".74"/>
        </linearGradient>
        <linearGradient id="cap">
          <stop stopColor="#222026" /><stop offset=".22" stopColor="#9b6036" /><stop offset=".43" stopColor="#fff3cd"/>
          <stop offset=".78" stopColor="#8c6138" /><stop offset="1" stopColor="#251e22"/>
        </linearGradient>
        <radialGradient id="tungsten">
          <stop stopColor="#fff2a7" /><stop offset=".28" stopColor="#ffa02a" stopOpacity=".8" />
          <stop offset="1" stopColor="#ff7429" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="#c28c54" opacity=".8" fill="none">
        <circle cx="130" cy="112" r="95" strokeDasharray="2 7" />
        <path d="M37 78v-32h33M178 37h43v42M32 135v76h42m109 0h44v-82" />
        <path d="M40 118H5m7-5-7 5 7 5M220 118h36m-8-5 8 5-8 5M50 241h160" />
      </g>
    </Layer>
    <span className="lamp">
      <Layer>
        <path d="M101 192c0-35-42-43-42-98a71 71 0 0 1 142 0c0 52-42 64-42 98Z" fill="url(#glass-bulb)" stroke="#faeaca" strokeWidth="2" />
        <path d="M72 91q1-38 39-52" stroke="white" opacity=".72" strokeLinecap="round" strokeWidth="7" />
        <path d="M188 72q17 43-20 78M74 106q1 10 5 14" stroke="white" strokeLinecap="round" strokeWidth="3" />
        <path d="M120 189l-20-94m40 94 18-94m-44 97 6-40h20l5 40" stroke="#cfac76" strokeWidth="2" />
      </Layer>
      <Layer className="incandescence">
        <circle cx="130" cy="104" r="108" fill="url(#tungsten)" />
      </Layer>
      <Layer>
        <defs>
          <path id="filament" d="M100 95l9 23 10-23 11 23 11-23 9 23 8-23" strokeLinecap="round" />
        </defs>
        <use href="#filament" className="filament" stroke="#fff9cc" strokeWidth="4" />
        <path d="M113 220q18 33 34 0Z" fill="#141621" />
        <rect x="101" y="185" width="58" height="38" rx="8" fill="url(#cap)" stroke="#8e683e" />
        {[188,197,206,215].map(y=><path key={y} d={`M103 ${y}l54-5`} stroke="url(#cap)" strokeWidth="7" strokeLinecap="round" />)}
      </Layer>
      <Layer className="hot-filament">
        <use href="#filament" stroke="white" strokeWidth="6" />
      </Layer>
    </span>
  </>;
}

const artwork = { dialogue: Workshop, language: Playground, voltage: Kingdom, circuit: Bulb };

export function ProjectArt({ visual, label }: { visual: string; label: string }) {
  const Drawing = Object.hasOwn(artwork, visual) ? artwork[visual as keyof typeof artwork] : null;
  return (
    <span className={`portal-visual visual-${visual}`} aria-hidden="true">
      {Drawing ? <Drawing /> : label}
    </span>
  );
}
