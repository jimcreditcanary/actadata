import type { DiagramName, GlyphName } from "@/lib/posts";

/**
 * The diagrams in the insight articles, hand-drawn in SVG (Dec 2026).
 *
 * Drawn portrait, on a 440-wide canvas, for the phone first: the figure bleeds
 * to the screen edge below sm, so the canvas renders at about 0.83 scale on a
 * 390px phone and the smallest text (13.5) lands at about 11px. On desktop the
 * figure is capped at 560px wide so the type does not balloon.
 *
 * Same palette as the how-it-works flow diagram: light-theme electric violet,
 * a deepened amber for "this is where it goes wrong", slate for annotation.
 * Literal colours because SVG needs concrete paint values. No figures and no
 * client facts in any of them - they illustrate arguments, not results.
 */
const INK = "#0B1026";
const MUTED = "#4B5468";
const LINE = "#C5CAD8";
const VIOLET = "#7C3AED";
const VIOLET_DEEP = "#6D28D9";
const VIOLET_SOFT = "#EFE9FE";
const AMBER = "#D97706";
const AMBER_TEXT = "#B45309";
const AMBER_SOFT = "#FFF4E5";
/** Four related hues for "four different things" - indigo to magenta. */
const SHADES = ["#4F46E5", "#7C3AED", "#A855F7", "#C026D3"];

const W = 440;
const S = 13.5; // smallest text
const M = 16; // label text

function Tag({ x, y, children, color = MUTED }: { x: number; y: number; children: string; color?: string }) {
  return (
    <text x={x} y={y} fontSize={12.5} fontWeight={600} letterSpacing={2} fill={color}>
      {children}
    </text>
  );
}

function Title({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} fontSize={M} fontWeight={650} fill={INK}>
      {children}
    </text>
  );
}

function Box({
  x, y, w, h, label, tone = "plain", size = 14,
}: {
  x: number; y: number; w: number; h: number; label: string;
  tone?: "plain" | "violet" | "amber"; size?: number;
}) {
  const fill = tone === "violet" ? VIOLET_SOFT : tone === "amber" ? AMBER_SOFT : "#fff";
  const stroke = tone === "violet" ? VIOLET : tone === "amber" ? AMBER : LINE;
  const color = tone === "violet" ? VIOLET_DEEP : tone === "amber" ? AMBER_TEXT : INK;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={9} fill={fill} stroke={stroke} strokeWidth={1.25} />
      <text x={x + w / 2} y={y + h / 2 + size * 0.36} fontSize={size} fontWeight={600} fill={color} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, color = VIOLET, dashed = false }: {
  x1: number; y1: number; x2: number; y2: number; color?: string; dashed?: boolean;
}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 7;
  const p1 = [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)];
  const p2 = [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)];
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.5} strokeDasharray={dashed ? "4 4" : undefined} />
      <path d={`M${p1[0].toFixed(1)},${p1[1].toFixed(1)} L${x2},${y2} L${p2[0].toFixed(1)},${p2[1].toFixed(1)}`} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/* ---------------------------------------------------------------------------
   1. The folder becomes one layer.
--------------------------------------------------------------------------- */
const FILES = [
  "Stock take FINAL v4",
  "Debtors (Dave's copy)",
  "Margin by branch",
  "Quotes outstanding",
  "Price list (new) (2)",
  "Van costs Sheet1",
  "Credit limits master",
  "Supplier rebates Q3",
];
/* A deterministic wobble, so the folder looks like a folder. */
const WOBBLE = [-1.4, 1, 1.2, -0.7, -1, 1.4, 0.6, -1.2];

function FolderToLayer() {
  const layerY = 300;
  return (
    <svg viewBox={`0 0 ${W} 452`}>
      <Tag x={20} y={24}>SHARED DRIVE › REPORTS</Tag>
      {FILES.map((f, i) => {
        const x = i % 2 === 0 ? 20 : 228;
        const y = 40 + Math.floor(i / 2) * 46;
        return (
          <g key={f} transform={`rotate(${WOBBLE[i]} ${x + 96} ${y + 18})`}>
            <rect x={x} y={y} width={192} height={36} rx={7} fill="#fff" stroke={LINE} strokeWidth={1.25} />
            <path d={`M${x + 11},${y + 9} h8 l4,4 v14 h-12 z`} fill="none" stroke={MUTED} strokeWidth={1.2} strokeLinejoin="round" />
            <text x={x + 31} y={y + 23} fontSize={S} fill={INK}>{f}</text>
          </g>
        );
      })}
      {/* Eight feeds converge on the layer. */}
      {FILES.map((f, i) => {
        const sx = 40 + i * (360 / 7);
        const ex = 120 + i * (200 / 7);
        return (
          <path
            key={`feed-${f}`}
            d={`M${sx.toFixed(1)},236 C${sx.toFixed(1)},268 ${ex.toFixed(1)},262 ${ex.toFixed(1)},${layerY}`}
            fill="none"
            stroke={VIOLET}
            strokeOpacity={0.55}
            strokeWidth={1.4}
          />
        );
      })}
      {FILES.map((f, i) => (
        <circle key={`dot-${f}`} cx={40 + i * (360 / 7)} cy={236} r={3.5} fill={VIOLET} />
      ))}
      <defs>
        <linearGradient id="pd-layer" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={VIOLET} />
          <stop offset="1" stopColor={VIOLET_DEEP} />
        </linearGradient>
      </defs>
      <rect x={20} y={layerY} width={400} height={66} rx={12} fill="url(#pd-layer)" />
      <text x={38} y={layerY + 29} fontSize={18} fontWeight={700} fill="#fff">One layer</text>
      <text x={38} y={layerY + 51} fontSize={S} fill="#fff" fillOpacity={0.92}>Every source, every event, defined once</text>
      {Array.from({ length: 18 }, (_, k) => (
        <rect key={k} x={352 + (k % 6) * 10} y={layerY + 16 + Math.floor(k / 6) * 12} width={6} height={6} rx={1} fill="#fff" fillOpacity={0.18 + ((k * 7) % 5) * 0.09} />
      ))}
      {["Queries", "Alerts", "Agents"].map((t, i) => {
        const x = 20 + i * 140;
        return (
          <g key={t}>
            <Arrow x1={x + 60} y1={layerY + 70} x2={x + 60} y2={layerY + 100} />
            <Box x={x} y={layerY + 104} w={120} h={38} label={t} tone="violet" size={14.5} />
          </g>
        );
      })}
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   2. Exports re-argue; events settle it.
--------------------------------------------------------------------------- */
const SOURCES = ["Orders", "CRM", "Payments"];
const COL_X = [20, 158, 296];

function ExportsVsEvents() {
  return (
    <svg viewBox={`0 0 ${W} 552`}>
      <Tag x={20} y={24} color={AMBER_TEXT}>BEFORE</Tag>
      <Title x={20} y={48}>Every report re-argues what happened</Title>
      {SOURCES.map((s, i) => (
        <g key={s}>
          <Box x={COL_X[i]} y={66} w={124} h={40} label={s} />
          <Arrow x1={COL_X[i] + 62} y1={110} x2={COL_X[i] + 62} y2={140} color={AMBER} dashed />
          <rect x={COL_X[i]} y={144} width={124} height={40} rx={9} fill={AMBER_SOFT} stroke={AMBER} strokeWidth={1.25} />
          {/* a tiny spreadsheet */}
          <g stroke={AMBER} strokeWidth={1} opacity={0.8}>
            <rect x={COL_X[i] + 12} y={156} width={18} height={16} fill="none" rx={1.5} />
            <line x1={COL_X[i] + 12} y1={161.5} x2={COL_X[i] + 30} y2={161.5} />
            <line x1={COL_X[i] + 12} y1={166.5} x2={COL_X[i] + 30} y2={166.5} />
            <line x1={COL_X[i] + 21} y1={156} x2={COL_X[i] + 21} y2={172} />
          </g>
          <text x={COL_X[i] + 38} y={169} fontSize={14} fontWeight={600} fill={AMBER_TEXT}>
            {`Version ${"ABC"[i]}`}
          </text>
        </g>
      ))}
      {[151, 289].map(x => (
        <text key={x} x={x} y={170} fontSize={18} fontWeight={700} fill={AMBER_TEXT} textAnchor="middle">≠</text>
      ))}
      <text x={20} y={214} fontSize={S} fill={AMBER_TEXT}>Three versions, and a meeting to pick one.</text>

      <line x1={20} y1={244} x2={420} y2={244} stroke={LINE} strokeDasharray="3 5" />

      <Tag x={20} y={278} color={VIOLET_DEEP}>AFTER</Tag>
      <Title x={20} y={302}>Settled once, read by everything</Title>
      {SOURCES.map((s, i) => (
        <g key={`a-${s}`}>
          <Box x={COL_X[i]} y={320} w={124} h={40} label={s} />
          <Arrow x1={COL_X[i] + 62} y1={364} x2={COL_X[i] + 62} y2={392} />
        </g>
      ))}
      <rect x={20} y={396} width={400} height={76} rx={12} fill={VIOLET_SOFT} stroke={VIOLET} strokeWidth={1.25} />
      <text x={36} y={418} fontSize={S} fontWeight={700} fill={VIOLET_DEEP}>Event log</text>
      <text x={404} y={418} fontSize={S} fill={MUTED} textAnchor="end">time →</text>
      <line x1={40} y1={436} x2={400} y2={436} stroke={VIOLET} strokeOpacity={0.5} strokeWidth={1.5} />
      {["created", "submitted", "paid", "answered"].map((e, i) => {
        const x = 72 + i * 98;
        return (
          <g key={e}>
            <circle cx={x} cy={436} r={5} fill={VIOLET} />
            <text x={x} y={460} fontSize={S} fill={INK} textAnchor="middle">{e}</text>
          </g>
        );
      })}
      {["Reports", "Dashboards", "Agents"].map((t, i) => (
        <g key={t}>
          <Arrow x1={COL_X[i] + 62} y1={476} x2={COL_X[i] + 62} y2={504} />
          <Box x={COL_X[i]} y={508} w={124} h={38} label={t} tone="violet" />
        </g>
      ))}
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   3. Data, then agents, then people - against agents first.
--------------------------------------------------------------------------- */
function DataAgentsPeople() {
  const ground = 360;
  return (
    <svg viewBox={`0 0 ${W} 404`}>
      <text x={115} y={26} fontSize={M} fontWeight={700} fill={VIOLET_DEEP} textAnchor="middle">In order</text>
      <text x={330} y={26} fontSize={M} fontWeight={700} fill={AMBER_TEXT} textAnchor="middle">Agents first</text>

      {/* Left: the stable stack. */}
      <circle cx={115} cy={70} r={15} fill={VIOLET_SOFT} stroke={VIOLET} strokeWidth={1.25} />
      <path d="M108,70 l5,5 l9,-10" fill="none" stroke={VIOLET} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={50} y={108} width={130} height={66} rx={10} fill="#fff" stroke={LINE} strokeWidth={1.25} />
      <text x={64} y={136} fontSize={M} fontWeight={700} fill={INK}>People</text>
      <text x={64} y={158} fontSize={S} fill={MUTED}>The judgement</text>
      <rect x={34} y={182} width={162} height={72} rx={10} fill={VIOLET_SOFT} stroke={VIOLET} strokeWidth={1.25} />
      <text x={48} y={211} fontSize={M} fontWeight={700} fill={VIOLET_DEEP}>Agents</text>
      <text x={48} y={234} fontSize={S} fill={INK}>The repetitive work</text>
      <rect x={20} y={262} width={190} height={ground - 262} rx={10} fill={VIOLET} />
      <text x={36} y={290} fontSize={M} fontWeight={700} fill="#fff">Quality data</text>
      <text x={36} y={313} fontSize={S} fill="#fff" fillOpacity={0.92}>Defined once,</text>
      <text x={36} y={332} fontSize={S} fill="#fff" fillOpacity={0.92}>timestamped, bounded</text>

      {/* Right: the same blocks, on nothing. */}
      <path d="M330,56 l15,27 h-30 z" fill={AMBER_SOFT} stroke={AMBER} strokeWidth={1.25} strokeLinejoin="round" />
      <text x={330} y={79} fontSize={14} fontWeight={700} fill={AMBER_TEXT} textAnchor="middle">!</text>
      <rect x={236} y={296} width={190} height={ground - 296} rx={10} fill={AMBER_SOFT} stroke={AMBER} strokeWidth={1.25} strokeDasharray="5 4" />
      <text x={252} y={322} fontSize={M} fontWeight={700} fill={AMBER_TEXT}>Unchecked data</text>
      <text x={252} y={344} fontSize={S} fill={AMBER_TEXT}>Four meanings each</text>
      <g transform="rotate(-6 248 290)">
        <rect x={248} y={218} width={162} height={72} rx={10} fill={VIOLET_SOFT} stroke={VIOLET} strokeWidth={1.25} />
        <text x={262} y={247} fontSize={M} fontWeight={700} fill={VIOLET_DEEP}>Agents</text>
        <text x={262} y={270} fontSize={S} fill={INK}>Guessing, confidently</text>
        <g transform="rotate(-5 264 212)">
          <rect x={264} y={146} width={140} height={66} rx={10} fill="#fff" stroke={LINE} strokeWidth={1.25} />
          <text x={278} y={174} fontSize={M} fontWeight={700} fill={INK}>People</text>
          <text x={278} y={196} fontSize={S} fill={AMBER_TEXT}>Checking it all</text>
        </g>
      </g>

      <line x1={14} y1={ground + 0.5} x2={426} y2={ground + 0.5} stroke={LINE} strokeWidth={1.5} />
      <text x={115} y={390} fontSize={S} fill={MUTED} textAnchor="middle">Stands on its own</text>
      <text x={330} y={390} fontSize={S} fill={AMBER_TEXT} textAnchor="middle">Needs propping up</text>
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   4. Four units, every stage - and the leak in the hand-off.
--------------------------------------------------------------------------- */
const UNITS = ["Cost", "Revenue", "Conversion", "Time"];
const DEPTS = ["Marketing", "Sales", "Operations", "Finance"];
const UX = [20, 122, 224, 326];
/* Bar heights per department x unit - illustrative shapes, not data. */
const BARS = [
  [0.55, 0.3, 0.8, 0.35],
  [0.4, 0.75, 0.9, 0.45],
  [0.85, 0.5, 0.45, 0.95],
  [0.3, 0.7, 0.6, 0.5],
];

function UnitIcon({ i, cx, cy }: { i: number; cx: number; cy: number }) {
  const c = SHADES[i];
  const common = { fill: "none", stroke: c, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (i) {
    case 0: // cost: a coin
      return (
        <g>
          <circle cx={cx} cy={cy} r={11} {...common} />
          <text x={cx} y={cy + 5} fontSize={14} fontWeight={700} fill={c} textAnchor="middle">£</text>
        </g>
      );
    case 1: // revenue: rising line
      return <path d={`M${cx - 11},${cy + 8} l7,-7 l5,4 l10,-12 m-6,0 h6 v6`} {...common} />;
    case 2: // conversion: a funnel
      return <path d={`M${cx - 12},${cy - 9} h24 l-9,10 v9 l-6,-3 v-6 z`} {...common} />;
    default: // time: a clock
      return (
        <g>
          <circle cx={cx} cy={cy} r={11} {...common} />
          <path d={`M${cx},${cy - 6} v6 l4,3`} {...common} />
        </g>
      );
  }
}

function FourUnits() {
  const base = 282;
  return (
    <svg viewBox={`0 0 ${W} 368`}>
      {UNITS.map((u, i) => (
        <g key={u}>
          <rect x={UX[i]} y={10} width={94} height={72} rx={10} fill="#fff" stroke={LINE} strokeWidth={1.25} />
          <UnitIcon i={i} cx={UX[i] + 47} cy={36} />
          <text x={UX[i] + 47} y={70} fontSize={S} fontWeight={650} fill={INK} textAnchor="middle">{u}</text>
        </g>
      ))}
      {DEPTS.map((d, i) => {
        const x = UX[i];
        const tip = i < 3 ? 10 : 0;
        return (
          <g key={d}>
            <path
              d={`M${x},116 h${94 - tip} l${tip},22 l-${tip},22 h-${94 - tip} ${i > 0 ? "l8,-22 z" : "z"}`}
              fill={VIOLET_SOFT}
              stroke={VIOLET}
              strokeWidth={1.25}
              strokeLinejoin="round"
            />
            <text x={x + 47 + (i > 0 ? 3 : 0)} y={143} fontSize={S} fontWeight={650} fill={VIOLET_DEEP} textAnchor="middle">{d}</text>
            {BARS[i].map((h, k) => (
              <rect key={k} x={x + 12 + k * 19} y={base - h * 80} width={13} height={h * 80} rx={2.5} fill={SHADES[k]} />
            ))}
          </g>
        );
      })}
      <line x1={14} y1={base + 0.5} x2={426} y2={base + 0.5} stroke={LINE} strokeWidth={1.25} />
      {/* The leak, between sales and operations. */}
      <path d="M220,162 l-4,10 l6,6 l-5,10" fill="none" stroke={AMBER} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2].map(k => (
        <path
          key={k}
          d={`M220,${206 + k * 26} c-4.5,6 -5,9.5 0,11 c5,-1.5 4.5,-5 0,-11 z`}
          fill={AMBER}
          fillOpacity={1 - k * 0.25}
        />
      ))}
      <text x={220} y={312} fontSize={14.5} fontWeight={700} fill={AMBER_TEXT} textAnchor="middle">The leak is in the hand-off</text>
      <text x={220} y={336} fontSize={S} fill={MUTED} textAnchor="middle">Same four measures, every stage, one stream</text>
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   5. Attribution (credit) against a mix model (cause).
--------------------------------------------------------------------------- */
const TOUCHES = ["Search", "Email", "Social", "Direct"];
const CREDIT: [string, number[]][] = [
  ["Last click", [0, 0, 0, 1]],
  ["Even split", [0.25, 0.25, 0.25, 0.25]],
  ["Data-driven", [0.36, 0.16, 0.31, 0.17]],
];
const SPEND: [string, number, boolean][] = [
  ["TV", 0.95, true],
  ["Search", 0.7, false],
  ["Social", 0.5, false],
  ["Radio", 0.35, true],
];

function CreditVsCause() {
  const nodeX = [44, 130, 216, 302];
  return (
    <svg viewBox={`0 0 ${W} 556`}>
      <Tag x={20} y={24} color={VIOLET_DEEP}>ATTRIBUTION</Tag>
      <Title x={20} y={48}>Who got the credit?</Title>
      <line x1={44} y1={92} x2={396} y2={92} stroke={LINE} strokeWidth={1.5} />
      {TOUCHES.map((t, i) => (
        <g key={t}>
          <circle cx={nodeX[i]} cy={92} r={14} fill="#fff" stroke={SHADES[i]} strokeWidth={2.5} />
          <circle cx={nodeX[i]} cy={92} r={5} fill={SHADES[i]} />
          <text x={nodeX[i]} y={126} fontSize={S} fill={INK} textAnchor="middle">{t}</text>
        </g>
      ))}
      <Arrow x1={318} y1={92} x2={372} y2={92} color={LINE} />
      <circle cx={396} cy={92} r={16} fill={VIOLET} />
      <path d="M389,92 l5,5 l9,-10" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <text x={396} y={126} fontSize={S} fontWeight={650} fill={INK} textAnchor="middle">Sale</text>

      {CREDIT.map(([label, split], r) => {
        const y = 152 + r * 34;
        let x = 128;
        return (
          <g key={label}>
            <text x={20} y={y + 15} fontSize={S} fill={MUTED}>{label}</text>
            {split.map((f, k) => {
              const w = f * 292;
              const seg = w > 0 ? (
                <rect key={k} x={x} y={y} width={Math.max(w - 2, 0)} height={21} rx={3} fill={SHADES[k]} />
              ) : null;
              x += w;
              return seg;
            })}
          </g>
        );
      })}
      <text x={20} y={276} fontSize={S} fill={MUTED}>Shares out the sales it can see. Never says “none”.</text>

      <line x1={20} y1={298} x2={420} y2={298} stroke={LINE} strokeDasharray="3 5" />

      <Tag x={20} y={330} color={VIOLET_DEEP}>MIX MODEL</Tag>
      <Title x={20} y={354}>What moved the number?</Title>
      {SPEND.map(([ch, f, offline], i) => {
        const y = 376 + i * 32;
        return (
          <g key={ch}>
            {offline && <circle cx={24} cy={y + 10} r={4} fill={AMBER} />}
            <text x={34} y={y + 15} fontSize={S} fill={INK}>{ch}</text>
            <rect x={92} y={y} width={f * 140} height={20} rx={3} fill={VIOLET} fillOpacity={0.35 + f * 0.5} />
          </g>
        );
      })}
      <Arrow x1={246} y1={426} x2={270} y2={426} color={MUTED} />
      {/* Revenue against spend: it flattens. */}
      <line x1={282} y1={372} x2={282} y2={486} stroke={MUTED} strokeWidth={1.25} />
      <line x1={282} y1={486} x2={420} y2={486} stroke={MUTED} strokeWidth={1.25} />
      <path d="M282,484 C306,420 340,392 418,382" fill="none" stroke={VIOLET} strokeWidth={2.5} strokeLinecap="round" />
      <text x={290} y={380} fontSize={S} fill={MUTED}>Revenue</text>
      <text x={420} y={506} fontSize={S} fill={MUTED} textAnchor="end">Spend →</text>
      <circle cx={24} cy={536} r={4} fill={AMBER} />
      <text x={34} y={541} fontSize={S} fill={AMBER_TEXT}>Never produces a click - invisible to attribution</text>
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   6. Three ways to get the judgement.
--------------------------------------------------------------------------- */
const LEADERSHIP: [string, string, number][] = [
  ["Advisory by the day", "A decision, a review, a second opinion", 0.2],
  ["A fractional leader", "Owns the agenda, a few days a month", 0.52],
  ["A full-time hire", "Once there is a team to lead", 1],
];

function LeadershipSpectrum() {
  return (
    <svg viewBox={`0 0 ${W} 372`}>
      {LEADERSHIP.map(([t, d, f], i) => {
        const y = 14 + i * 100;
        return (
          <g key={t}>
            <text x={20} y={y + 18} fontSize={M} fontWeight={700} fill={INK}>{t}</text>
            <text x={20} y={y + 41} fontSize={S} fill={MUTED}>{d}</text>
            <rect x={20} y={y + 54} width={400} height={18} rx={9} fill={VIOLET_SOFT} />
            <rect x={20} y={y + 54} width={f * 400} height={18} rx={9} fill={VIOLET} fillOpacity={0.45 + f * 0.55} />
          </g>
        );
      })}
      <Arrow x1={20} y1={330} x2={420} y2={330} color={MUTED} />
      <text x={20} y={356} fontSize={S} fill={MUTED}>A day</text>
      <text x={220} y={356} fontSize={S} fontWeight={650} fill={INK} textAnchor="middle">Commitment</text>
      <text x={420} y={356} fontSize={S} fill={MUTED} textAnchor="end">Every day</text>
    </svg>
  );
}

const DIAGRAMS: Record<DiagramName, () => React.ReactElement> = {
  "folder-to-layer": FolderToLayer,
  "exports-vs-events": ExportsVsEvents,
  "data-agents-people": DataAgentsPeople,
  "four-units": FourUnits,
  "credit-vs-cause": CreditVsCause,
  "leadership-spectrum": LeadershipSpectrum,
};

/**
 * A diagram in an article: an opal panel that bleeds to the screen edge on a
 * phone, the SVG centred and capped, and a caption that says what to look at.
 * The SVG is aria-hidden and the figure carries the full text alternative, so
 * a screen reader gets the argument rather than a list of box labels.
 */
export function PostDiagram({ name, caption, alt }: { name: DiagramName; caption: string; alt: string }) {
  const Diagram = DIAGRAMS[name];
  return (
    <figure className="-mx-6 sm:mx-0 my-4" role="group" aria-label={alt}>
      <div className="relative isolate overflow-hidden border-y sm:border sm:rounded-2xl border-ink/[0.08] px-3 py-6 sm:p-8 shadow-[0_16px_36px_-24px_rgb(7_10_26/0.12)]">
        <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
        <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full opacity-70" />
        <div aria-hidden className="mx-auto w-full max-w-[560px] [&_svg]:block [&_svg]:h-auto [&_svg]:w-full">
          <Diagram />
        </div>
      </div>
      <figcaption className="px-6 sm:px-0 mt-3 text-sm text-muted-foreground leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
}

/* ---------------------------------------------------------------------------
   Card art: a small, wordless abstract of each diagram, for the /blog cards.
--------------------------------------------------------------------------- */
function Glyph({ name }: { name: GlyphName }) {
  switch (name) {
    case "folder-to-layer":
      return (
        <g>
          {Array.from({ length: 8 }, (_, i) => {
            const x = 52 + (i % 4) * 56;
            const y = 18 + Math.floor(i / 4) * 26;
            return (
              <rect key={i} x={x} y={y} width={46} height={18} rx={4} fill="#fff" stroke={LINE}
                transform={`rotate(${WOBBLE[i] * 2} ${x + 23} ${y + 9})`} />
            );
          })}
          {Array.from({ length: 8 }, (_, i) => {
            const sx = 75 + i * 25;
            return <path key={i} d={`M${sx},70 C${sx},86 ${130 + i * 9},84 ${130 + i * 9},100`} fill="none" stroke={VIOLET} strokeOpacity={0.5} strokeWidth={1.2} />;
          })}
          <rect x={60} y={100} width={200} height={22} rx={6} fill={VIOLET} />
        </g>
      );
    case "exports-vs-events":
      return (
        <g>
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x={40} y={26 + i * 32} width={70} height={20} rx={4} fill={AMBER_SOFT} stroke={AMBER} />
              <line x1={114} y1={36 + i * 32} x2={146} y2={70} stroke={LINE} strokeWidth={1.2} />
            </g>
          ))}
          <line x1={150} y1={70} x2={286} y2={70} stroke={VIOLET} strokeWidth={2} />
          {[0, 1, 2, 3, 4].map(i => (
            <circle key={i} cx={164 + i * 28} cy={70} r={6} fill={VIOLET} fillOpacity={0.5 + i * 0.12} />
          ))}
        </g>
      );
    case "data-agents-people":
      return (
        <g>
          <rect x={110} y={22} width={100} height={26} rx={6} fill="#fff" stroke={LINE} />
          <rect x={90} y={54} width={140} height={28} rx={6} fill={VIOLET_SOFT} stroke={VIOLET} />
          <rect x={70} y={88} width={180} height={32} rx={6} fill={VIOLET} />
        </g>
      );
    case "four-units":
      return (
        <g>
          {BARS.map((col, d) =>
            col.map((h, k) => (
              <rect key={`${d}-${k}`} x={48 + d * 62 + k * 12} y={112 - h * 70} width={8} height={h * 70} rx={2} fill={SHADES[k]} />
            ))
          )}
          <path d="M163,96 c-4.5,6 -5,9.5 0,11 c5,-1.5 4.5,-5 0,-11 z" fill={AMBER} />
          <line x1={40} y1={112.5} x2={280} y2={112.5} stroke={LINE} />
        </g>
      );
    case "credit-vs-cause":
      return (
        <g>
          <line x1={60} y1={44} x2={260} y2={44} stroke={LINE} strokeWidth={1.5} />
          {[0, 1, 2, 3].map(i => (
            <circle key={i} cx={60 + i * 50} cy={44} r={9} fill="#fff" stroke={SHADES[i]} strokeWidth={2.5} />
          ))}
          <circle cx={260} cy={44} r={11} fill={VIOLET} />
          {[0.36, 0.16, 0.31, 0.17].reduce<[number, React.ReactElement[]]>(
            ([x, acc], f, k) => [x + f * 200, [...acc, <rect key={k} x={x} y={84} width={f * 200 - 2} height={18} rx={3} fill={SHADES[k]} />]],
            [60, []]
          )[1]}
        </g>
      );
    case "seven-rules":
      return (
        <g>
          {[0.9, 0.62, 0.78, 0.5, 0.7, 0.56, 0.84].map((f, i) => (
            <g key={i}>
              <circle cx={58} cy={20 + i * 16} r={5} fill={i === 0 ? VIOLET : VIOLET_SOFT} stroke={VIOLET} strokeWidth={1.2} />
              <rect x={72} y={16.5 + i * 16} width={f * 190} height={7} rx={3.5} fill={VIOLET} fillOpacity={0.3 + (i === 0 ? 0.6 : 0.1)} />
            </g>
          ))}
        </g>
      );
    case "leadership-spectrum":
      return (
        <g>
          {[0.25, 0.55, 1].map((f, i) => (
            <g key={i}>
              <rect x={50} y={30 + i * 30} width={220} height={14} rx={7} fill={VIOLET_SOFT} />
              <rect x={50} y={30 + i * 30} width={f * 220} height={14} rx={7} fill={VIOLET} fillOpacity={0.45 + f * 0.55} />
            </g>
          ))}
        </g>
      );
  }
}

export function PostGlyph({ name }: { name: GlyphName }) {
  return (
    <svg viewBox="0 0 320 140" aria-hidden className="h-full w-full">
      <Glyph name={name} />
    </svg>
  );
}
