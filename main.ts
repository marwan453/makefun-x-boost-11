// Entry program for the make.fun X-boost bounty boost-x-daily-20261214-2000.
//
// The entry itself is the four quote posts listed in POSTS.json. This
// program's only job is to sanity-check that list and copy POSTS.json,
// byte for byte, into the output directory the grader hands us.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const raw = readFileSync(sourcePath, "utf8");
const data: unknown = JSON.parse(raw);

if (typeof data !== "object" || data === null || !("posts" in data)) {
  throw new Error("POSTS.json must be an object with a posts list");
}

const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length !== 4) {
  throw new Error("POSTS.json must list exactly 4 posts");
}

const expectedPrefix = "https://x.com/bangdemarwan12/status/";
const seenIds = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || !post.startsWith(expectedPrefix)) {
    throw new Error(`unexpected post address: ${String(post)}`);
  }
  const id = post.slice(expectedPrefix.length);
  if (!/^\d+$/.test(id)) {
    throw new Error(`post id is not digits only: ${post}`);
  }
  if (seenIds.has(id)) {
    throw new Error(`post listed twice: ${post}`);
  }
  seenIds.add(id);
}

// The details array is documentation for humans, but keep it honest: when
// present it must describe the same four posts, in the same order.
const details = (data as { details?: unknown }).details;
if (details !== undefined) {
  if (!Array.isArray(details) || details.length !== posts.length) {
    throw new Error("details must describe every listed post");
  }
  details.forEach((entry, index) => {
    const described =
      typeof entry === "object" && entry !== null
        ? (entry as { post?: unknown }).post
        : undefined;
    if (described !== posts[index]) {
      throw new Error(`details[${index}] does not match posts[${index}]`);
    }
  });
}

mkdirSync(outputDir, { recursive: true });
const destinationPath = join(outputDir, "POSTS.json");
copyFileSync(sourcePath, destinationPath);

// The grader runs this program twice and expects the same bytes each time,
// so prove the copy is identical to the source before reporting success.
const copied = readFileSync(destinationPath);
if (!copied.equals(Buffer.from(raw, "utf8"))) {
  throw new Error("copied POSTS.json differs from the source");
}

console.log(
  `validated ${posts.length} posts and copied POSTS.json ` +
    `(${copied.length} bytes, byte-for-byte identical) to ${outputDir}`,
);
