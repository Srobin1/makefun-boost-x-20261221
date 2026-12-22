// Entry printer for the Boost X round closing 03:00 on 23 Dec 2026.
// Reads POSTS.json and lists the quote posts in posting order.
// Node 22, standard library only.

import { readFileSync } from "node:fs";

type Entry = { posts: string[] };

const entry = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
) as Entry;

if (!entry.posts?.length) {
  console.error("POSTS.json is empty");
  process.exit(1);
}

console.log(`Boost X entry (round 21/12): ${entry.posts.length} post(s)`);
for (const [i, post] of entry.posts.entries()) {
  console.log(`${i + 1}. ${post}`);
}
