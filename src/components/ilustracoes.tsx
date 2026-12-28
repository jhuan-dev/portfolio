/* Ilustrações decorativas dos projetos: não representam dados reais. */

const base = {
  "aria-hidden": true,
  viewBox: "0 0 480 260",
  preserveAspectRatio: "xMidYMid slice",
  className: "h-full w-full",
  fill: "none",
} as const;

export function Rotas() {
  const rota = "M92 200 C140 200 134 136 184 136 S250 68 304 78 S350 142 392 116";
  return (
    <svg {...base}>
      <g stroke="var(--color-linha)">
        <path d="M-10 168 C90 150 130 220 230 196 S400 210 500 180" />
        <path d="M96 -10 C110 70 60 130 92 270" />
        <path d="M250 -10 C230 80 290 150 262 270" />
        <path d="M-10 62 C110 90 190 20 300 32 S420 60 500 30" />
        <path d="M384 -10 C360 90 420 170 392 270" />
      </g>
      <path d={rota} stroke="var(--color-verde)" strokeOpacity=".28" strokeWidth="2" />
      <path
        d={rota}
        pathLength={100}
        className="rota"
        stroke="var(--color-verde)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {[
        [92, 200],
        [184, 136],
        [304, 78],
        [392, 116],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="11" fill="var(--color-verde)" fillOpacity=".14" />
          <circle cx={x} cy={y} r="4" fill="var(--color-verde)" />
        </g>
      ))}
    </svg>
  );
}

export function Barbearia() {
  return (
    <svg {...base}>
      <defs>
        <clipPath id="poste">
          <rect x="204" y="44" width="72" height="172" rx="6" />
        </clipPath>
      </defs>
      <g transform="translate(48 30) scale(.8)">
      <g clipPath="url(#poste)">
        <rect x="204" y="44" width="72" height="172" fill="var(--color-superficie)" />
        <g className="poste" strokeWidth="13">
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M190 ${20 + i * 36} L290 ${-30 + i * 36}`}
              stroke={i % 2 ? "var(--color-texto)" : "var(--color-verde)"}
              strokeOpacity={i % 2 ? 0.5 : 0.9}
            />
          ))}
        </g>
      </g>
      <rect x="204" y="44" width="72" height="172" rx="6" stroke="var(--color-linha-forte)" />
      <path
        d="M194 38 H286 M194 222 H286"
        stroke="var(--color-texto)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      </g>
    </svg>
  );
}

export function Financas() {
  const curva = "M0 196 C50 186 70 150 120 160 S190 182 236 128 S320 122 356 84 S440 92 480 74";
  return (
    <svg {...base}>
      <defs>
        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="var(--color-verde)" stopOpacity=".3" />
          <stop offset="1" stopColor="var(--color-verde)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[60, 110, 160, 210].map((y) => (
        <path key={y} d={`M0 ${y} H480`} stroke="var(--color-linha)" />
      ))}
      <path d={`${curva} V260 H0 Z`} fill="url(#area)" />
      <path d={curva} stroke="var(--color-verde)" strokeWidth="2.5" />
      <circle cx="356" cy="84" r="12" fill="var(--color-verde)" fillOpacity=".16" />
      <circle cx="356" cy="84" r="4.5" fill="var(--color-verde)" />
    </svg>
  );
}
