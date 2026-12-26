const test = require("node:test");
const assert = require("node:assert");
const { blogSection, replaceSection } = require("./update_readme.js");

const item = (title, slug) => `<item><title><![CDATA[${title}]]></title><link>https://velog.io/@x/${slug}</link></item>`;

test("새 글은 맨 위에 넣고, 손으로 쓴 줄과 피드에 없는 글은 그대로 둔다", () => {
  const old = '- [**[가] 글**](https://velog.io/@x/%EA%B0%80) — 손으로 쓴 설명';
  const gone = "- [**옛 글**](https://velog.io/@x/old) — 피드에서 빠진 글";
  const out = blogSection(item("새 <b> 글 — 부제", "new") + item("[가] 글 — 피드 부제", "가"), `\n\n${gone}\n${old}\n\n`);
  assert.strictEqual(out, ["- [**새 &lt;b> 글**](https://velog.io/@x/new) — 부제", old, gone].join("\n"));
});

test("여섯 번째 글부터 접고, 다시 돌려도 결과가 같다", () => {
  const xml = [1, 2, 3, 4, 5, 6, 7].map((n) => item(`글 ${n}`, n)).join("");
  const once = blogSection(xml, "");
  assert.match(once, /글 5\*\*.*\n\n<details>\n<summary><b>지난 글<\/b> \(2\)<\/summary>\n\n- \[\*\*글 6/);
  assert.strictEqual(blogSection(xml, once), once);
});

test("피드가 비었거나 구역 표시가 없으면 멈춘다", () => {
  assert.throws(() => blogSection("<html>오류</html>", ""));
  assert.throws(() => replaceSection("본문", "blog", () => ""));
});
