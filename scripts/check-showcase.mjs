// Checks data/showcase.ts: link parsing, valid links, and that images exist.
// Run: npm run check:work
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { kindOf, pieceCount, showcase, youtubeId } from "../data/showcase.ts";

for (const url of [
  "https://www.youtube.com/watch?v=afFXCvhmq0Y",
  "https://www.youtube.com/watch?list=PL1&v=afFXCvhmq0Y&t=3",
  "https://youtu.be/afFXCvhmq0Y?si=x",
  "https://m.youtube.com/shorts/afFXCvhmq0Y",
]) assert.equal(youtubeId(url), "afFXCvhmq0Y", url);
assert.equal(youtubeId("https://www.youtube.com/@Ek_Sur"), null);
assert.equal(kindOf({ title: "", url: "https://www.instagram.com/reel/abc/" }), "Reels");
assert.equal(kindOf({ title: "", url: "https://example.com" }), "Sites");
assert.equal(kindOf({ title: "", image: "/a.jpg" }), "Stills");
assert.equal(kindOf({ title: "", image: "/a.jpg", video: "/a.mp4" }), "Videos");

const problems = [];
const seen = new Set();
for (const item of showcase.flatMap((g) => g.items)) {
  const say = (m) => problems.push(`"${item.title}": ${m}`);
  const key = item.url ?? item.image;
  if (seen.has(key)) say("listed twice");
  seen.add(key);
  if (item.url && !(URL.canParse(item.url) && /^https?:/.test(item.url))) say(`not a full link: ${item.url}`);
  for (const src of [item.image, item.video].filter(Boolean)) {
    // Compared by exact name: Windows ignores capitals, the live server does not.
    const file = path.join("public", src);
    const dir = path.dirname(file);
    if (!existsSync(dir) || !readdirSync(dir).includes(path.basename(file))) say(`no such file: public${src}`);
  }
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${pieceCount} pieces, all good.`);
