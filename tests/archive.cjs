"use strict";

// All GitHub responses in this test are fixtures.
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

const site = process.argv[2] || pathToFileURL(path.resolve(__dirname, "../index.html")).href;
const api = "https://api.github.com/users/xorua917/repos*";

function repo(name, language, description) {
  return {
    name, language, description,
    html_url: `https://github.com/xorua917/${name}`,
    updated_at: "2026-12-17T23:00:00Z",
  };
}

const records = [
  null,
  {...repo("hidden"), private: true},
  {...repo("wrong-host"), html_url: "https://example.org/xorua917/wrong-host"},
  {...repo("wrong-owner"), html_url: "https://github.com/example/wrong-owner"},
  repo(".."),
  repo("x".repeat(100), "Shell", "<em>문자</em> " + "긴설명".repeat(100)),
  repo("no-description", null, "  "),
  repo("only-description", " ", "분류 전"),
  ...["one", "two", "three", "four"].map(name => repo(name, "Python", "테스트")),
];

async function checkCards(page) {
  const cards = page.locator(".repo-card");
  await cards.first().waitFor();
  assert.equal(await cards.count(), 6);
  assert.equal(await cards.locator("a").count(), 6);
  assert.equal(await cards.locator("em").count(), 0);
  assert.match(await cards.first().innerText(), /<em>문자<\/em>/);
  assert.equal(await cards.nth(1).locator(".card-desc").count(), 0);
  assert.equal(await cards.nth(1).locator(".card-language").count(), 0);
  assert.equal(await cards.first().locator("time").getAttribute("datetime"), "2026-12-17");
  assert.ok(await cards.locator("a").evaluateAll(links => links.every(link =>
    link.target === "_blank" && link.relList.contains("noopener") && link.relList.contains("noreferrer")
  )));

  for (const width of [320, 375, 390, 430, 767, 768, 1023, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({width, height: 840});
    assert.equal(await page.locator("#menu-toggle").isVisible(), width < 768);
    assert.ok(await page.evaluate(() => {
      const nodes = document.querySelectorAll("#archive, .repo-card, .repo-card a, .card-desc, .filter");
      return document.documentElement.scrollWidth === innerWidth &&
        [...nodes].every(node => node.scrollWidth <= node.clientWidth + 1);
    }), `overflow at ${width}px`);
    assert.ok(await cards.evaluateAll(items => items.every(card => {
      const arrow = card.querySelector(".card-arrow");
      const name = card.querySelector("a span");
      return arrow.getAttribute("aria-hidden") === "true" &&
        Math.abs(arrow.getBoundingClientRect().top - name.getBoundingClientRect().top) < 1;
    })), `arrow at ${width}px`);
  }

  const unknown = page.getByRole("button", {name: "언어 미지정"});
  await unknown.focus();
  await page.keyboard.press("Enter");
  assert.equal(await unknown.getAttribute("aria-pressed"), "true");
  assert.ok(await unknown.evaluate(button => button === document.activeElement));
  assert.equal(await page.locator("#repo-status").innerText(), "언어 미지정 · 저장소 2개");
  assert.equal(await cards.count(), 2);
  await page.locator('#repo-filters [data-language=""]').click();
  assert.equal(await cards.count(), 6);
  await page.locator("#repo-filters button").last().focus();
  await page.keyboard.press("Tab");
  assert.ok(await cards.first().locator("a").evaluate(link =>
    document.activeElement === link && getComputedStyle(link.closest(".repo-card")).outlineStyle === "solid"
  ));
}

async function run() {
  const browser = await chromium.launch({channel: "chrome"});
  try {
    for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({colorScheme, reducedMotion: "reduce"});
      let requests = 0;
      await page.route(api, route => {
        requests++;
        return route.fulfill({json: records});
      });
      await page.goto(site);
      await checkCards(page);
      assert.equal(requests, 1);
      await page.close();
      console.log("PASS", colorScheme, "links, wrapping, missing fields, filter and keyboard");
    }

    const page = await browser.newPage();
    let requests = 0;
    await page.route(api, route => {
      requests++;
      if (requests === 1) return; // Leave the first request pending until AbortController cancels it.
      return route.fulfill({json: records});
    });
    await page.goto(site, {waitUntil: "domcontentloaded"});
    assert.equal(await page.locator("#repo-list").getAttribute("aria-busy"), "true");
    await page.getByText("GitHub 응답 시간이 초과되었습니다.", {exact: false}).waitFor({timeout: 16000});
    assert.equal(await page.locator(".repo-card").count(), 0);
    await page.getByRole("button", {name: "다시 시도"}).click();
    await page.locator(".repo-card").first().waitFor();
    assert.equal(requests, 2);
    console.log("PASS timeout and one manual retry");
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
