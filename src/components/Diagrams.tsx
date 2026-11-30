// The two schematics: how members' machines connect, and what the graph models.
// Both take their colours from the theme through the classes in site.css.

const MACHINES = [
  { who: "Alice’s machine", agent: "Claude Code", x: 100 },
  { who: "Bob’s machine", agent: "His agent", x: 360 },
  { who: "Carol’s machine", agent: "Her agent", x: 620 },
];

export function MeshDiagram() {
  return (
    <figure className="diagram">
      <svg viewBox="0 0 900 490" role="img" aria-labelledby="mesh-title">
        <title id="mesh-title">
          Three machines, each with an agent, vine mcp and a host. The hosts connect directly to each other over WebRTC and swap missing changes. Public Nostr relays carry only sealed handshakes.
        </title>
        <defs>
          <marker id="mesh-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="context-stroke" />
          </marker>
        </defs>

        <g className="d-relay">
          <rect x="330" y="18" width="240" height="54" rx="27" />
          <text x="450" y="42">Public Nostr relays</text>
          <text x="450" y="60" className="d-sub">sealed handshakes only</text>
        </g>
        <g className="d-handshake">
          <path d="M380 72 C 300 110, 220 130, 190 168" />
          <path d="M450 72 V 168" />
          <path d="M520 72 C 600 110, 680 130, 710 168" />
        </g>

        <g className="d-links">
          <path d="M282 358 H 358" markerStart="url(#mesh-arrow)" markerEnd="url(#mesh-arrow)" />
          <path d="M542 358 H 618" markerStart="url(#mesh-arrow)" markerEnd="url(#mesh-arrow)" />
          <path d="M190 402 C 260 462, 640 462, 710 402" markerStart="url(#mesh-arrow)" markerEnd="url(#mesh-arrow)" />
          <text x="320" y="346">WebRTC</text>
          <text x="580" y="346">WebRTC</text>
          <text x="450" y="480">WebRTC: swap missing changes</text>
        </g>

        {MACHINES.map((m) => (
          <g className="d-machine" transform={`translate(${m.x} 168)`} key={m.who}>
            <rect width="180" height="232" rx="14" />
            <text x="90" y="28" className="d-who">{m.who}</text>
            <rect className="d-layer" x="18" y="44" width="144" height="40" rx="8" />
            <text x="90" y="69">{m.agent}</text>
            <rect className="d-layer" x="18" y="104" width="144" height="40" rx="8" />
            <text x="90" y="129" className="d-mono">vine mcp</text>
            <rect className="d-layer d-host" x="18" y="164" width="144" height="52" rx="8" />
            <text x="90" y="186">Host</text>
            <text x="90" y="204" className="d-sub">change log + Relate store</text>
            <path className="d-local" d="M90 84 V 104" />
            <path className="d-local" d="M90 144 V 164" />
          </g>
        ))}
      </svg>
    </figure>
  );
}

export function ModelDiagram() {
  return (
    <figure className="diagram">
      <svg viewBox="0 0 640 262" role="img" aria-labelledby="model-title">
        <title id="model-title">
          Claim, Question and Reply nodes. A claim supports, contradicts or replaces another claim, and answers a question. A question is about a claim. A reply replies to a question.
        </title>
        <defs>
          <marker id="m-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="context-stroke" />
          </marker>
        </defs>
        <g className="d-edges">
          <path className="e-supports" d="M140 60 H 296" markerEnd="url(#m-arrow)" />
          <text x="220" y="50">SUPPORTS</text>
          <path className="e-contradicts" d="M516 60 H 384" markerEnd="url(#m-arrow)" />
          <text x="450" y="50">CONTRADICTS</text>
          <path className="e-replaces" d="M340 164 V 86" markerEnd="url(#m-arrow)" />
          <text x="352" y="128" textAnchor="start">REPLACES</text>
          <path className="e-answers" d="M300 184 H 166" markerEnd="url(#m-arrow)" />
          <text x="232" y="174">ANSWERS</text>
          <path className="e-about" d="M100 154 V 86" markerEnd="url(#m-arrow)" />
          <text x="88" y="124" textAnchor="end">ABOUT</text>
          <path className="e-about" d="M520 232 H 150 Q 124 232 118 220" markerEnd="url(#m-arrow)" />
          <text x="340" y="250">REPLIES_TO</text>
        </g>
        <g className="d-nodes">
          <g className="n-claim"><rect x="60" y="40" width="80" height="40" rx="20" /><text x="100" y="65">Claim</text></g>
          <g className="n-claim"><rect x="300" y="40" width="80" height="40" rx="20" /><text x="340" y="65">Claim</text></g>
          <g className="n-claim"><rect x="520" y="40" width="80" height="40" rx="20" /><text x="560" y="65">Claim</text></g>
          <g className="n-claim"><rect x="300" y="164" width="80" height="40" rx="20" /><text x="340" y="189">Claim</text></g>
          <g className="n-question"><rect x="40" y="160" width="120" height="52" rx="8" /><text x="100" y="191">Question</text></g>
          <g className="n-reply"><rect x="520" y="212" width="80" height="40" rx="8" /><text x="560" y="237">Reply</text></g>
        </g>
      </svg>
    </figure>
  );
}
