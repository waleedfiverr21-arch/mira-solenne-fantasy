import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { questions, recommendBooks } from "../lib/compass.mjs";
const books = JSON.parse(
  await readFile(new URL("../data/books.json", import.meta.url)),
);
const places = JSON.parse(
  await readFile(new URL("../data/places.json", import.meta.url)),
);
test("six original novels include a consistent three-book series and three standalones", () => {
  assert.equal(books.length, 6);
  assert.equal(new Set(books.map((b) => b.slug)).size, 6);
  assert.equal(new Set(books.map((b) => b.title)).size, 6);
  assert.deepEqual(
    books.filter((b) => b.series).map((b) => b.order),
    [1, 2, 3],
  );
  assert.equal(books.filter((b) => !b.series && b.order === null).length, 3);
  for (const b of books) {
    assert.match(b.slug, /^[a-z]+(?:-[a-z]+)*$/);
    assert.equal(b.description.length, 3);
    assert.equal(b.excerpt.length, 6);
    assert.ok(b.excerpt.join(" ").split(/\s+/).length >= 200);
  }
});
test("all six illustrated covers and opening downloads are real and distinct", async () => {
  const hashes = [];
  for (const book of books) {
    const cover = new URL(
      `../public/images/${book.slug}.webp`,
      import.meta.url,
    );
    assert.ok((await stat(cover)).size > 10000);
    hashes.push(
      createHash("sha256")
        .update(await readFile(cover))
        .digest("hex"),
    );
    const excerpt = await readFile(
      new URL(`../public/excerpts/${book.slug}.txt`, import.meta.url),
      "utf8",
    );
    assert.ok(excerpt.includes(book.title));
    for (const p of book.excerpt) assert.ok(excerpt.includes(p));
  }
  assert.equal(new Set(hashes).size, 6);
});
test("the atlas has six unique, in-bounds places and valid reciprocal book links", () => {
  assert.equal(places.length, 6);
  assert.equal(new Set(places.map((p) => p.id)).size, 6);
  for (const p of places) {
    assert.ok(p.x > 0 && p.x < 100 && p.y > 0 && p.y < 100);
    const b = books.find((b) => b.slug === p.book);
    assert.ok(b);
    assert.equal(b.place, p.id);
  }
  assert.equal(new Set(places.map((p) => p.book)).size, 6);
});
test("all 24 compass paths return six unique books and every novel can be the first match", () => {
  const winners = new Set();
  let combinations = 0;
  for (const scope of questions[0].options)
    for (const tone of questions[1].options)
      for (const pull of questions[2].options) {
        const answers = {
          scope: scope.value,
          tone: tone.value,
          pull: pull.value,
        };
        const ranked = recommendBooks(books, answers);
        assert.equal(ranked.length, 6);
        assert.equal(new Set(ranked.map((b) => b.slug)).size, 6);
        assert.deepEqual(recommendBooks(books, answers), ranked);
        winners.add(ranked[0].slug);
        combinations++;
      }
  assert.equal(combinations, 24);
  assert.equal(winners.size, 6);
  const cozy = recommendBooks(books, {
    scope: "standalone",
    tone: "comfort",
    pull: "discovery",
  });
  assert.equal(cozy[0].slug, "the-house-of-sleeping-maps");
  const finale = recommendBooks(books, {
    scope: "series",
    tone: "wonder",
    pull: "transformation",
  });
  assert.equal(finale[0].order, 3);
});
