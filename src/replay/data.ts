// The example story the replay shows: four people building Vine Context for the
// Relate hackathon, 15 to 25 Nov 2026. Made by scripts/site-replay.ts in the
// vine-context repo, from src/demo/scenario.ts. Don't edit by hand.

export type Kind = "claim" | "question" | "reply";
export type Rel = "supports" | "contradicts" | "replaces" | "answers" | "about" | "replies to";

export interface Item {
  id: string;
  kind: Kind;
  who: string;
  /** Index into MOMENTS of when it was recorded. */
  at: number;
  x: number;
  y: number;
  label: string[];
  text: string;
  /** Index into MOMENTS of when it was withdrawn. */
  ended?: number;
}

export interface Link {
  from: string;
  to: string;
  rel: Rel;
  at: number;
  bend?: number;
}

export const MOMENTS: string[] = ["Sun 15 Nov, 09:00","Sun 15 Nov, 09:10","Sun 15 Nov, 09:40","Sun 15 Nov, 10:30","Sun 15 Nov, 14:10","Mon 16 Nov, 09:30","Mon 16 Nov, 11:15","Mon 16 Nov, 15:00","Mon 16 Nov, 16:20","Tue 17 Nov, 09:00","Tue 17 Nov, 09:25","Tue 17 Nov, 11:00","Tue 17 Nov, 11:40","Tue 17 Nov, 16:00","Sat 21 Nov, 10:00","Sun 22 Nov, 10:30","Mon 23 Nov, 09:00","Mon 23 Nov, 09:10","Tue 24 Nov, 17:30","Wed 25 Nov, 08:00","Wed 25 Nov, 08:20","Wed 25 Nov, 09:00","Wed 25 Nov, 09:40","Wed 25 Nov, 10:15","Wed 25 Nov, 10:34","Wed 25 Nov, 11:00","Wed 25 Nov, 12:30","Wed 25 Nov, 12:40","Wed 25 Nov, 12:50","Wed 25 Nov, 15:00","Wed 25 Nov, 16:00","Wed 25 Nov, 18:10","Wed 25 Nov, 18:40","Wed 25 Nov, 18:50","Wed 25 Nov, 18:55","Wed 25 Nov, 19:00"];

export const ITEMS: Item[] = [
  {"id":"deadline","kind":"claim","who":"Craig","at":0,"x":105,"y":260,"label":["Entries close Fri 11 Dec;","judges must run it unaided"],"text":"Entries for the Relate hackathon close on Fri 11 Dec 2026 at 6:00 PM PST, and judges must be able to clone ours, run it and see the graph without asking us anything"},
  {"id":"weights","kind":"claim","who":"Craig","at":1,"x":105,"y":460,"label":["Judging is out of 100;","connected context is 30"],"text":"Judging is out of 100: creativity 10, Relate and connected context 30, functionality 25, usefulness 20, documentation 15"},
  {"id":"howShare","kind":"question","who":"Craig","at":2,"x":535,"y":60,"label":["How do agents share one","single-writer Relate graph?"],"text":"How do several people's agents share one Relate graph, when a Relate store takes one writer at a time?"},
  {"id":"oneHost","kind":"claim","who":"Craigosaurus Rex","at":3,"x":535,"y":160,"label":["One machine hosts the","graph and is its only writer"],"text":"One machine hosts the graph and is its only writer; everyone else's agent sends its tool calls to that host over WebRTC. One writer means no merge rules and no CRDT"},
  {"id":"nostr","kind":"claim","who":"Craiginator","at":4,"x":535,"y":660,"label":["Machines meet through Nostr","relays that see ciphertext"],"text":"Machines find each other through public Nostr relays, using ephemeral events sealed with a key made from the group's secret, so a relay only ever sees ciphertext"},
  {"id":"oneLink","kind":"claim","who":"Craigosaurus Rex","at":5,"x":750,"y":260,"label":["Joining: one reusable link,","then a fingerprint check"],"text":"Joining uses one reusable link for the whole group, and the host approves each joiner after the two compare key fingerprints"},
  {"id":"joinCodes","kind":"claim","who":"Craig","at":6,"x":750,"y":160,"label":["A join code is for one","person; no fingerprint check"],"text":"A join code is for one person: the first install to use it is let in and the code is bound to its key. The approval step and fingerprint check are gone, because people compared fingerprints over the same channel the code came through"},
  {"id":"hash","kind":"claim","who":"Craiginator","at":7,"x":965,"y":60,"label":["Search uses hash-256,","to keep the install small"],"text":"Search uses the offline hash-256 embedder: a real sentence model would add about 100 MB and a download on first run, which works against 'clone, run, see it'"},
  {"id":"packs","kind":"claim","who":"Craigosaurus Rex","at":8,"x":750,"y":560,"label":["A team can install its","own model packs"],"text":"A team can install its own model pack, such as a decision log, beside Claims and Questions","ended":13},
  {"id":"hostAway","kind":"question","who":"Craigslist","at":9,"x":535,"y":360,"label":["What if the host's","laptop is shut?"],"text":"What happens to everyone else when the host's laptop is shut?"},
  {"id":"reply:hostAway","kind":"reply","who":"Craigosaurus Rex","at":10,"x":535,"y":460,"label":["They wait. It has worked","for 66 million years"],"text":"They wait for the host. One writer, one authority: it has worked for 66 million years."},
  {"id":"replicated","kind":"claim","who":"Craig","at":11,"x":535,"y":260,"label":["Every member keeps a full","copy, synced peer to peer"],"text":"Every member keeps a full copy of the graph, built from a log of signed changes, and online members swap what each is missing over a WebRTC mesh. It works offline, and while the person who created it is away"},
  {"id":"fixedKinds","kind":"claim","who":"Craiginator","at":12,"x":750,"y":360,"label":["A few fixed kinds of change,","so no merge rules"],"text":"With one fixed model, every change is one of a few fixed kinds (a claim, a question, a reply, a link, a withdrawal), so copies need no merge rules and there is still no CRDT"},
  {"id":"rename","kind":"claim","who":"Craig","at":14,"x":750,"y":660,"label":["It is now Vine Context;","codes start vine1_"],"text":"The project is called Vine Context (it was p2p-context-graph): the package is vine-context, the command is vine, and join codes start vine1_"},
  {"id":"optIn","kind":"claim","who":"Craiginator","at":15,"x":965,"y":160,"label":["A semantic embedder","can be switched on"],"text":"A semantic embedder (bge-small, run on the CPU by a Rust addon) can be switched on; hash-256 stays the default and the fallback"},
  {"id":"equal","kind":"claim","who":"Craigslist","at":16,"x":105,"y":560,"label":["The rules say five criteria,","weighted equally"],"text":"The official rules list five criteria weighted equally: creativity, usefulness, completeness, clarity, and effective use of connected context"},
  {"id":"whichWeights","kind":"question","who":"Craigslist","at":17,"x":105,"y":660,"label":["Which judging","weights hold?"],"text":"Which judging weights hold: the 100 points on the overview page, or the equal weights in the rules?"},
  {"id":"oneCommand","kind":"question","who":"Craig","at":18,"x":320,"y":460,"label":["Can a judge install it","with one command today?"],"text":"Can a judge install it with one command today?"},
  {"id":"whyNoCi","kind":"question","who":"Craig","at":20,"x":320,"y":360,"label":["Why did CI never start","on pull request 33?"],"text":"Why did CI never start on pull request 33?"},
  {"id":"payment","kind":"claim","who":"Craiginator","at":21,"x":320,"y":60,"label":["CI is blocked because","a payment failed"],"text":"GitHub Actions won't start on the repo because a payment failed"},
  {"id":"budget","kind":"claim","who":"Craigslist","at":22,"x":320,"y":260,"label":["No payment failed: the free","CI allowance is used up"],"text":"No payment failed: the free plan's included Actions compute for the month is used up, and the spending budget is $0"},
  {"id":"public","kind":"claim","who":"Craiginator","at":23,"x":320,"y":160,"label":["Repo made public; CI green","on three systems"],"text":"The repo was made public on 25 Nov, since hosted runners are free for public repos, and CI then passed on Ubuntu, macOS and Windows"},
  {"id":"placeholder","kind":"claim","who":"Craigslist","at":24,"x":320,"y":560,"label":["npm has only a","0.0.1 placeholder"],"text":"npm has only a 0.0.1 placeholder for vine-context, so the README's `npx vine-context setup` gives a judge nothing that works"},
  {"id":"semantic","kind":"claim","who":"Craiginator","at":25,"x":965,"y":260,"label":["Semantic search is","the default"],"text":"The semantic embedder is the default: bge-small when its package is installed and runs on this machine, else hash-256, and `vine doctor` says which"},
  {"id":"published","kind":"claim","who":"Craiginator","at":28,"x":320,"y":660,"label":["0.1.0 is on npm;","vine doctor passes"],"text":"vine-context 0.1.0 is on npm: installed into an empty folder it brings the embedder package for the machine, and `vine doctor` passes every check"},
  {"id":"copyFirst","kind":"claim","who":"Craigslist","at":29,"x":105,"y":360,"label":["Query a copy: relate","rewrites a store's files"],"text":"Running the relate command on a store rewrites the store's files, so the README tells judges to query a copy of the example"},
  {"id":"party","kind":"claim","who":"Craigosaurus Rex","at":30,"x":965,"y":460,"label":["The example story is the","office Christmas party"],"text":"The example story is three colleagues planning the office Christmas party"},
  {"id":"field","kind":"claim","who":"Craig","at":31,"x":965,"y":660,"label":["83 entries; none syncs","peer to peer"],"text":"On 25 Nov the hackathon gallery had 83 entries. About 16 are shared or lasting memory for agents, and none of them syncs peer to peer between machines"},
  {"id":"us","kind":"claim","who":"Craig","at":32,"x":965,"y":560,"label":["The example story","is this one"],"text":"The example story is this one: the team building Vine Context, with every decision taken from the real build"},
  {"id":"video","kind":"question","who":"Craig","at":33,"x":105,"y":160,"label":["Who records the","demo video?"],"text":"Who records the two-minute demo video?"},
  {"id":"reply:video","kind":"reply","who":"Craigosaurus Rex","at":34,"x":105,"y":60,"label":["Not me. My arms don't","reach the keyboard"],"text":"Not me. My arms don't reach the keyboard."},
  {"id":"devices","kind":"question","who":"Craiginator","at":35,"x":750,"y":60,"label":["Do one person's two","machines count as one?"],"text":"Should one person's two machines count as one member? Today each install has its own key, so they show as two"},
];

export const LINKS: Link[] = [
  {"from":"oneHost","to":"howShare","rel":"answers","at":3},
  {"from":"joinCodes","to":"oneLink","rel":"replaces","at":6},
  {"from":"hostAway","to":"oneHost","rel":"about","at":9,"bend":-1.4},
  {"from":"reply:hostAway","to":"hostAway","rel":"replies to","at":10},
  {"from":"replicated","to":"oneHost","rel":"replaces","at":11},
  {"from":"replicated","to":"hostAway","rel":"answers","at":11},
  {"from":"replicated","to":"howShare","rel":"answers","at":11,"bend":1.4},
  {"from":"fixedKinds","to":"replicated","rel":"supports","at":12},
  {"from":"optIn","to":"hash","rel":"replaces","at":15},
  {"from":"equal","to":"weights","rel":"contradicts","at":16},
  {"from":"whichWeights","to":"weights","rel":"about","at":17,"bend":-1.4},
  {"from":"whichWeights","to":"equal","rel":"about","at":17},
  {"from":"oneCommand","to":"deadline","rel":"about","at":18},
  {"from":"budget","to":"payment","rel":"contradicts","at":22,"bend":-1.4},
  {"from":"public","to":"budget","rel":"supports","at":23},
  {"from":"public","to":"payment","rel":"replaces","at":23},
  {"from":"placeholder","to":"oneCommand","rel":"answers","at":24},
  {"from":"semantic","to":"optIn","rel":"replaces","at":25},
  {"from":"budget","to":"whyNoCi","rel":"answers","at":27},
  {"from":"published","to":"placeholder","rel":"replaces","at":28},
  {"from":"published","to":"oneCommand","rel":"answers","at":28,"bend":-1.4},
  {"from":"copyFirst","to":"deadline","rel":"supports","at":29},
  {"from":"us","to":"field","rel":"supports","at":32},
  {"from":"us","to":"party","rel":"replaces","at":32},
  {"from":"video","to":"deadline","rel":"about","at":33},
  {"from":"reply:video","to":"video","rel":"replies to","at":34},
  {"from":"devices","to":"joinCodes","rel":"about","at":35},
];

// What happened at each moment, in plain words.
export const EVENTS: [who: string, what: string][] = [
  ["Craig","records the deadline, and that judges must be able to run it unaided."],
  ["Craig","records the judging weights from the overview page."],
  ["Craig","asks how several people's agents can share one Relate graph."],
  ["Craigosaurus Rex","answers: one machine hosts the graph and is its only writer."],
  ["Craiginator","records how machines find each other: Nostr relays that only see ciphertext."],
  ["Craigosaurus Rex","claims joining uses one reusable link, with a fingerprint check."],
  ["Craig","replaces it: one code per person, and no fingerprint check."],
  ["Craiginator","records the search embedder: hash-256, to keep the install small."],
  ["Craigosaurus Rex","claims a team can install its own model packs."],
  ["Craigslist","asks what happens to everyone else when the host's laptop is shut."],
  ["Craigosaurus Rex","replies in the thread: they wait. A reply is a message, not an answer, so the question stays open."],
  ["Craig","replaces the one-host design: every member keeps a full copy, synced peer to peer. Both questions are answered."],
  ["Craiginator","supports it: with one fixed model, copies need no merge rules."],
  ["Craigosaurus Rex","withdraws his model packs claim. Nothing is deleted: it stays in the history, marked as ended."],
  ["Craig","records the rename to Vine Context."],
  ["Craiginator","replaces the embedder claim: a semantic one can be switched on."],
  ["Craigslist","re-reads the rules: five criteria, weighted equally. That contradicts the 100 points recorded on day one, and the graph now holds a conflict."],
  ["Craigslist","asks which weights hold. Nobody can tell yet, so the conflict stays open."],
  ["Craig","asks whether a judge can install it with one command today."],
  ["Craig","shuts his laptop for a flight. He created the context, and the other three carry on without him."],
  ["Craig","asks a question from the plane. It is written to his own copy and waits there."],
  ["Craiginator","claims CI is blocked because a payment failed."],
  ["Craigslist","finds no payment failed: the included compute is used up. That contradicts Craiginator, a second conflict."],
  ["Craiginator","gives way and replaces his claim: the repo is now public and CI is green on three systems. That conflict settles."],
  ["Craigslist","answers Craig's question from the day before: no, npm only has a placeholder."],
  ["Craiginator","replaces the embedder claim a second time: semantic search is now the default."],
  ["Craig","lands and opens his laptop. His copy sends his question, takes in the morning's changes, and his agent is told what they mean for him."],
  ["Craigslist","sees Craig's question arrive and links the billing finding as its answer."],
  ["Craiginator","replaces the placeholder claim: 0.1.0 is on npm, so the answer to Craig's question is now yes."],
  ["Craigslist","records a Relate gotcha: query a copy of the store, not the store."],
  ["Craigosaurus Rex","records the example story: three colleagues planning the office Christmas party."],
  ["Craig","records the field: 83 entries, and none syncs peer to peer."],
  ["Craig","replaces the example story with this one. You are looking at it."],
  ["Craig","asks who records the demo video."],
  ["Craigosaurus Rex","replies in the thread: not him. Still a reply, not an answer."],
  ["Craiginator","asks whether one person's two machines should count as one member. It stays open."],
];
