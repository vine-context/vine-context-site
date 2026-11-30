// The replay's drawing: every item at the place the story's layout gives it, so
// the columns stay subjects and nothing moves as time passes. Claims are dots,
// questions diamonds, replies squares; the links are curved so parallel ones
// never sit on top of each other.
import { ITEMS, LINKS, MOMENTS, type Item, type Link } from "./data";
import type { ReplayState } from "./Replay";

const R = 9;
const COLUMNS: [x: number, name: string][] = [
  [105, "The rules"], [320, "CI and npm"], [535, "The design"], [750, "Joining"], [965, "Search"],
];
const byId = new Map(ITEMS.map((i) => [i.id, i]));

/** A gentle curve between two nodes' rims, and the point its label sits on. */
function curve(l: Link) {
  const a = byId.get(l.from)!, b = byId.get(l.to)!;
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  const sx = a.x + ux * (R + 3), sy = a.y + uy * (R + 3);
  const ex = b.x - ux * (R + 5), ey = b.y - uy * (R + 5);
  const bend = 0.12 * len * (l.bend ?? 1);
  const cx = (sx + ex) / 2 - uy * bend, cy = (sy + ey) / 2 + ux * bend;
  return {
    d: `M${sx} ${sy} Q${cx} ${cy} ${ex} ${ey}`,
    // For a quadratic, the midpoint is halfway from the chord's middle to the control point.
    lx: (sx + ex) / 2 + (cx - (sx + ex) / 2) / 2,
    ly: (sy + ey) / 2 + (cy - (sy + ey) / 2) / 2 + 4,
  };
}

const EDGES = LINKS.map((l) => ({ link: l, ...curve(l) }));

interface ReplayGraphProps {
  state: ReplayState;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export function ReplayGraph({ state, selectedId, onSelect }: ReplayGraphProps) {
  const { t, present, current, status, conflicts } = state;

  const node = (i: Item) => {
    const shown = present(i);
    const s = shown ? status(i) : "Current";
    const ended = s === "Replaced" || s === "Withdrawn";
    const labelY = i.kind === "question" ? 32 : 28;
    const cls = [
      "rg-node", `rg-${i.kind}`,
      shown ? "" : "rg-hidden",
      ended ? "rg-ended" : "",
      s === "In conflict" ? "rg-conflicted" : "",
      s === "Answered" ? "rg-answered" : "",
      i.at === t ? "rg-fresh" : "",
      selectedId === i.id ? "rg-selected" : "",
    ].join(" ");
    return (
      <g
        key={i.id}
        className={cls}
        transform={`translate(${i.x} ${i.y})`}
        role="button"
        tabIndex={shown ? 0 : -1}
        aria-hidden={shown ? undefined : true}
        aria-pressed={selectedId === i.id}
        aria-label={`${i.kind}, ${s.toLowerCase()}. ${i.who}: ${i.text}`}
        onClick={() => onSelect(selectedId === i.id ? null : i.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(selectedId === i.id ? null : i.id);
          }
        }}
      >
        <circle className="rg-hit" r={26} />
        {i.kind === "question" ? (
          <>
            <rect className="rg-shape" x={-11} y={-11} width={22} height={22} rx={4} transform="rotate(45)" />
            <text className="rg-mark" y={4.5}>?</text>
          </>
        ) : i.kind === "reply" ? (
          <>
            <rect className="rg-shape" x={-9} y={-9} width={18} height={18} rx={4} />
            <text className="rg-mark" y={4}>↩</text>
          </>
        ) : (
          <circle className="rg-shape" r={R} />
        )}
        {i.label.map((line, n) => (
          <text key={n} className="rg-label" y={labelY + n * 15}>{line}</text>
        ))}
        <text className="rg-by" y={labelY + i.label.length * 15}>
          {i.who}, {MOMENTS[i.at].slice(-5)}
          {ended ? ` · ${s.toLowerCase()}` : ""}
        </text>
      </g>
    );
  };

  return (
    <div className="replay-graph">
      <svg viewBox="0 -44 1070 800" role="group" aria-label="The team’s claims and questions at the selected moment, and the links between them">
        <defs>
          <marker id="rg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="context-stroke" />
          </marker>
        </defs>
        <g className="rg-columns" aria-hidden="true">
          {COLUMNS.map(([x, name]) => (
            <g key={name}>
              <text x={x} y={-22}>{name}</text>
            </g>
          ))}
        </g>
        <g aria-hidden="true">
          {EDGES.map(({ link: l, d, lx, ly }) => {
            const shown = l.at <= t;
            const from = byId.get(l.from)!, to = byId.get(l.to)!;
            const cls = [
              "rg-edge", `rg-${l.rel.replace(" ", "-")}`,
              shown ? "" : "rg-hidden",
              l.rel === "contradicts" && !conflicts.includes(l) ? "rg-settled" : "",
              shown && l.rel !== "replaces" && (!current(from) || !current(to)) ? "rg-ended" : "",
            ].join(" ");
            return (
              <g key={l.from + l.to + l.rel} className={cls}>
                <path d={d} markerEnd="url(#rg-arrow)" />
                <text x={lx} y={ly}>{l.rel}</text>
              </g>
            );
          })}
        </g>
        <g>{ITEMS.map(node)}</g>
      </svg>
    </div>
  );
}

const SHAPES = [["rg-key-claim", "Claim"], ["rg-key-question", "Question"], ["rg-key-reply", "Reply"], ["rg-key-ended", "Replaced or withdrawn"]];
const LINES = ["supports", "contradicts", "replaces", "answers", "about", "replies to"];

export function ReplayLegend() {
  return (
    <ul className="rg-legend" aria-label="Key to the graph">
      {SHAPES.map(([cls, name]) => (
        <li key={name}><span className={`rg-key ${cls}`} aria-hidden="true" />{name}</li>
      ))}
      {LINES.map((rel) => (
        <li key={rel}><span className={`rg-line rg-line-${rel.replace(" ", "-")}`} aria-hidden="true" />{rel}</li>
      ))}
    </ul>
  );
}
