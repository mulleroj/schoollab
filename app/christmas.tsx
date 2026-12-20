export function isChristmasSeason(date: Date) {
  const local = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Prague", day: "numeric", month: "numeric",
  });
  const [day, month] = local.format(date).split("/").map(Number);
  return month === 12 || (month === 1 && day <= 6);
}

function Snowflake() {
  return (
    <svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" aria-hidden="true">
      {[0, 60, 120].map(a => (
        <path key={a} transform={`rotate(${a})`} d="M0-11V11M-3-9L0-6L3-9M-3 9L0 6L3 9" />
      ))}
    </svg>
  );
}

export function ChristmasSwitch({ active, toggle }: { active: boolean; toggle: () => void }) {
  return (
    <button className="christmas-switch" type="button" aria-label="Vánoční režim"
      title={active ? "Vypnout vánoční režim" : "Zapnout vánoční režim"}
      aria-pressed={active} onClick={toggle}>
      <Snowflake /><span>Vánoce</span>
    </button>
  );
}

const bulbs = ["#ffcf63", "#ff655a", "#78e8e2", "#ffe4a0"];

export function WinterSky() {
  return (
    <div className="winter-sky" aria-hidden="true">
      {["west", "east"].map(side => (
        <svg key={side} viewBox="0 0 400 88" className={`garland ${side}`} fill="none">
          <path d="M0 0Q180 80 400 0" stroke="#719599" strokeWidth="1.6" />
          {Array.from({ length: 12 }, (_, i) => {
            const t = (i + .5) / 12;
            const color = bulbs[i % bulbs.length];
            return (
              <g key={i} transform={`translate(${360*t + 40*t*t} ${160*t*(1-t)}) rotate(${20-40*t})`}>
                <path d="M0 0V7" stroke="#af9768" strokeWidth="3" />
                <g className="bulb-light">
                  <circle cy="11" r="13" fill={color} opacity=".08" />
                  <ellipse cy="11" rx="4" ry="6" fill={color} />
                  <ellipse cy="12" rx="1.6" ry="3" fill="#fffbe0" />
                </g>
              </g>
            );
          })}
        </svg>
      ))}
      <div className="winter-drift" />
      <div className="winter-drift near" />
      <div className="crystals"><Snowflake /><Snowflake /><Snowflake /><Snowflake /></div>
    </div>
  );
}
