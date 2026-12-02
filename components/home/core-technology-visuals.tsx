type SvgProps = { children: React.ReactNode };

function Svg({ children }: SvgProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      {children}
    </svg>
  );
}

// Animation helpers: Tailwind built-ins, gated so reduced-motion users get static art.
const pulse = "motion-safe:animate-pulse";
const ping = "motion-safe:animate-ping origin-center [transform-box:fill-box]";
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

/** Message in, structured details out */
function ConversationalIntelligence() {
  return (
    <Svg>
      <path d="M24 40a8 8 0 0 1 8-8h60a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H48l-14 12V84h-2a8 8 0 0 1-8-8z" />
      <line x1="36" y1="48" x2="88" y2="48" opacity={0.4} />
      <line x1="36" y1="58" x2="76" y2="58" opacity={0.4} />
      <line x1="36" y1="68" x2="84" y2="68" opacity={0.4} />
      <path d="M108 58h14m-5-5 5 5-5 5" />
      <rect
        x="130"
        y="36"
        width="54"
        height="14"
        rx="7"
        fill="currentColor"
        fillOpacity={0.12}
        className={pulse}
      />
      <rect
        x="130"
        y="60"
        width="54"
        height="14"
        rx="7"
        fill="currentColor"
        fillOpacity={0.12}
        className={pulse}
        style={delay(300)}
      />
      <rect
        x="130"
        y="84"
        width="54"
        height="14"
        rx="7"
        fill="currentColor"
        fillOpacity={0.12}
        className={pulse}
        style={delay(600)}
      />
    </Svg>
  );
}

/** A correction replaces one detail; everything else carries on */
function ContextualUnderstanding() {
  return (
    <Svg>
      <line
        x1="40"
        y1="24"
        x2="40"
        y2="136"
        strokeDasharray="3 5"
        opacity={0.4}
      />
      <circle cx="40" cy="48" r="4" fill="currentColor" stroke="none" />
      <circle cx="40" cy="88" r="4" fill="currentColor" stroke="none" />
      <circle cx="40" cy="124" r="4" fill="currentColor" stroke="none" />

      <rect x="60" y="36" width="70" height="24" rx="12" opacity={0.4} />
      <text
        x="95"
        y="52"
        textAnchor="middle"
        fontSize="11"
        fill="currentColor"
        stroke="none"
        opacity={0.4}
        className="font-mono"
      >
        Friday
      </text>
      <line x1="70" y1="48" x2="120" y2="48" opacity={0.6} />

      <rect
        x="60"
        y="76"
        width="70"
        height="24"
        rx="12"
        fill="currentColor"
        className={pulse}
      />
      <text
        x="95"
        y="92"
        textAnchor="middle"
        fontSize="11"
        stroke="none"
        className="fill-background font-mono"
      >
        Monday
      </text>

      <rect x="60" y="112" width="100" height="24" rx="12" />
      <text
        x="110"
        y="128"
        textAnchor="middle"
        fontSize="11"
        fill="currentColor"
        stroke="none"
        className="font-mono"
      >
        Courtesy car
      </text>
    </Svg>
  );
}

/** A question finds the right piece of business information */
function KnowledgeRetrieval() {
  return (
    <Svg>
      <rect x="14" y="62" width="48" height="36" rx="10" />
      <text
        x="38"
        y="88"
        textAnchor="middle"
        fontSize="20"
        fill="currentColor"
        stroke="none"
        className="font-mono"
      >
        ?
      </text>
      <path d="M66 80h16m-5-5 5 5-5 5" />

      <rect x="88" y="22" width="96" height="32" rx="4" opacity={0.4} />
      <rect
        x="88"
        y="64"
        width="96"
        height="32"
        rx="4"
        fill="currentColor"
        fillOpacity={0.12}
        className={pulse}
      />
      <line x1="100" y1="76" x2="156" y2="76" />
      <line x1="100" y1="86" x2="138" y2="86" opacity={0.5} />
      <rect x="88" y="106" width="96" height="32" rx="4" opacity={0.4} />
    </Svg>
  );
}

/** Multi-step flow with a decision point */
function WorkflowOrchestration() {
  return (
    <Svg>
      <circle cx="28" cy="80" r="8" fill="currentColor" stroke="none" />
      <line x1="36" y1="80" x2="56" y2="80" />
      <rect x="56" y="64" width="36" height="32" rx="6" className={pulse} />
      <line x1="92" y1="80" x2="112" y2="80" />
      <path d="M132 58l20 22-20 22-20-22z" />
      <path d="M152 80h14V48h7" />
      <path d="M152 80h14v32h7" />
      <circle cx="180" cy="48" r="7" className={pulse} style={delay(400)} />
      <circle cx="180" cy="112" r="7" className={pulse} style={delay(800)} />
    </Svg>
  );
}

/** One platform connected to the systems around it */
function SystemsIntegration() {
  const boxes = [
    { x: 16, y: 18, label: "API" },
    { x: 140, y: 18, label: "CRM" },
    { x: 16, y: 116, label: "PAY" },
    { x: 140, y: 116, label: "APP" },
  ];
  return (
    <Svg>
      <line x1="86" y1="66" x2="60" y2="44" className={pulse} />
      <line
        x1="114"
        y1="66"
        x2="140"
        y2="44"
        className={pulse}
        style={delay(300)}
      />
      <line
        x1="86"
        y1="94"
        x2="60"
        y2="116"
        className={pulse}
        style={delay(600)}
      />
      <line
        x1="114"
        y1="94"
        x2="140"
        y2="116"
        className={pulse}
        style={delay(900)}
      />
      <circle cx="100" cy="80" r="18" />
      <text
        x="100"
        y="85"
        textAnchor="middle"
        fontSize="14"
        fill="currentColor"
        stroke="none"
        className="font-mono"
      >
        D
      </text>
      {boxes.map((b) => (
        <g key={b.label}>
          <rect x={b.x} y={b.y} width="44" height="26" rx="6" />
          <text
            x={b.x + 22}
            y={b.y + 17}
            textAnchor="middle"
            fontSize="9"
            fill="currentColor"
            stroke="none"
            className="font-mono"
          >
            {b.label}
          </text>
        </g>
      ))}
    </Svg>
  );
}

/** A receipt confirmed */
function TransactionManagement() {
  return (
    <Svg>
      <rect x="52" y="16" width="96" height="128" rx="6" />
      <line x1="66" y1="40" x2="110" y2="40" opacity={0.5} />
      <line x1="122" y1="40" x2="134" y2="40" opacity={0.5} />
      <line x1="66" y1="56" x2="104" y2="56" opacity={0.5} />
      <line x1="122" y1="56" x2="134" y2="56" opacity={0.5} />
      <line
        x1="66"
        y1="72"
        x2="134"
        y2="72"
        strokeDasharray="3 4"
        opacity={0.4}
      />
      <line x1="66" y1="86" x2="96" y2="86" />
      <line x1="114" y1="86" x2="134" y2="86" />
      <circle cx="100" cy="116" r="14" opacity={0.5} className={ping} />
      <circle cx="100" cy="116" r="14" />
      <path d="M93 116l5 5 9-10" />
    </Svg>
  );
}

/** Messaging and web today, voice planned (dashed) */
function MultichannelExperiences() {
  return (
    <Svg>
      {/* Messaging */}
      <rect x="16" y="18" width="34" height="34" rx="8" />
      <rect x="24" y="27" width="18" height="14" rx="4" />
      <path d="M28 41v6l6-6" />
      {/* Web */}
      <rect x="16" y="63" width="34" height="34" rx="8" />
      <rect x="22" y="71" width="22" height="18" rx="3" />
      <line x1="22" y1="77" x2="44" y2="77" />
      {/* Voice: planned */}
      <rect
        x="16"
        y="108"
        width="34"
        height="34"
        rx="8"
        strokeDasharray="4 4"
        opacity={0.5}
      />
      <rect x="28" y="114" width="10" height="16" rx="5" opacity={0.5} />
      <path d="M24 126a9 9 0 0 0 18 0" opacity={0.5} />

      <path d="M50 35L130 80" className={pulse} />
      <path d="M50 80h80" className={pulse} style={delay(300)} />
      <path d="M50 125L130 80" strokeDasharray="4 4" opacity={0.4} />

      <circle cx="146" cy="80" r="16" />
      <circle cx="146" cy="80" r="5" fill="currentColor" className={pulse} />
    </Svg>
  );
}

const visuals = {
  conversational: ConversationalIntelligence,
  context: ContextualUnderstanding,
  knowledge: KnowledgeRetrieval,
  workflow: WorkflowOrchestration,
  integration: SystemsIntegration,
  transaction: TransactionManagement,
  multichannel: MultichannelExperiences,
} as const;

export type CapabilityVisualType = keyof typeof visuals;

export function CapabilityVisual({ type }: { type: CapabilityVisualType }) {
  const Visual = visuals[type];
  return <Visual />;
}
