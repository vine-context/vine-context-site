import { Accordion } from "@squonkstack/ui/accordion";
import { Button } from "@squonkstack/ui/button";
import { Card } from "@squonkstack/ui/card";
import { Cluster } from "@squonkstack/ui/cluster";
import { Code } from "@squonkstack/ui/code";
import { Container } from "@squonkstack/ui/container";
import { Drawer } from "@squonkstack/ui/drawer";
import { Footer } from "@squonkstack/ui/footer";
import { Grid } from "@squonkstack/ui/grid";
import { StickyHeader } from "@squonkstack/ui/header";
import { Heading } from "@squonkstack/ui/heading";
import { HStack } from "@squonkstack/ui/hstack";
import { ChevronRightIcon, DarkModeIcon, GitHubIcon, GlobeIcon, LightModeIcon, MenuIcon } from "@squonkstack/ui/icon";
import { IconButton } from "@squonkstack/ui/icon-button";
import { InteractiveCard } from "@squonkstack/ui/interactive-card";
import { Link } from "@squonkstack/ui/link";
import { Section } from "@squonkstack/ui/section";
import { SectionHeading } from "@squonkstack/ui/section-heading";
import { Split } from "@squonkstack/ui/split";
import { Text } from "@squonkstack/ui/text";
import { VStack } from "@squonkstack/ui/vstack";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Brand } from "./components/Brand";
import { CodeBlock } from "./components/CodeBlock";
import { MeshDiagram, ModelDiagram } from "./components/Diagrams";
import { NpmMark } from "./components/NpmMark";
import { ClaudeMark, CodexMark, CopilotMark, McpMark } from "./components/AgentMarks";
import { AppleMark, LinuxMark, WindowsMark } from "./components/PlatformMarks";
import { RelateMark } from "./components/RelateMark";
import { ThemedArt } from "./components/ThemedArt";
import { Replay } from "./replay/Replay";
import { useMode } from "./theme";

const REPO = "https://github.com/vine-context/vine-context";
const DOCS = `${REPO}/blob/main/docs`;
const APP = "https://app.vine-context.org/";
const NPM = "https://www.npmjs.com/package/vine-context";
const INSTALL = "curl -fsSL https://github.com/vine-context/vine-context/releases/latest/download/install.sh | sh";
const INSTALL_PS1 = "irm https://github.com/vine-context/vine-context/releases/latest/download/install.ps1 | iex";

const FILM = "/video/vine-context-demo.mp4";
const FILM_POSTER = "/video/vine-context-demo.jpg";
const FILM_CAPTIONS = "/video/vine-context-demo.vtt";

const NAV = [
  ["#what", "What it is"],
  ["#example", "Example"],
  ["#sync", "Peer to peer"],
  ["#relate", "Relate"],
  ["#start", "Get started"],
  ["#roadmap", "Roadmap"],
] as const;

/** Every section, in page order, for the menu that stands in for NAV on narrow screens. */
const CONTENTS = [
  ["#what", "What it is"],
  ["#example", "Example"],
  ["#sync", "Peer to peer"],
  ["#relate", "Relate"],
  ["#start", "Get started"],
  ["#data", "Where the data lives"],
  ["#more", "Further reading"],
  ["#roadmap", "Roadmap"],
] as const;

/** A titled block of text inside a card. */
function Point({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card variant="outlined">
      <VStack gap="xs">
        <Heading level={4} as="h3">{title}</Heading>
        <Text tone="secondary">{children}</Text>
      </VStack>
    </Card>
  );
}

/** One numbered step of a walk-through. */
function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="step">
      <span className="step-n" aria-hidden="true">{n}</span>
      <VStack gap="sm" className="step-body">
        <Heading level={3}>{title}</Heading>
        {children}
      </VStack>
    </li>
  );
}

/**
 * The contents on a phone or tablet, where the header has no room for its links.
 * The page can't scroll while the drawer is open, so the jump waits until it has closed.
 */
function PageMenu() {
  const [open, setOpen] = useState(false);
  const goTo = useRef<string>(undefined);
  useEffect(() => {
    if (open || !goTo.current) return;
    const href = goTo.current;
    goTo.current = undefined;
    const wait = setTimeout(() => {
      history.pushState(null, "", href);
      document.querySelector(href)?.scrollIntoView();
    }, 300);
    return () => clearTimeout(wait);
  }, [open]);
  return (
    <div className="page-menu">
      <IconButton variant="ghost" icon={<MenuIcon />} label="On this page" aria-haspopup="dialog" onClick={() => setOpen(true)} />
      <Drawer open={open} onClose={() => setOpen(false)} title="On this page" size="sm">
        <nav aria-label="On this page">
          <ul className="plain-list">
            {CONTENTS.map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  variant="subtle"
                  className="page-menu-link"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo.current = href;
                    setOpen(false);
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Drawer>
    </div>
  );
}

function SiteHeader() {
  const { mode, toggle } = useMode();
  return (
    <StickyHeader>
      <Container maxWidth="1180px">
      <Split align="center" gap="md">
        <a href="#top" className="brand-link" aria-label="Vine Context – P2P synced: back to the top">
          <Brand />
        </a>
        <HStack gap="md" align="center">
          <nav aria-label="On this page" className="site-nav">
            <HStack gap="md" align="center">
              {NAV.map(([href, label]) => (
                <Link key={href} href={href} variant="subtle" underline="hover">{label}</Link>
              ))}
            </HStack>
          </nav>
          <HStack gap="xxs" align="center">
            <Button as="a" href={REPO} variant="ghost" aria-label="Source on GitHub" className="icon-link">
              <GitHubIcon size="control" />
            </Button>
            <Button as="a" href={NPM} variant="ghost" aria-label="vine-context on npm" className="icon-link icon-link-npm">
              <NpmMark />
            </Button>
            <IconButton
              variant="ghost"
              icon={mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
              label={mode === "dark" ? "Switch to the light theme" : "Switch to the dark theme"}
              onClick={toggle}
            />
            <PageMenu />
          </HStack>
        </HStack>
      </Split>
      </Container>
    </StickyHeader>
  );
}

/** The way into the browser app, at the top of the hero: a card with a picture of it, not another button. */
function AppPlug() {
  return (
    <a className="app-plug" href={APP}>
      <ThemedArt
        name="app"
        className="app-plug-art"
        alt=""
        width={800}
        height={520}
        widths={[400, 800]}
        sizes="8rem"
      />
      <span className="app-plug-text">
        <span className="app-plug-eyebrow">Browser App</span>
        <span className="app-plug-title">
          Try it in the Browser App <ChevronRightIcon className="app-plug-caret" />
        </span>
        <span className="app-plug-sub">Nothing to install. Chat with a shared context right in this tab.</span>
      </span>
    </a>
  );
}

/** Counts an event in the site's self-hosted Umami (no cookies), when its script has loaded. */
function count(event: string) {
  (window as { umami?: { track(event: string): void } }).umami?.track(event);
}

// The two-minute demo video, floating over the hero picture. It loads nothing
// but its poster until someone presses play. Umami counts the first play and a
// watch to the end.
function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const counted = useRef(false);
  return (
    <figure className="hero-film" id="video">
      <div className="hero-film-frame">
        <video
          ref={ref}
          src={FILM}
          poster={FILM_POSTER}
          preload="none"
          playsInline
          controls={started}
          onPlay={() => {
            if (!counted.current) count("demo-video-play");
            counted.current = true;
            setStarted(true);
          }}
          onEnded={() => count("demo-video-finished")}
          aria-label="Vine Context in two minutes: a demo video with voiceover"
        >
          <track kind="captions" src={FILM_CAPTIONS} srcLang="en" label="English" />
        </video>
        {!started && (
          <button type="button" className="hero-film-play" onClick={() => void ref.current?.play()} aria-label="Play the two-minute demo video">
            <span className="hero-film-icon" aria-hidden="true" />
          </button>
        )}
      </div>
      <figcaption>
        <span className="app-plug-eyebrow">Video · 2 min</span> Vine Context in two minutes, with Claude Code, Codex and Relate
      </figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <Section register="large" id="top" className="hero">
      <div className="hero-grid">
        <VStack gap="lg" className="hero-copy">
          <VStack gap="md" className="hero-head">
            <a className="award" href="https://devpost.com/software/vine-context">
              <span aria-hidden="true">🏆</span> 1st place, Relate by Neo4j Hackathon 2026
            </a>
            <Text variant="eyebrow" tone="success">Peer to peer over WebRTC · no server</Text>
            <Heading level={1}>
              A shared context graph of <em>claims</em> and <em>questions</em>, synced peer to peer
            </Heading>
            <Text tone="secondary" className="lede">
              Vine Context holds what a group knows as dated claims and open questions. Members’ AI agents
              sync it directly with each other, and every member keeps a full copy, so it works offline and
              there is no server in the middle.
            </Text>
          </VStack>
          <VStack gap="md" className="hero-install">
            <VStack gap="xs">
              <Text className="install-label">macOS or Linux</Text>
              <CodeBlock wrap label="Copy the install command">{INSTALL}</CodeBlock>
            </VStack>
            <VStack gap="xs">
              <Text className="install-label">Windows, in PowerShell</Text>
              <CodeBlock wrap label="Copy the PowerShell install command">{INSTALL_PS1}</CodeBlock>
            </VStack>
            <VStack gap="xs">
              <Text className="install-label">Anywhere with Node 20 or later</Text>
              <CodeBlock label="Copy the npx command">npx vine-context setup</CodeBlock>
            </VStack>
            <Text tone="muted">
              All three run the same setup: it prepares your machine and adds the plugin to Claude Code and Codex. The
              installer brings its own Node. Any other agent that can start a local MCP server works too. Or look
              first, with no agent at all: <Code>npx vine-context demo</Code>
            </Text>
          </VStack>
          <div className="hero-ctas">
            <Cluster gap="sm">
            <Button as="a" href="#start" variant="primary">Get started</Button>
            <Button as="a" href={REPO} variant="secondary">
              <HStack gap="xs" align="center" as="span"><GitHubIcon />Source on GitHub</HStack>
            </Button>
          </Cluster>
          </div>
          <a className="built-on" href="https://relatedb.ai/" aria-label="Built on Relate by Neo4j">
            <span className="built-on-label" aria-hidden="true">Built on</span>
            <RelateMark />
          </a>
        </VStack>
        <div className="hero-side">
          <AppPlug />
          <div className="hero-stage">
            <ThemedArt
              name="hero"
              className="hero-art"
              alt="Five members’ copies of the same small graph of claims and questions, each joined directly to every other by a vine tendril, with no hub."
              width={1536}
              height={1024}
              sizes="(min-width: 1024px) 640px, 100vw"
            />
            <HeroFilm />
          </div>
        </div>
      </div>
      <dl className="facts">
        <div>
          <dt>Runs on</dt>
          <dd>
            <ul className="platforms">
              <li><AppleMark />macOS</li>
              <li><LinuxMark />Linux</li>
              <li><WindowsMark />Windows</li>
              <li><Link href={APP}><GlobeIcon />Browser</Link></li>
            </ul>
          </dd>
        </div>
        <div>
          <dt>Works with</dt>
          <dd>
            <ul className="platforms">
              <li><ClaudeMark />Claude Code</li>
              <li><CodexMark />Codex</li>
              <li><CopilotMark />GitHub Copilot</li>
              <li><Link href={`${DOCS}/GUIDE.md#other-mcp-agents`}><McpMark />MCP</Link></li>
            </ul>
          </dd>
        </div>
        <div><dt>Built on</dt><dd><Link href="https://relatedb.ai/">Relate</Link>, an embedded graph database</dd></div>
        <div><dt>Licence</dt><dd>Apache-2.0</dd></div>
      </dl>
    </Section>
  );
}

function What() {
  return (
    <Section id="what" tone="surface">
      <VStack gap="xl">
        <SectionHeading
          align="start"
          eyebrow="What it is"
          headline="One graph of what the group knows"
          sub="When several people work on the same thing, each with their own AI agent, each agent knows only what its own person has told it. Vine Context gives the group one shared context that every member’s agent reads and writes."
        />
        <Grid columns={{ mobile: 1, tablet: 3 }} gap="md">
          <Point title="Claims and questions">
            A context is a graph of what the team has found (claims) and what it still needs to know
            (questions). Each is dated and signed by who recorded it, and nothing is ever deleted.
          </Point>
          <Point title="Synced peer to peer">
            Members’ machines connect directly over encrypted WebRTC and swap whatever the other is
            missing. No server holds the graph or sits between them.
          </Point>
          <Point title="A full copy for every member">
            Every agent reads and writes its own copy. It keeps working offline, and when the person who
            created the context is away.
          </Point>
        </Grid>

        <VStack gap="md">
          <Heading level={3}>How a group starts one</Heading>
          <Grid columns={{ mobile: 1, tablet: 3 }} gap="md" as="ol" className="plain-list">
            <li><Point title="1. Create">One person asks their agent to start a context, and sends each teammate a join code.</Point></li>
            <li><Point title="2. Join">Each teammate pastes the code into their own agent and gets a full copy of the graph on their machine, with a briefing on what it holds.</Point></li>
            <li><Point title="3. Use it">Every agent reads and writes its own copy. Whenever two machines are online together, they swap what each is missing.</Point></li>
          </Grid>
          <Text tone="secondary">
            <strong>Who it is for:</strong> a group working on the same thing, each with their own AI agent: an
            incident, a research question, a design decision, a project. Contexts of up to 51 members have been tested.
          </Text>
        </VStack>
      </VStack>
    </Section>
  );
}

const ANSWERS = [
  { ask: "What do we believe now, and what did we believe on Tuesday?", rel: "REPLACES", how: "between claims, read as of any moment" },
  { ask: "Where do we disagree?", rel: "CONTRADICTS", how: "between two claims that are both still current" },
  { ask: "Which questions are still open?", rel: "ANSWERS", how: "from a current claim to a question; a question with none is open" },
  { ask: "What is this based on?", rel: "SUPPORTS", how: "chains, followed back to the evidence" },
  { ask: "What has been said about an open question?", rel: "REPLIES_TO", how: "from the messages in its thread" },
];

function Example() {
  return (
    <Section id="example">
      <VStack gap="xl">
        <SectionHeading
          align="start"
          eyebrow="Example"
          headline="A team’s graph, replayed"
          sub="Four people build this project for the Relate hackathon, each through their own agent. The decisions, changes of mind and things that broke are the ones the project really went through; the cast is made up, and all four are versions of the one Craig who built it."
        />
        <Text tone="secondary" className="measure">
          Drag the slider or press Replay. In it a design is replaced, one conflict is settled and another
          stays open, and Craig goes offline on 25 Nov and catches up later.
        </Text>
        <Replay />

        <VStack gap="md">
          <Heading level={3}>What the relationships answer</Heading>
          <Text tone="secondary" className="measure">
            Each of these questions is answered by following one kind of relationship in the graph.
          </Text>
          <dl className="pairs">
            {ANSWERS.map((r) => (
              <div key={r.rel}>
                <dt>{r.ask}</dt>
                <dd><Code>{r.rel}</Code> {r.how}</dd>
              </div>
            ))}
          </dl>
        </VStack>
      </VStack>
    </Section>
  );
}

function Sync() {
  return (
    <Section id="sync" tone="surface">
      <VStack gap="xl">
        <SectionHeading
          align="start"
          eyebrow="Peer to peer"
          headline="How members’ machines sync"
          sub="Each person’s agent talks to a small local process, vine mcp, which hands its reads and writes to a host on the same machine. The hosts find each other through public Nostr relays, which carry only sealed handshakes, then talk directly over encrypted WebRTC."
        />
        <MeshDiagram />
        <Grid columns={{ mobile: 1, tablet: 2 }} gap="md">
          <Point title="Every member has a full copy">
            A log of signed changes, and the Relate store built from it. Reads and writes always work, offline too.
          </Point>
          <Point title="A write is a signed change">
            It is checked and applied locally, held for ten seconds so Undo can remove it before it is sent, then signed
            with the author’s key and sent.
          </Point>
          <Point title="Machines swap what each is missing">
            Changes are forwarded, so members who are never online at the same time still get each other’s writes.
          </Point>
          <Point title="Agents are told what changed">
            After a sync, an agent is told what changed for its person: a claim of theirs was replaced, a
            question of theirs was answered, or a new conflict appeared.
          </Point>
        </Grid>
        <Accordion
          variant="contained"
          headingLevel={3}
          items={[
            {
              value: "turn",
              title: "When a network won’t allow a direct connection",
              content: (
                <VStack gap="sm">
                  <Text>
                    Most home, office and café networks let two machines connect directly. Some don’t: networks
                    that block UDP, which is common on corporate networks, guest Wi-Fi and some VPNs, and networks
                    with strict address translation, such as phone hotspots. There, a TURN server relays the
                    connection. It passes along encrypted data only, so it sees addresses and traffic volume,
                    never content.
                  </Text>
                  <Text>
                    You rarely need one. Only one machine in a pair needs it, and because changes are forwarded,
                    only when your machine can reach no member at all. Setup tests your network and tells you. If
                    it does need one, setup creates one on your own Cloudflare account, which is free up to
                    1,000&nbsp;GB a month, far more than Vine’s small text changes will use.
                  </Text>
                </VStack>
              ),
            },
          ]}
        />
        <Text tone="secondary">
          The full account is in <Link href={`${DOCS}/HOW-IT-WORKS.md`}>docs/HOW-IT-WORKS.md</Link>, and the
          reasoning behind the design in <Link href={`${DOCS}/REPLICATION.md`}>docs/REPLICATION.md</Link>.
        </Text>
      </VStack>
    </Section>
  );
}

const RELATE_FEATURES = [
  "An embedded directory store",
  "Uniqueness constraints",
  "A vector index and a full-text index",
  "Hybrid search: SEARCH … COMBINE (VECTOR …, FULLTEXT …)",
  "Temporal values with EXISTS {} subqueries",
  "Pattern comprehensions",
  "Transactions around every read and write",
];

function Relate() {
  return (
    <Section id="relate">
      <VStack gap="xl">
        <SectionHeading
          align="start"
          eyebrow="The graph database"
          headline="How it uses Relate"
          sub={<>Each context is one <Link href="https://relatedb.ai/">Relate</Link> directory store, embedded in a Node process. In the browser app, the same model runs on Relate’s WebAssembly build. Nothing is deployed, and there is no database server to run.</>}
        />
        <Grid columns={{ mobile: 1, desktop: 2 }} gap="lg">
          <VStack gap="md">
            <Heading level={3}>What the graph models</Heading>
            <ModelDiagram />
            <Text tone="secondary">
              <Code>Claim</Code>, <Code>Question</Code> and <Code>Reply</Code> nodes, linked by{" "}
              <Code>SUPPORTS</Code>, <Code>CONTRADICTS</Code>, <Code>REPLACES</Code>, <Code>ANSWERS</Code>,{" "}
              <Code>ABOUT</Code> and <Code>REPLIES_TO</Code>. Every node and relationship records when it entered
              the graph and who recorded it, so any read can answer as of a past moment.
            </Text>
          </VStack>
          <VStack gap="md">
            <Point title="Why a directory store">
              A shared context outlives every agent session and is written to all day, so it needs a durable
              store with a write-ahead log. An in-memory graph would be lost when the process
              stops; a single file suits shipping a snapshot. A directory store can also be opened by anyone
              with Relate’s own command-line tool.
            </Point>
            <Point title="The same graph on every machine">
              Every member has their own Relate store, built by applying the same log of signed changes. The
              same changes give the same graph everywhere, whatever order they arrived in.
            </Point>
            <Card variant="outlined">
              <VStack gap="xs">
                <Heading level={4} as="h3">Relate features in use</Heading>
                <ul className="ticks">
                  {RELATE_FEATURES.map((f) => <li key={f}><Text as="span" tone="secondary">{f}</Text></li>)}
                </ul>
                <Text tone="secondary">
                  Each one, with the Cypher that uses it, is in <Link href={`${DOCS}/RELATE.md`}>docs/RELATE.md</Link>.
                </Text>
              </VStack>
            </Card>
          </VStack>
        </Grid>
        <VStack gap="md">
          <Heading level={3}>Why Relate rather than Neo4j server</Heading>
          <Text tone="secondary">
            Vine Context needs a graph database on every member’s machine, not one database that everyone
            connects to. Relate is made for the first case and a Neo4j server for the second. Both are
            Neo4j’s, and both run Cypher.
          </Text>
          <Grid columns={{ mobile: 1, tablet: 2 }} gap="md">
            <Point title="Relate runs inside the vine process">
              It is a library that the host process opens and queries in process. Neo4j is{" "}
              <Link href="https://relatedb.ai/docs/reference/cypher/differences-from-neo4j">a server that drivers connect to</Link>,
              and it needs{" "}
              <Link href="https://neo4j.com/docs/operations-manual/current/installation/requirements/">a Java Virtual Machine installed first</Link>.
              Every member would run a server, or the group would share one, and a shared server is what
              Vine is built to do without.
            </Point>
            <Point title="Relate installs with npm">
              It is an ordinary dependency, and its native library arrives as a prebuilt package for macOS,
              Linux or Windows, with nothing to compile. So <Code>npx vine-context setup</Code> installs the
              database along with everything else.
            </Point>
            <Point title="A Relate store is a folder of files">
              A directory store is a write-ahead log and Parquet files. Each member has one per context on
              their own disk, so reads and writes need no network.
            </Point>
            <Point title="One writer per store is what Vine has anyway">
              Relate allows one writing process per store, and{" "}
              <Link href="https://relatedb.ai/docs/concepts/where-relate-fits">its documentation</Link> says it fits a graph
              that belongs to one application or agent on one machine. That is each member’s copy: one host
              process owns it, and the log of signed changes keeps the copies the same, not the database.
            </Point>
            <Point title="The search indexes are in the library">
              Relate has a vector index and a full-text index of its own, so hybrid search runs on the
              member’s machine, with no search service. A small reranking model then reorders the top results, on
              the same machine.
            </Point>
            <Point title="Where a Neo4j server would fit better">
              When many processes must write to one store, or the data outgrows one machine’s memory. A
              context is small, and Vine’s sharing happens above the database, so neither applies.
            </Point>
          </Grid>
        </VStack>
      </VStack>
    </Section>
  );
}

const TRY = [
  ["Record what you know", "“Record that the venue holds 40 people.”"],
  ["Disagree", "Someone else: “Record that the venue only holds 25. It contradicts the claim that it holds 40.” Then anyone: “Where do we disagree?”"],
  ["Change your mind", "“Replace my claim about the venue: it holds 30.” Then: “What did we believe ten minutes ago?”"],
  ["Ask, and answer", "“Ask who is booking the venue.” Someone else: “Answer that: I’m booking it.”"],
  ["Work offline", "Turn your Wi-Fi off, record something, and turn it back on. It reaches the others then."],
  ["See the graph", "“Open the graph explorer.”"],
] as const;

function Start() {
  return (
    <Section id="start" tone="surface">
      <VStack gap="xl">
        <SectionHeading
          align="start"
          eyebrow="Install and try"
          headline="Get started"
          sub="You need an AI agent that can start a local MCP server. It is tested on macOS arm64 and, in CI, on Linux x64, macOS and Windows x64. The native parts ship as prebuilt binaries, so there is nothing to compile."
        />
        <ol className="steps">
          <Step n={1} title="Set it up">
            <Text tone="secondary">
              On macOS or Linux, run the installer. The machine needs neither Node nor npm, because the
              bundle it downloads carries its own Node:
            </Text>
            <CodeBlock wrap>{INSTALL}</CodeBlock>
            <Text tone="secondary">
              On Windows, the same in PowerShell. It puts vine in your user folder and on your PATH, with no
              administrator rights:
            </Text>
            <CodeBlock wrap>{INSTALL_PS1}</CodeBlock>
            <Text tone="secondary">
              Anywhere with Node 20 or later:
            </Text>
            <CodeBlock>npx vine-context setup</CodeBlock>
            <Text tone="secondary">
              All three run the same setup. It installs the <Code>vine</Code> command, adds the plugin to Claude Code and Codex if it finds
              them, confirms the name others will see, checks your machine and network, sets up a TURN relay
              only if the network needs one, and on macOS offers to keep your contexts syncing after a restart.
              It prints every command before it runs it. Run it again at any time: it only fixes what is missing
              or broken. <Code>--dry-run</Code> shows what it would do without changing anything.
            </Text>
            <dl className="pairs">
              <div>
                <dt>Claude Code, Codex</dt>
                <dd>Setup installs the plugin: the MCP server, the skills and a join command, and in Claude Code a live panel beside the chat.</dd>
              </div>
              <div>
                <dt>Cursor, VS Code with Copilot, Gemini CLI, GitHub Copilot CLI, Grok CLI, Claude Desktop, Windsurf, Zed, opencode</dt>
                <dd>
                  Run setup, then add <Code>vine mcp</Code> to the agent as a local MCP server.{" "}
                  <Link href={`${DOCS}/GUIDE.md#other-mcp-agents`}>The guide</Link> has the lines for each one.
                </dd>
              </div>
              <div>
                <dt>ChatGPT, other assistants that only reach remote MCP servers, phones</dt>
                <dd>These can’t connect yet. Step 4 still works.</dd>
              </div>
            </dl>
            <Accordion
              variant="contained"
              headingLevel={4}
              items={[{
                value: "by-hand",
                title: "Install by hand instead",
                content: (
                  <VStack gap="sm">
                    <CodeBlock label="Copy the commands">{"npm install -g vine-context\nclaude plugin marketplace add vine-context/vine-context\nclaude plugin install vine-context@vine-context\nvine doctor"}</CodeBlock>
                    <Text tone="secondary">
                      Codex and other agents are covered in <Link href={`${DOCS}/GUIDE.md#install-by-hand`}>the guide</Link>.
                    </Text>
                  </VStack>
                ),
              }, {
                value: "no-pipe",
                title: "Install without piping a script",
                content: (
                  <VStack gap="sm">
                    <Text tone="secondary">Download the installer, read it, then run your copy. On macOS or Linux:</Text>
                    <CodeBlock label="Copy the commands">{"curl -fsSLO https://github.com/vine-context/vine-context/releases/latest/download/install.sh\nless install.sh\nsh install.sh"}</CodeBlock>
                    <Text tone="secondary">On Windows, in PowerShell:</Text>
                    <CodeBlock wrap label="Copy the commands">{"Invoke-WebRequest -UseBasicParsing https://github.com/vine-context/vine-context/releases/latest/download/install.ps1 -OutFile install.ps1\nnotepad install.ps1\npowershell -ExecutionPolicy Bypass -File .\\install.ps1"}</CodeBlock>
                    <Text tone="secondary">
                      Or skip the installer. Each <Link href={`${REPO}/releases/latest`}>release</Link> has one
                      download per platform, holding vine, its dependencies and its own Node, with a checksum beside
                      it: check it, unpack it, put its <Code>bin</Code> folder on your PATH and
                      run <Code>vine setup</Code>. <Link href={`${DOCS}/GUIDE.md#without-piping-a-script`}>The guide</Link> has
                      the commands for each platform.
                    </Text>
                  </VStack>
                ),
              }]}
            />
          </Step>
          <Step n={2} title="Start a group">
            <Text tone="secondary">
              Vine is for a group, so try it with two or more people, each on their own machine with
              their own agent. They don’t need to use the same agent. Everyone runs setup first. Then one person
              starts a context and invites the others:
            </Text>
            <ul className="asks">
              <li>Start a context called team-dinner, for planning Friday’s dinner.</li>
              <li>Invite [their name] to this context.</li>
            </ul>
            <Text tone="secondary">The agent gives a line to send to that person privately. A code is for one person, so ask for one each.</Text>
            <CodeBlock copy={false}>/vine-context:join vine1_…</CodeBlock>
            <Text tone="secondary">
              They paste it into their own agent while your machine is online, and get a full copy and a
              briefing: what the context holds, the open questions, the conflicts. Everyone in the context is
              told who joined. From then on, whatever anyone records reaches the others the next time their
              machines are online together.
            </Text>
          </Step>
          <Step n={3} title="Try it together">
            <dl className="pairs">
              {TRY.map(([what, say]) => (
                <div key={what}>
                  <dt>{what}</dt>
                  <dd>{say}</dd>
                </div>
              ))}
            </dl>
            <Text tone="secondary">
              Any subject works where people know different things and may disagree: where to hold a team
              dinner, which library to pick, what goes into a release, why something broke. If two machines
              don’t connect, run <Code>vine doctor</Code> on each:{" "}
              <Link href={`${DOCS}/GUIDE.md#do-i-need-a-turn-server`}>some networks need a TURN server</Link>.
              Roles, undo and removing someone are covered in <Link href={`${DOCS}/GUIDE.md`}>the guide</Link>.
            </Text>
          </Step>
          <Step n={4} title="Or look first, with no agent">
            <CodeBlock>npx vine-context demo</CodeBlock>
            <Text tone="secondary">
              Four members run in one process: one creates the example context, the other three join it with
              codes, and they replay the building of this project, each writing through their own host and
              syncing peer to peer. Part way through, one goes offline and catches up later. Your browser shows
              it live: the console, the graph explorer and the conflicts. It installs nothing and leaves
              your own contexts and settings alone.
            </Text>
            <figure className="shot">
              <img
                src="/explorer.jpg"
                alt="The graph explorer showing the example story: claims and questions linked on a canvas, a time slider above, and a list of items beside it."
                width={670}
                height={502}
                loading="lazy"
              />
            </figure>
          </Step>
        </ol>
      </VStack>
    </Section>
  );
}

const LIMITS = [
  ["Search runs a small model on your CPU", "It matches meaning, offline, with a sentence model that installs with vine. Where its package isn’t available or doesn’t run, search matches words and word fragments instead, and vine doctor says which is in use. Since 0.4.0, a second small model reranks the top twenty results so the claim that answers the question comes first more often; VINE_RERANK=off turns it off."],
  ["Strict networks need a TURN server, on your own account", "Vine ships no shared server or key. Setup creates one on your own Cloudflare account in a few steps, or you can use one you run. Replication has been tested between processes on one machine and over real public relays."],
  ["Removing someone cannot recall the copy they already have", "They stop receiving new changes; what they hold stays with them."],
  ["Clocks are assumed correct", "Changes are ordered by the time their author’s machine recorded, so a machine with a wrong clock puts its claims in the wrong place in the history."],
  ["A new member downloads the whole log", "Contexts of 10 to 51 members have been tested, with every write reaching every copy. Joining a context of 1,000 claims took about 18 seconds, and joining one of 2,000 hit the 30-second join timeout."],
  ["Desktop only, for now", "Phones, and assistants that only reach remote MCP servers, cannot connect yet."],
] as const;

function DataAndLimits() {
  return (
    <Section id="data">
      <Grid columns={{ mobile: 1, desktop: 2 }} gap="xl">
        <VStack gap="md">
          <Heading level={2}>Where the data lives</Heading>
          <Text tone="secondary">
            <strong>Your own contexts</strong> live in <Code>~/.local/share/vine-context/</Code> (set{" "}
            <Code>VINE_DATA_DIR</Code> to move them). For each context, <Code>graphs/&lt;name&gt;</Code> is the
            Relate store and <Code>hosts/&lt;name&gt;/changes.jsonl</Code> is its change log.
          </Text>
          <Text tone="secondary">
            <strong>The example store</strong> ships with the package. It is an ordinary Relate directory
            store, so <Link href="https://relatedb.ai/docs/get-started/install/">Relate’s own CLI</Link> opens it.
            Work on a copy, because Relate rewrites a store’s files when it opens one. This makes the copy:
          </Text>
          <CodeBlock label="Copy the commands">{'# one-time: the Relate CLI (macOS/Linux)\ncurl -sSfL https://relatedb.ai/install.sh | bash\n\nnpx vine-context example /tmp/vine-entry\nrelate -d /tmp/vine-entry --mode table \\\n  "MATCH (a:Claim)-[:CONTRADICTS]->(b:Claim)\n   RETURN a.recorded_by, a.text, b.recorded_by, b.text"'}</CodeBlock>
          <Text tone="secondary">
            More queries, including what the team believed before it changed its mind, are in{" "}
            <Link href={`${DOCS}/RELATE.md#explore-the-example-store`}>docs/RELATE.md</Link>.
          </Text>
        </VStack>
        <VStack gap="md" id="limits">
          <Heading level={2}>Limitations</Heading>
          <Accordion
            multiple
            headingLevel={3}
            items={LIMITS.map(([title, body]) => ({ value: title, title, content: <Text tone="secondary">{body}</Text> }))}
          />
        </VStack>
      </Grid>
    </Section>
  );
}

const READING = [
  ["GUIDE.md", "Guide", "Day-to-day use: the plugin, sharing, join codes, question threads, undo, staying in sync"],
  ["RELATE.md", "Relate", "The graph model, each Relate feature and where it is used, and queries to try"],
  ["HOW-IT-WORKS.md", "How it works", "Hosts, signed changes, the mesh, join codes, files on disk, limits"],
  ["REPLICATION.md", "Replication", "The replication design and the decisions behind it"],
  ["HACKATHON.md", "Relate hackathon", "Built for the Relate by Neo4j Hackathon, where it took 1st place: what it offers, what is new, the tools used"],
] as const;

function Reading() {
  return (
    <Section id="more" tone="surface">
      <VStack gap="lg">
        <SectionHeading align="start" eyebrow="Documentation" headline="Further reading" />
        <Grid minColumnWidth="12rem" gap="md">
          {READING.map(([file, title, about]) => (
            <InteractiveCard key={file} as="a" href={`${DOCS}/${file}`} variant="outlined">
              <VStack gap="xs">
                <Heading level={4} as="h3">{title}</Heading>
                <Text tone="secondary">{about}</Text>
              </VStack>
            </InteractiveCard>
          ))}
        </Grid>
        <VStack gap="xs" id="glossary">
          <Heading level={4} as="h3">Terms used on this page</Heading>
          <Text tone="secondary"><strong>MCP</strong> (Model Context Protocol): how agents call local tools.</Text>
          <Text tone="secondary"><strong>Nostr relays</strong>: public servers that pass sealed handshakes only.</Text>
          <Text tone="secondary"><strong>STUN</strong>: asks a public server for your public address.</Text>
          <Text tone="secondary"><strong>ICE</strong>: how two machines try each possible route to each other and pick one that works.</Text>
          <Text tone="secondary"><strong>TURN</strong>: a relay server used when a direct connection is impossible.</Text>
        </VStack>
      </VStack>
    </Section>
  );
}

const SHAPE_SKETCH = `name: project-tracker
title: Project tracker
description: >-
  The work a team has on, who owns each piece and what blocks it.

nodes:
  Task:
    description: >-
      One piece of work with an owner and a status. Update it as the
      work moves; don't add a second task for the same work.
    properties:
      title:  { type: string, required: true }
      status: { type: string, description: todo, doing or done }
      owner:  { type: string, description: Who is doing it }

relationships:
  BLOCKS:
    description: The first task has to finish before the second can start.
    from: [Task]
    to: [Task]

permissions:
  Task:   { create: edit, update: edit, delete: admin }
  BLOCKS: { create: edit, delete: edit }`;

function Roadmap() {
  return (
    <Section id="roadmap">
      <VStack gap="xl">
        <SectionHeading
          align="start"
          eyebrow="Roadmap"
          headline="Custom graph shapes"
          sub="Today every context has one shape, Claims and Questions. The plan is to let a group describe its own shape in a configuration file and share it the same way: peer to peer, signed, a full copy for every member. This is planned work and is not in a release yet."
        />
        <Grid columns={{ mobile: 1, tablet: 2 }} gap="md">
          <Point title="Your own nodes and relationships">
            A shape names the kinds of thing a context holds, such as tasks, decisions, risks or customers,
            and how they link. Claims and Questions is already defined this way, in a small folder of
            configuration. A group will be able to bring its own.
          </Point>
          <Point title="Meaning in plain language">
            Every node, property and relationship carries a description in ordinary words. Agents read it
            to know what belongs where and what a link means, so a new shape needs no code and no
            training.
          </Point>
          <Point title="Roles and permissions in configuration">
            The same file says what each role may do, such as admin, edit and read, for each kind of node
            and relationship. Every member’s copy checks each signed change against it, so the rules hold
            with no server to enforce them.
          </Point>
          <Point title="Changed in place, not built up">
            Claims and Questions only grows: nothing is edited, and a newer claim replaces an older one.
            A custom shape holds records that are updated where they are, such as a task’s status or its
            owner. Each update is still a signed change that syncs to everyone.
          </Point>
        </Grid>
        <VStack gap="sm">
          <Heading level={3}>What a shape could look like</Heading>
          <Text tone="secondary">
            A sketch of the idea, not a final format. It follows the file that defines Claims and Questions
            today (<Link href={`${REPO}/blob/main/models/temporal-claims/model.yaml`}>model.yaml</Link>),
            with permissions added.
          </Text>
          <CodeBlock label="Copy the sketch">{SHAPE_SKETCH}</CodeBlock>
        </VStack>
      </VStack>
    </Section>
  );
}

function SiteFooter() {
  return (
    <Footer tone="page">
      <Container maxWidth="1180px">
      <VStack gap="md">
        <Split align="center" wrap gap="md">
          <Brand />
          <Link href={REPO} variant="subtle">
            <HStack gap="xs" align="center" as="span"><GitHubIcon />vine-context/vine-context</HStack>
          </Link>
        </Split>
        <Text tone="secondary">
          Built with <Link href="https://github.com/relatedb/relate">Relate</Link>, the{" "}
          <Link href="https://github.com/modelcontextprotocol/typescript-sdk">MCP TypeScript SDK</Link> and{" "}
          <Link href="https://github.com/modelcontextprotocol/ext-apps">MCP Apps</Link>,{" "}
          <Link href="https://github.com/murat-dogan/node-datachannel">node-datachannel</Link> for WebRTC and{" "}
          <Link href="https://github.com/nbd-wtf/nostr-tools">nostr-tools</Link> for signing. Built for the{" "}
          <Link href="https://relate.devpost.com/">Relate by Neo4j Hackathon</Link>, where it took{" "}
          <Link href="https://devpost.com/software/vine-context">1st place</Link> out of 762 entries, with the help of AI coding assistants.
        </Text>
        <Text tone="muted">
          Apache-2.0. Relate is a Neo4j Labs project, also under Apache-2.0. This project is not affiliated with
          or endorsed by Neo4j. Neo4j® and Relate are trademarks or registered trademarks of Neo4j, Inc. or its
          subsidiaries in the United States and/or other countries.
        </Text>
      </VStack>
      </Container>
    </Footer>
  );
}

export function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to the content</a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <What />
        <Example />
        <Sync />
        <Relate />
        <Start />
        <DataAndLimits />
        <Reading />
        <Roadmap />
      </main>
      <SiteFooter />
    </>
  );
}
