import {
  channels,
  modules,
  systems,
  outcomes,
  columns,
  isLit,
  type ColumnKey,
  type Flow,
} from "./platform-diagram-data";

const W = 1200;
const H = 620;
const CENTER = 315;

const X = {
  channels: 0,
  platform: 260,
  modules: 280,
  systems: 720,
  bus: 960,
  outcomes: 1000,
};
const WIDTH = {
  channels: 180,
  platform: 380,
  modules: 340,
  systems: 200,
  outcomes: 200,
};
const HEIGHT = { channel: 64, module: 70, system: 56, outcome: 48 };

function stack(count: number, h: number, gap: number, center: number) {
  const total = count * h + (count - 1) * gap;
  const start = center - total / 2;
  return Array.from({ length: count }, (_, i) => start + i * (h + gap));
}

const channelTops = stack(channels.length, HEIGHT.channel, 36, CENTER);
const moduleTops = stack(modules.length, HEIGHT.module, 18, 335);
const systemTops = stack(systems.length, HEIGHT.system, 28, CENTER);
const outcomeTops = stack(outcomes.length, HEIGHT.outcome, 20, CENTER);

function wrap(text: string, max: number) {
  const lines: string[] = [];
  let current = "";
  for (const word of text.split(" ")) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > max && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

const fade = "motion-safe:transition-colors motion-safe:duration-500";

function NodeBox({
  x,
  y,
  w,
  h,
  label,
  lit,
  planned,
  wrapAt,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  lit: boolean;
  planned?: boolean;
  wrapAt: number;
}) {
  const lines = wrap(label, wrapAt);
  const cx = x + w / 2;
  const cy = y + h / 2;
  const offset = planned ? -8 : 0;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        strokeWidth={1.5}
        strokeDasharray={planned ? "5 5" : undefined}
        className={`${fade} ${
          lit
            ? "fill-foreground/[0.06] stroke-foreground"
            : planned
              ? "fill-transparent stroke-foreground/25"
              : "fill-transparent stroke-foreground/15"
        }`}
      />
      {lines.map((line, i) => (
        <text
          key={line}
          x={cx}
          y={cy + offset + (i - (lines.length - 1) / 2) * 18}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={14}
          className={`${fade} ${lit ? "fill-foreground" : "fill-muted-foreground"}`}
        >
          {line}
        </text>
      ))}
      {planned && (
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={11}
          className="fill-muted-foreground font-mono"
        >
          Planned
        </text>
      )}
    </g>
  );
}

function Line({
  d,
  lit,
  dashed,
}: {
  d: string;
  lit: boolean;
  dashed?: boolean;
}) {
  return (
    <path
      d={d}
      fill="none"
      strokeWidth={lit ? 2 : 1.5}
      strokeDasharray={dashed ? "5 5" : undefined}
      className={`${fade} ${lit ? "stroke-foreground" : "stroke-foreground/15"}`}
    />
  );
}

export function PlatformDiagramSvg({
  flow,
  stage,
}: {
  flow: Flow;
  stage: number;
}) {
  const used = (key: ColumnKey, id: string) => flow.active[key].includes(id);

  const systemCy = systemTops.map((t) => t + HEIGHT.system / 2);
  const outcomeCy = outcomeTops.map((t) => t + HEIGHT.outcome / 2);

  // Bus: base extent plus the highlighted extent for the active flow
  const busTop = Math.min(systemCy[0], outcomeCy[0]);
  const busBottom = Math.max(
    systemCy[systemCy.length - 1],
    outcomeCy[outcomeCy.length - 1],
  );
  const activeYs = [
    ...systems.flatMap((s, i) => (used("systems", s.id) ? [systemCy[i]] : [])),
    ...outcomes.flatMap((o, i) =>
      used("outcomes", o.id) ? [outcomeCy[i]] : [],
    ),
  ];
  const busLit = stage > 3 && activeYs.length > 0;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="hidden h-auto w-full lg:block"
      role="img"
      aria-label="Architecture diagram. Customer channels (WhatsApp, web chat, and voice as a planned capability) connect to the DialogCart intelligence platform, which connects to business systems and produces business outcomes."
    >
      {/* Column headers */}
      {columns.map((col, i) => {
        const x =
          col.key === "channels"
            ? X.channels
            : col.key === "modules"
              ? X.platform
              : col.key === "systems"
                ? X.systems
                : X.outcomes;
        return (
          <text
            key={col.key}
            x={x}
            y={24}
            fontSize={12}
            className="fill-muted-foreground font-mono"
          >
            {`0${i + 1} / ${col.title}`}
          </text>
        );
      })}

      {/* Links: channels -> platform */}
      {channels.map((c, i) => {
        const cy = channelTops[i] + HEIGHT.channel / 2;
        return (
          <Line
            key={c.id}
            d={`M${WIDTH.channels} ${cy} H${X.platform}`}
            lit={stage > 1 && used("channels", c.id)}
            dashed={c.planned}
          />
        );
      })}

      {/* Links: platform -> systems */}
      {systems.map((s, i) => (
        <Line
          key={s.id}
          d={`M${X.platform + WIDTH.platform} ${CENTER} C 680 ${CENTER}, 680 ${systemCy[i]}, ${X.systems} ${systemCy[i]}`}
          lit={stage > 2 && used("systems", s.id)}
        />
      ))}

      {/* Bus: systems -> outcomes */}
      <Line d={`M${X.bus} ${busTop} V${busBottom}`} lit={false} />
      {busLit && (
        <Line
          d={`M${X.bus} ${Math.min(...activeYs)} V${Math.max(...activeYs)}`}
          lit
        />
      )}
      {systems.map((s, i) => (
        <Line
          key={s.id}
          d={`M${X.systems + WIDTH.systems} ${systemCy[i]} H${X.bus}`}
          lit={stage > 3 && used("systems", s.id)}
        />
      ))}
      {outcomes.map((o, i) => (
        <Line
          key={o.id}
          d={`M${X.bus} ${outcomeCy[i]} H${X.outcomes}`}
          lit={stage > 3 && used("outcomes", o.id)}
        />
      ))}

      {/* Platform container */}
      <rect
        x={X.platform}
        y={50}
        width={WIDTH.platform}
        height={530}
        rx={20}
        strokeWidth={1.5}
        className={`fill-foreground/[0.02] ${fade} ${
          stage > 1 ? "stroke-foreground/50" : "stroke-foreground/15"
        }`}
      />
      <text
        x={X.modules}
        y={82}
        fontSize={12}
        className="fill-muted-foreground font-mono"
      >
        DialogCart
      </text>

      {/* Nodes */}
      {channels.map((c, i) => (
        <NodeBox
          key={c.id}
          x={X.channels}
          y={channelTops[i]}
          w={WIDTH.channels}
          h={HEIGHT.channel}
          label={c.label}
          planned={c.planned}
          lit={isLit(flow, stage, "channels", c.id)}
          wrapAt={22}
        />
      ))}
      {modules.map((m, i) => (
        <NodeBox
          key={m.id}
          x={X.modules}
          y={moduleTops[i]}
          w={WIDTH.modules}
          h={HEIGHT.module}
          label={m.label}
          lit={isLit(flow, stage, "modules", m.id)}
          wrapAt={34}
        />
      ))}
      {systems.map((s, i) => (
        <NodeBox
          key={s.id}
          x={X.systems}
          y={systemTops[i]}
          w={WIDTH.systems}
          h={HEIGHT.system}
          label={s.label}
          lit={isLit(flow, stage, "systems", s.id)}
          wrapAt={20}
        />
      ))}
      {outcomes.map((o, i) => (
        <NodeBox
          key={o.id}
          x={X.outcomes}
          y={outcomeTops[i]}
          w={WIDTH.outcomes}
          h={HEIGHT.outcome}
          label={o.label}
          lit={isLit(flow, stage, "outcomes", o.id)}
          wrapAt={20}
        />
      ))}
    </svg>
  );
}
