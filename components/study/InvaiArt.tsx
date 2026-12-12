/**
 * Hand-drawn paper-craft art for the InvAI case study. All shapes are ours.
 * Colours come from the page's --a-* variables, so one drawing serves day and night.
 */

const C = {
  wall: "var(--a-wall)",
  shelf: "var(--a-kraft)",
  shelfD: "var(--a-kraft-d)",
  box: "var(--a-box)",
  boxD: "var(--a-box-d)",
  boxL: "var(--a-box-l)",
  teal: "var(--a-teal)",
  tealL: "var(--a-teal-l)",
  tealD: "var(--a-teal-d)",
  rust: "var(--a-rust)",
  rustL: "var(--a-rust-l)",
  ink: "var(--a-ink)",
  inkSoft: "var(--a-ink-soft)",
  card: "var(--a-card)",
  cream: "var(--a-cream)",
  line: "var(--a-line)",
  shadow: "var(--a-shadow)",
} as const;

/* ---------------------------------------------------------------- logo */

/** InvAI mark: a folded carton with a spark on its lid, then the wordmark ("Inv" teal, "AI" rust). */
export function InvaiLogo({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 286 80" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {/* carton */}
      <polygon points="8,26 38,12 68,26 38,40" fill="var(--logo-top)" />
      <polygon points="8,26 38,40 38,74 8,60" fill="var(--logo-front)" />
      <polygon points="38,40 68,26 68,60 38,74" fill="var(--logo-side)" />
      <polygon points="23,19 53,33 53,41 23,27" fill="var(--logo-tape)" opacity=".9" />
      <path d="M14 46 L30 53.5 M14 52 L26 57.6" stroke="var(--logo-lines)" strokeWidth="2.2" strokeLinecap="round" />
      {/* spark */}
      <path d="M62 2 L64.6 9.4 L72 12 L64.6 14.6 L62 22 L59.4 14.6 L52 12 L59.4 9.4 Z" fill="var(--logo-ai)" />
      <text x="84" y="61" textLength="196" lengthAdjust="spacingAndGlyphs" style={{ font: "500 58px/1 var(--f-display)", letterSpacing: "-0.02em" }}>
        <tspan fill="var(--logo-inv)">Inv</tspan>
        <tspan fill="var(--logo-ai)">AI</tspan>
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- hero */

function Carton({ x, y, w, h, d = 22, label }: { x: number; y: number; w: number; h: number; d?: number; label?: boolean }) {
  return (
    <g>
      <polygon points={`${x},${y} ${x + d},${y - d * 0.6} ${x + w + d},${y - d * 0.6} ${x + w},${y}`} fill={C.boxL} />
      <rect x={x} y={y} width={w} height={h} fill={C.box} />
      <polygon points={`${x + w},${y} ${x + w + d},${y - d * 0.6} ${x + w + d},${y + h - d * 0.6} ${x + w},${y + h}`} fill={C.boxD} />
      <rect x={x + w * 0.42} y={y} width={w * 0.16} height={h * 0.34} fill={C.shelfD} opacity=".55" />
      {label && (
        <g>
          <rect x={x + 12} y={y + h - 44} width={w * 0.42} height={30} rx="3" fill={C.cream} />
          <rect x={x + 18} y={y + h - 36} width={w * 0.26} height={4} rx="2" fill={C.inkSoft} />
          <rect x={x + 18} y={y + h - 27} width={w * 0.18} height={4} rx="2" fill={C.rust} />
        </g>
      )}
      <path d={`M${x + w - 30} ${y + 16} l6 -8 l6 8 M${x + w - 18} ${y + 16} l6 -8 l6 8`} stroke={C.shelfD} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Jar({ x, y, lid }: { x: number; y: number; lid: string }) {
  return (
    <g>
      <rect x={x} y={y + 10} width="40" height="52" rx="10" fill={C.cream} opacity=".9" />
      <rect x={x + 4} y={y + 30} width="32" height="30" rx="8" fill={C.shelf} />
      <rect x={x + 2} y={y} width="36" height="13" rx="3" fill={lid} />
      <rect x={x + 9} y={y + 38} width="22" height="12" rx="2" fill={C.cream} />
    </g>
  );
}

/** Kirana stockroom still life with the InvAI screen standing among the stock. Text lives in HTML on top. */
export function HeroScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 620" aria-hidden="true" focusable="false">
      {/* back wall */}
      <path d="M30 70 Q30 40 60 40 H540 Q570 40 570 70 V620 H30 Z" fill={C.wall} />
      {/* shelf with jars and small cartons */}
      <rect x="44" y="188" width="512" height="14" rx="3" fill={C.shelf} />
      <rect x="44" y="202" width="512" height="8" fill={C.shelfD} opacity=".7" />
      <Jar x={70} y={126} lid={C.teal} />
      <Jar x={120} y={126} lid={C.rust} />
      <Jar x={170} y={126} lid={C.teal} />
      <rect x="402" y="120" width="56" height="68" fill={C.box} />
      <rect x="402" y="120" width="56" height="10" fill={C.boxL} />
      <rect x="464" y="140" width="70" height="48" fill={C.boxD} />
      <rect x="464" y="140" width="70" height="9" fill={C.box} />
      <rect x="474" y="158" width="30" height="16" rx="2" fill={C.cream} />
      {/* expiry tag on the shelf */}
      <path d="M232 202 L232 236" stroke={C.inkSoft} strokeWidth="1.5" />
      <g transform="rotate(-8 232 252)">
        <path d="M214 238 H250 L258 252 L250 266 H214 Z" fill={C.rust} />
        <circle cx="248" cy="252" r="3" fill={C.wall} />
        <rect x="220" y="246" width="20" height="3.5" rx="1.7" fill={C.cream} />
        <rect x="220" y="254" width="14" height="3.5" rx="1.7" fill={C.cream} />
      </g>

      {/* floor shadow */}
      <ellipse cx="300" cy="590" rx="270" ry="18" fill={C.shadow} />

      {/* carton stack, left */}
      <Carton x={46} y={430} w={150} h={140} label />
      <Carton x={64} y={330} w={118} h={100} d={18} />

      {/* sugar sack with scoop, right */}
      <path d="M432 404 Q428 380 452 376 H532 Q556 380 552 404 L566 560 Q568 578 548 580 H432 Q412 578 414 560 Z" fill={C.cream} />
      <path d="M440 404 Q492 420 544 404" stroke={C.shelfD} strokeWidth="3" fill="none" />
      <path d="M452 376 Q492 396 532 376 L528 362 Q492 378 456 362 Z" fill={C.shelf} />
      <ellipse cx="492" cy="412" rx="40" ry="10" fill={C.wall} opacity=".9" />
      <rect x="452" y="470" width="80" height="46" rx="4" fill={C.teal} />
      <rect x="462" y="482" width="44" height="5" rx="2.5" fill={C.cream} />
      <rect x="462" y="494" width="30" height="5" rx="2.5" fill={C.tealL} />
      <path d="M498 410 L540 330" stroke={C.inkSoft} strokeWidth="6" strokeLinecap="round" />
      <path d="M476 402 Q492 384 516 398 L508 418 Q488 424 476 414 Z" fill={C.tealD} />

      {/* the InvAI screen, standing upright */}
      <rect x="250" y="566" width="100" height="12" rx="4" fill={C.ink} opacity=".85" />
      <rect x="290" y="536" width="20" height="32" fill={C.ink} opacity=".75" />
      <rect x="206" y="256" width="188" height="290" rx="18" fill={C.ink} />
      <rect x="214" y="264" width="172" height="274" rx="12" fill={C.card} />
      <rect x="214" y="264" width="172" height="44" rx="12" fill={C.teal} />
      <rect x="214" y="290" width="172" height="18" fill={C.teal} />
      <rect x="226" y="276" width="34" height="18" rx="5" fill={C.cream} />
      <text x="243" y="289" textAnchor="middle" style={{ font: "700 10.5px/1 var(--f-body)" }} fill={C.tealD}>GET</text>
      <text x="268" y="289" style={{ font: "600 10.5px/1 var(--f-body)" }} fill={C.cream}>/alerts/expiring-soon</text>
      {[
        ["Milk 1 L", "1 day"],
        ["Paneer 200 g", "2 days"],
        ["Bread", "2 days"],
        ["Curd 400 g", "4 days"],
        ["Butter 100 g", "6 days"],
      ].map(([name, days]: string[], i: number) => (
        <g key={name}>
          <rect x="224" y={320 + i * 40} width="152" height="32" rx="7" fill={i === 0 ? C.rustL : "var(--a-row)"} opacity={i === 0 ? 0.35 : 1} />
          <text x="234" y={341 + i * 40} style={{ font: "600 11.5px/1 var(--f-body)" }} fill={C.ink}>{name}</text>
          <rect x="318" y={326 + i * 40} width="50" height="20" rx="10" fill={i === 0 ? C.rust : C.cream} />
          <text x="343" y={340 + i * 40} textAnchor="middle" style={{ font: "700 10px/1 var(--f-body)" }} fill={i === 0 ? C.cream : C.inkSoft}>{days}</text>
        </g>
      ))}
      <rect x="224" y="522" width="152" height="6" rx="3" fill={C.line} />

      {/* ledger book, front */}
      <g transform="rotate(-4 330 580)">
        <path d="M216 566 L318 556 L320 600 L218 610 Z" fill={C.cream} />
        <path d="M318 556 L420 566 L418 610 L320 600 Z" fill={C.cream} />
        <path d="M318 556 L320 600" stroke={C.shelfD} strokeWidth="2" />
        <path d="M232 574 L302 568 M232 584 L296 579 M232 594 L304 588 M336 568 L404 574 M336 578 L398 584 M336 588 L406 594" stroke={C.line} strokeWidth="2" strokeLinecap="round" />
        <rect x="364" y="550" width="10" height="24" fill={C.rust} />
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- flow strip */

/** Truck and scorecard → shelf of batches, soonest expiry first → calendar with an alert. 1100×363. */
export function FlowStrip({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1100 363" aria-hidden="true" focusable="false">
      {/* ground belt */}
      <rect x="40" y="300" width="1020" height="12" rx="6" fill={C.shelf} />
      {Array.from({ length: 26 }, (_, i: number) => (
        <circle key={i} cx={58 + i * 39.6} cy="306" r="3" fill={C.shelfD} />
      ))}
      <path d="M346 250 h60 m-14 -10 l14 10 l-14 10 M706 250 h60 m-14 -10 l14 10 l-14 10" stroke={C.rust} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* 1: truck + scorecard */}
      <g>
        <rect x="64" y="166" width="168" height="110" rx="10" fill={C.teal} />
        <rect x="76" y="178" width="144" height="50" rx="6" fill={C.tealL} opacity=".6" />
        <path d="M232 196 H276 Q288 196 294 208 L312 240 V276 H232 Z" fill={C.tealD} />
        <path d="M244 206 H274 L290 234 H244 Z" fill={C.card} opacity=".85" />
        <circle cx="112" cy="280" r="20" fill={C.ink} />
        <circle cx="112" cy="280" r="8" fill={C.cream} />
        <circle cx="270" cy="280" r="20" fill={C.ink} />
        <circle cx="270" cy="280" r="8" fill={C.cream} />
        <rect x="88" y="186" width="56" height="34" fill={C.box} />
        <rect x="150" y="194" width="50" height="26" fill={C.boxD} />
        {/* scorecard clipboard */}
        <g transform="rotate(6 250 110)">
          <rect x="196" y="40" width="112" height="140" rx="8" fill={C.card} />
          <rect x="228" y="32" width="48" height="16" rx="4" fill={C.inkSoft} />
          {[0, 1, 2].map((r: number) => (
            <g key={r}>
              <path d={`M212 ${78 + r * 32} l7 7 l12 -14`} stroke={C.teal} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="240" y={74 + r * 32} width={r === 1 ? 40 : 52} height="6" rx="3" fill={C.line} />
            </g>
          ))}
        </g>
      </g>

      {/* 2: shelf, batches in expiry order, the first one is lifted */}
      <g>
        <rect x="430" y="110" width="240" height="12" rx="3" fill={C.shelf} />
        <rect x="430" y="210" width="240" height="12" rx="3" fill={C.shelf} />
        <rect x="438" y="122" width="8" height="178" fill={C.shelfD} />
        <rect x="654" y="122" width="8" height="178" fill={C.shelfD} />
        {[0, 1, 2].map((i: number) => (
          <g key={i}>
            <rect x={470 + i * 62} y={i === 0 ? 132 : 150} width="50" height="58" fill={i === 0 ? C.box : C.boxD} />
            <rect x={470 + i * 62} y={i === 0 ? 132 : 150} width="50" height="10" fill={C.boxL} />
            <rect x={478 + i * 62} y={i === 0 ? 162 : 180} width="34" height="18" rx="3" fill={i === 0 ? C.rust : C.cream} />
            <text x={495 + i * 62} y={i === 0 ? 175.5 : 193.5} textAnchor="middle" style={{ font: "700 13px/1 var(--f-body)" }} fill={i === 0 ? C.cream : C.inkSoft}>
              {i + 1}
            </text>
          </g>
        ))}
        <path d="M495 128 V98 m-10 10 l10 -10 l10 10" stroke={C.rust} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {[0, 1, 2, 3].map((i: number) => (
          <rect key={i} x={462 + i * 48} y="238" width="40" height="62" rx="8" fill={i % 2 ? C.tealL : C.cream} />
        ))}
      </g>

      {/* 3: calendar with alert */}
      <g>
        <rect x="830" y="92" width="190" height="196" rx="12" fill={C.card} />
        <rect x="830" y="92" width="190" height="46" rx="12" fill={C.teal} />
        <rect x="830" y="120" width="190" height="18" fill={C.teal} />
        <rect x="862" y="78" width="10" height="30" rx="5" fill={C.inkSoft} />
        <rect x="978" y="78" width="10" height="30" rx="5" fill={C.inkSoft} />
        {Array.from({ length: 12 }, (_, i: number) => (
          <rect key={i} x={848 + (i % 4) * 42} y={152 + Math.floor(i / 4) * 40} width="30" height="28" rx="4" fill={i === 6 ? C.rust : C.line} opacity={i === 6 ? 1 : 0.7} />
        ))}
        <circle cx="1018" cy="96" r="28" fill={C.rust} />
        <path d="M1018 82 V100" stroke={C.cream} strokeWidth="5" strokeLinecap="round" />
        <circle cx="1018" cy="110" r="3.5" fill={C.cream} />
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- architecture strip */

/** A roller conveyor carrying five stations: clients, API, services, database, AI (dashed, planned). 1100×198. */
export function ArchStrip({ className }: { className?: string }) {
  const xs: number[] = [110, 330, 550, 770, 990];
  return (
    <svg className={className} viewBox="0 0 1100 198" aria-hidden="true" focusable="false">
      <rect x="30" y="150" width="1040" height="10" rx="5" fill={C.shelf} />
      <rect x="30" y="172" width="1040" height="6" rx="3" fill={C.shelfD} />
      {Array.from({ length: 33 }, (_, i: number) => (
        <circle key={i} cx={46 + i * 32} cy="155" r="4" fill={C.shelfD} />
      ))}
      {xs.slice(0, 4).map((x: number, i: number) => (
        <path key={i} d={`M${x + 78} 104 h48 m-12 -9 l12 9 l-12 9`} stroke={i === 3 ? C.inkSoft : C.rust} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={i === 3 ? "6 7" : undefined} />
      ))}
      {/* 1 clients: a screen */}
      <g>
        <rect x={xs[0] - 62} y="44" width="124" height="96" rx="10" fill={C.card} />
        <rect x={xs[0] - 52} y="54" width="104" height="62" rx="5" fill={C.tealL} opacity=".55" />
        <rect x={xs[0] - 42} y="64" width="56" height="7" rx="3.5" fill={C.teal} />
        <rect x={xs[0] - 42} y="78" width="80" height="6" rx="3" fill={C.cream} />
        <rect x={xs[0] - 42} y="90" width="64" height="6" rx="3" fill={C.cream} />
        <rect x={xs[0] - 16} y="122" width="32" height="8" rx="4" fill={C.inkSoft} />
      </g>
      {/* 2 API: a gate with a lock */}
      <g>
        <rect x={xs[1] - 58} y="50" width="116" height="90" rx="10" fill={C.teal} />
        <rect x={xs[1] - 42} y="66" width="84" height="74" rx="6" fill={C.tealD} />
        <rect x={xs[1] - 18} y="92" width="36" height="30" rx="6" fill={C.cream} />
        <path d={`M${xs[1] - 10} 92 v-8 a10 10 0 0 1 20 0 v8`} stroke={C.cream} strokeWidth="5" fill="none" />
        <circle cx={xs[1]} cy="106" r="4" fill={C.tealD} />
      </g>
      {/* 3 services: gears in a box */}
      <g>
        <rect x={xs[2] - 62} y="44" width="124" height="96" rx="10" fill={C.box} />
        <rect x={xs[2] - 62} y="44" width="124" height="16" rx="8" fill={C.boxL} />
        <circle cx={xs[2] - 18} cy="100" r="22" fill={C.rust} />
        <circle cx={xs[2] - 18} cy="100" r="8" fill={C.box} />
        <circle cx={xs[2] + 24} cy="88" r="15" fill={C.teal} />
        <circle cx={xs[2] + 24} cy="88" r="5" fill={C.box} />
        {[0, 60, 120, 180, 240, 300].map((a: number) => (
          <rect key={a} x={xs[2] - 22} y="72" width="8" height="10" rx="2" fill={C.rust} transform={`rotate(${a} ${xs[2] - 18} 100)`} />
        ))}
      </g>
      {/* 4 database: stacked cylinders with a lock band */}
      <g>
        {[0, 1, 2].map((r: number) => (
          <g key={r}>
            <rect x={xs[3] - 48} y={60 + r * 26} width="96" height="26" fill={r % 2 ? C.tealD : C.teal} />
            <ellipse cx={xs[3]} cy={60 + r * 26} rx="48" ry="12" fill={C.tealL} />
          </g>
        ))}
        <ellipse cx={xs[3]} cy="138" rx="48" ry="12" fill={C.tealD} />
        <rect x={xs[3] - 48} y="126" width="96" height="12" fill={C.tealD} />
        <rect x={xs[3] - 14} y="92" width="28" height="22" rx="4" fill={C.rust} />
      </g>
      {/* 5 AI layer: dashed outline, planned */}
      <g>
        <rect x={xs[4] - 60} y="46" width="120" height="94" rx="12" fill="none" stroke={C.inkSoft} strokeWidth="3" strokeDasharray="9 8" />
        <path d={`M${xs[4]} 66 L${xs[4] + 7} 86 L${xs[4] + 27} 93 L${xs[4] + 7} 100 L${xs[4]} 120 L${xs[4] - 7} 100 L${xs[4] - 27} 93 L${xs[4] - 7} 86 Z`} fill={C.rustL} opacity=".75" />
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- next band */

/** Paper hills, a road and an InvAI delivery van heading right toward the next project. 1344×262. */
export function NextBandArt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1344 262" preserveAspectRatio="xMinYMid slice" aria-hidden="true" focusable="false">
      <rect width="1344" height="262" fill="var(--a-band)" />
      <path d="M0 150 Q160 70 330 130 T700 120 T1060 110 T1344 120 V262 H0 Z" fill="var(--a-hill-1)" />
      <path d="M0 190 Q220 130 460 180 T900 170 T1344 176 V262 H0 Z" fill="var(--a-hill-2)" />
      {/* shop */}
      <g>
        <rect x="70" y="120" width="150" height="96" fill={C.card} />
        <path d="M60 120 L82 92 H208 L230 120 Z" fill={C.rust} />
        {Array.from({ length: 6 }, (_, i: number) => (
          <path key={i} d={`M${60 + i * 28.3} 120 q14 16 28.3 0`} fill={i % 2 ? C.cream : C.rust} />
        ))}
        <rect x="88" y="150" width="50" height="66" fill={C.teal} />
        <rect x="152" y="148" width="52" height="34" fill={C.tealL} opacity=".7" />
      </g>
      {/* trees */}
      {[300, 352, 930, 1010].map((x: number, i: number) => (
        <g key={x}>
          <rect x={x - 3} y="176" width="6" height="30" fill={C.shelfD} />
          <path d={`M${x} ${i % 2 ? 128 : 140} L${x + 24} 186 H${x - 24} Z`} fill={i % 2 ? C.tealD : C.teal} />
        </g>
      ))}
      {/* road */}
      <path d="M0 226 H1344 V262 H0 Z" fill="var(--a-road)" />
      <path d="M0 244 H1344" stroke={C.cream} strokeWidth="3" strokeDasharray="26 22" opacity=".7" />
      {/* van */}
      <g transform="translate(520 0)">
        <rect x="0" y="152" width="150" height="70" rx="10" fill={C.teal} />
        <path d="M150 168 H186 Q196 168 202 178 L216 202 V222 H150 Z" fill={C.tealD} />
        <path d="M160 176 H184 L196 198 H160 Z" fill={C.card} opacity=".85" />
        <rect x="16" y="168" width="92" height="26" rx="4" fill={C.cream} />
        <rect x="24" y="176" width="40" height="5" rx="2.5" fill={C.teal} />
        <rect x="24" y="185" width="26" height="4" rx="2" fill={C.rust} />
        <circle cx="40" cy="224" r="15" fill={C.ink} />
        <circle cx="40" cy="224" r="6" fill={C.cream} />
        <circle cx="176" cy="224" r="15" fill={C.ink} />
        <circle cx="176" cy="224" r="6" fill={C.cream} />
        <path d="M-40 188 h28 M-56 204 h36" stroke={C.inkSoft} strokeWidth="3" strokeLinecap="round" opacity=".6" />
      </g>
    </svg>
  );
}
