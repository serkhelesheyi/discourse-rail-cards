import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
const code = await readFile(new URL("../javascripts/discourse/lib/rail-hadith-utils.js", import.meta.url), "utf8");
const { normalizeTopicUrl, hasClippedText } = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);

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
