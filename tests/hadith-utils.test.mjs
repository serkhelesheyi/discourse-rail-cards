import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
const code = await readFile(new URL("../javascripts/discourse/lib/rail-hadith-utils.js", import.meta.url), "utf8");
const { normalizeTopicUrl, hasClippedText, normalizeHadithTopicUrl, eligibleHadiths, selectHadith } = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);

const good = [
  ["/t/123", "/t/123"],
  ["/t/example/123", "/t/example/123"],
  ["/t/example/123/8", "/t/example/123/8"],
  [" /t/example/123/8/ ", "/t/example/123/8"],
  ["/t/حدیث/123/2", `/t/${encodeURIComponent("حدیث")}/123/2`],
  ["/t/%D8%AD%D8%AF%DB%8C%D8%AB/123", "/t/%D8%AD%D8%AF%DB%8C%D8%AB/123"],
  ["/t/-/123/8", "/t/-/123/8"],
  ["/p/456", "/p/456"],
];
for (const [input, expected] of good) {
  test(`accept ${input}`, () => assert.equal(normalizeTopicUrl(input), expected));
}
const bad = [undefined, null, 5, {}, "", " ", "https://example.com/t/a/1", "//example.com/t/a/1", "javascript:alert(1)", "/\\example.com/t/a/1", "/categories", "/t/", "/t/0", "/t/a/0", "/t/a/1/0", "/t/a/-1", "/t/a/01", "/t/a/1?u=secret", "/t/a/1#p2", "/t/a/1/2/3", "/t/../1", "/t/%2e%2e/1", "/t/%2f/1", "/t/%5c/1", "/t/%252f/1", "/t/%00/1", "/t/%zz/1", "/t/a\nb/1", "/t/a b/1", "/t/a/1//", "/p/0", "/p/1/2"];
for (const input of bad) {
  test(`reject ${JSON.stringify(input)}`, () => assert.equal(normalizeTopicUrl(input), null));
}
for (const [name, dims, expected] of [
  ["no text", [], false],
  ["short", [[20, 20]], false],
  ["rounding", [[21, 20]], false],
  ["Arabic clipped", [[80, 60], [20, 20]], true],
  ["translation clipped", [[20, 20], [81, 60]], true],
]) {
  test(`measure ${name}`, () => {
    const body = { querySelectorAll: () => dims.map(([scrollHeight, clientHeight]) => ({ scrollHeight, clientHeight })) };
    assert.equal(hasClippedText(body), expected);
  });
}

// Exercise the actual bundled records, not only synthetic validator inputs.
const data = await readFile(new URL("../javascripts/discourse/data/hadiths.js", import.meta.url), "utf8");
const { default: hadiths } = await import(`data:text/javascript;base64,${Buffer.from(data).toString("base64")}`);
test("bundled hadith topic URLs are valid internal routes when supplied", () => {
  for (const hadith of hadiths) {
    if (Object.hasOwn(hadith, "topicUrl")) {
      assert.ok(normalizeTopicUrl(hadith.topicUrl), `Invalid topicUrl for hadith ${hadith.id}`);
    }
  }
});

const site = { origin: "https://forum.example", basePath: "" };
const subsite = { ...site, basePath: "/community" };
for (const [input, config, expected] of [
  ["/t/123", site, "/t/123"],
  ["https://forum.example/t/123", site, "/t/123"],
  ["https://forum.example/p/456", site, "/p/456"],
  ["https://forum.example/t/حدیث/123/8", site, `/t/${encodeURIComponent("حدیث")}/123/8`],
  ["/t/123", subsite, "/t/123"],
  ["/community/t/123", subsite, "/t/123"],
  ["https://forum.example/community/t/123", subsite, "/t/123"],
  ["https://other.example/t/123", site, null],
  ["http://forum.example/t/123", site, null],
  ["https://forum.example:8443/t/123", site, null],
  ["https://forum.example/t/123", subsite, null],
  ["https://forum.example/community-other/t/123", subsite, null],
  ["https://forum.example/t/123?u=example", site, null],
  ["https://forum.example/t/123#post", site, null],
  ["//forum.example/t/123", site, null],
  ["https://forum.example/categories", site, null],
  ["https://forum.example/t/123", {}, null],
]) {
  test(`admin link ${input} (${config.basePath ?? "no site"})`, () => {
    assert.equal(normalizeHadithTopicUrl(input, config), expected);
  });
}

const entry = { id: "0001", enabled: true, arabic: "متن\nعربی", translation: "ترجمه\nفارسی", source: "منبع", topicUrl: "/t/123" };
test("settings are authoritative, including empty and absent arrays", () => {
  for (const records of [[], null, undefined, {}, "[]", [{ ...entry, enabled: false }]]) {
    assert.equal(selectHadith(records, site), null);
  }
});
test("preserve content, multiline strings and ID; do not mutate settings", () => {
  const record = Object.freeze({ ...entry });
  const records = Object.freeze([record]);
  const { enabled, ...expected } = entry;
  assert.deepEqual(selectHadith(records, site), expected);
});
test("require explicit enabled state, unique valid ID, Arabic text and source", () => {
  const records = [null, 1, { ...entry, id: "disabled", enabled: false }, { ...entry, id: "missing", enabled: undefined }, { ...entry, id: "wrong", enabled: "true" }, { ...entry, id: "" }, { ...entry, id: " invalid " }, { ...entry, id: 1 }, { ...entry, id: "no-ar", arabic: " " }, { ...entry, id: "no-source", source: null }, { ...entry, id: "dupe" }, { ...entry, id: "dupe", enabled: false }, entry];
  assert.deepEqual(eligibleHadiths(records, site).map((r) => r.id), ["0001"]);
});
test("invalid optional fields do not suppress a valid hadith", () => {
  const selected = selectHadith([{ ...entry, translation: false, topicUrl: "https://other.example/t/123" }], site);
  assert.equal(selected.translation, "");
  assert.equal(selected.topicUrl, null);
});
test("random selection is made from the eligible records only", () => {
  const records = [{ ...entry, id: "disabled", enabled: false }, entry, { ...entry, id: "last" }];
  assert.equal(selectHadith(records, site, () => 0).id, "0001");
  assert.equal(selectHadith(records, site, () => 0.999).id, "last");
});
test("length limits are enforced without truncating editor content", () => {
  assert.equal(selectHadith([{ ...entry, arabic: "a".repeat(20001) }], site), null);
  assert.equal(selectHadith([{ ...entry, source: "s".repeat(2049) }], site), null);
  assert.equal(selectHadith([{ ...entry, id: "x".repeat(129) }], site), null);
  const selected = selectHadith([{ ...entry, translation: "t".repeat(20001), topicUrl: "/t/" + "1".repeat(2048) }], site);
  assert.equal(selected.translation, "");
  assert.equal(selected.topicUrl, null);
});
