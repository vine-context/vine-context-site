// The replay: the example story as a graph that can be read as of any moment.
// Drag the slider or press Replay; the graph, the conflicts, the open questions
// and the current claims are all worked out from the links, as an agent would.
import { Badge } from "@squonkstack/ui/badge";
import { Button } from "@squonkstack/ui/button";
import { Card } from "@squonkstack/ui/card";
import { Cluster } from "@squonkstack/ui/cluster";
import { HStack } from "@squonkstack/ui/hstack";
import { PauseIcon, PlayIcon } from "@squonkstack/ui/icon";
import { Tabs } from "@squonkstack/ui/tabs";
import { Text } from "@squonkstack/ui/text";
import { VStack } from "@squonkstack/ui/vstack";
import { useEffect, useMemo, useRef, useState } from "react";
import { EVENTS, ITEMS, LINKS, MOMENTS, type Item } from "./data";
import { ReplayGraph, ReplayLegend } from "./ReplayGraph";

const LAST = MOMENTS.length - 1;
const byId = new Map(ITEMS.map((i) => [i.id, i]));
const short = (i: Item) => i.label.join(" ");
const time = (i: Item) => MOMENTS[i.at];

export type Status = "Current" | "Replaced" | "Withdrawn" | "In conflict" | "Open" | "Answered";

/** Everything the graph says at moment `t`, read from the links. */
export function stateAt(t: number) {
  const present = (i: Item) => i.at <= t;
  const replaced = (id: string) => LINKS.some((l) => l.rel === "replaces" && l.to === id && l.at <= t);
  const withdrawn = (i: Item) => i.ended !== undefined && i.ended <= t;
  const current = (i: Item) => present(i) && !withdrawn(i) && !replaced(i.id);
  const answered = (q: Item) =>
    LINKS.some((l) => l.rel === "answers" && l.to === q.id && l.at <= t && current(byId.get(l.from)!));

  const conflicts = LINKS.filter(
    (l) => l.at <= t && l.rel === "contradicts" && current(byId.get(l.from)!) && current(byId.get(l.to)!),
  );
  const conflicted = new Set(conflicts.flatMap((l) => [l.from, l.to]));
  const items = ITEMS.filter(present);

  const status = (i: Item): Status =>
    !current(i) ? (replaced(i.id) ? "Replaced" : "Withdrawn")
    : conflicted.has(i.id) ? "In conflict"
    : i.kind === "question" ? (answered(i) ? "Answered" : "Open")
    : "Current";

  return {
    t,
    present,
    current,
    status,
    conflicts,
    open: items.filter((i) => i.kind === "question" && !answered(i)),
    claims: items.filter((i) => i.kind === "claim" && current(i)).reverse(),
  };
}

export type ReplayState = ReturnType<typeof stateAt>;

export function Replay() {
  const [t, setT] = useState(LAST);
  const [playing, setPlaying] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const timer = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setInterval(() => {
      setT((now) => {
        if (now >= LAST) {
          setPlaying(false);
          return now;
        }
        return now + 1;
      });
    }, reduced ? 2600 : 1700);
    return () => window.clearInterval(timer.current);
  }, [playing]);

  const state = useMemo(() => stateAt(t), [t]);
  const [who, what] = EVENTS[t];
  const selected = selectedId ? byId.get(selectedId) : undefined;
  const shown = selected && selected.at <= t ? selected : undefined;

  const play = () => {
    if (playing) return setPlaying(false);
    setSelectedId(null);
    setT(0);
    setPlaying(true);
  };

  const list = (rows: { key: string; text: string; meta?: string }[], none: string) =>
    rows.length ? (
      <ul className="replay-list">
        {rows.map((r) => (
          <li key={r.key}>
            <Text as="span">{r.text}</Text>
            {r.meta ? <Text as="span" tone="muted" className="replay-meta">{r.meta}</Text> : null}
          </li>
        ))}
      </ul>
    ) : (
      <Text tone="muted">{none}</Text>
    );

  return (
    <Card variant="elevated" as="figure" className="replay" aria-label="Replay of the example story">
      <VStack gap="md">
        <HStack gap="md" align="center" wrap>
          <Button variant="primary" onClick={play}>
            <HStack gap="xs" align="center" as="span">
              {playing ? <PauseIcon /> : <PlayIcon />}
              {playing ? "Pause" : "Replay"}
            </HStack>
          </Button>
          <label className="replay-slider">
            <span className="visually-hidden">Moment in the story</span>
            <input
              type="range"
              min={0}
              max={LAST}
              step={1}
              value={t}
              aria-valuetext={MOMENTS[t]}
              style={{ "--fill": `${(t / LAST) * 100}%` } as React.CSSProperties}
              onChange={(e) => {
                setPlaying(false);
                setT(Number(e.target.value));
              }}
            />
          </label>
          <Text as="output" weight="bold" className="replay-moment">
            {MOMENTS[t]}
          </Text>
        </HStack>

        <Text className="replay-event" aria-live="polite">
          <strong>{who}</strong> {what}
        </Text>

        <ReplayGraph state={state} selectedId={shown ? shown.id : null} onSelect={setSelectedId} />
        <Text tone="muted" className="replay-hint">Scroll the graph sideways to see all five subjects.</Text>
        <ReplayLegend />

        {shown ? (
          <Card variant="filled" aria-live="polite">
            <VStack gap="xs">
              <Cluster gap="xs" align="center">
                <Badge tone="primary" caps>{shown.kind}</Badge>
                <Text as="span" tone="muted">{shown.who}, {time(shown)}. {state.status(shown)}.</Text>
              </Cluster>
              <Text>{shown.text}</Text>
            </VStack>
          </Card>
        ) : (
          <Text tone="muted">
            Select an item in the graph to read it in full.
          </Text>
        )}

        <Tabs
          listLabel="What the graph says at this moment"
          defaultValue="conflicts"
          items={[
            {
              value: "conflicts",
              label: "Conflicts",
              badge: <Badge tone={state.conflicts.length ? "error" : "neutral"}>{state.conflicts.length}</Badge>,
              content: list(
                state.conflicts.map((l) => {
                  const a = byId.get(l.from)!, b = byId.get(l.to)!;
                  return { key: l.from + l.to, text: `${a.who}: “${short(a)}” contradicts ${b.who}: “${short(b)}”` };
                }),
                "None. The team agrees.",
              ),
            },
            {
              value: "open",
              label: "Open questions",
              badge: <Badge tone={state.open.length ? "warning" : "neutral"}>{state.open.length}</Badge>,
              content: list(state.open.map((q) => ({ key: q.id, text: q.text, meta: `${q.who}, ${time(q)}` })), "None open."),
            },
            {
              value: "claims",
              label: "Claims",
              badge: <Badge tone="neutral">{state.claims.length}</Badge>,
              content: list(state.claims.map((c) => ({ key: c.id, text: c.text, meta: `${c.who}, ${time(c)}` })), "No claims yet."),
            },
          ]}
        />
      </VStack>
    </Card>
  );
}
