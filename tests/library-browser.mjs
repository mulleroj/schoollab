// Optional integration test. Run after npm run build with Chrome and Playwright
// available locally (or through NODE_PATH): node --test tests/library-browser.mjs
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import { preview } from "vite";

const { chromium } = createRequire(import.meta.url)("playwright");

test("library shelf, bilingual synopsis and native trailer controls", async (t) => {
  const server = await preview({
    configFile: "vite.netlify.config.ts",
    preview: { host: "127.0.0.1", port: 0 },
  });
  t.after(() => server.close());
  const browser = await chromium.launch({ channel: "chrome" });
  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  const requests = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", event => {
    if (event.type() === "error") errors.push(event.text());
  });
  page.on("request", request => requests.push(request.url()));
  await page.goto(server.resolvedUrls.local[0]);
  const shelf = page.locator(".shelf-index a");
  await shelf.first().waitFor();
  assert.equal(await shelf.count(), 3);
  for (const width of [360, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await shelf.first().scrollIntoViewIfNeeded();
    const bottoms = await shelf.evaluateAll(links => links.map(a => a.getBoundingClientRect().bottom));
    assert.ok(Math.max(...bottoms) - Math.min(...bottoms) < 1, `Shelf wraps at ${width}px`);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await shelf.last().click();
  assert.equal(new URL(page.url()).hash, "#book-the-speckled-band");
  const book = page.locator("#book-the-speckled-band");
  await book.getByText("Celá anotace").click();
  assert.match(await book.innerText(), /Can you solve the mystery before Sherlock Holmes\?/);
  await book.getByText("Česky").click();
  assert.match(await book.innerText(), /Dokážeš případ vyřešit dříve než Sherlock Holmes\?/);
  assert.ok(!requests.some(url => url.endsWith("the-speckled-band-trailer.mp4")));

  const player = book.locator("video");
  await player.evaluate(async video => {
    video.muted = true;
    await video.play();
    video.textTracks[0].mode = "showing";
    video.currentTime = 3;
  });
  await page.waitForFunction(() => {
    const video = document.querySelector("#book-the-speckled-band video");
    return video.textTracks[0].activeCues?.[0]?.text.includes("Watson");
  });
  assert.equal(await player.evaluate(v => v.videoWidth / v.videoHeight), 1.5);
  await player.evaluate(v => { v.textTracks[0].mode = "disabled"; });
  await player.evaluate(v => v.requestFullscreen());
  assert.equal(await page.evaluate(() => document.fullscreenElement.tagName), "VIDEO");
  await page.evaluate(() => document.exitFullscreen());
  await page.waitForFunction(() => document.querySelector("#book-the-speckled-band video").paused);
  await player.evaluate(v => v.play());
  await book.getByRole("button", { name: "Zavřít přehrávač" }).click();
  assert.ok(await player.evaluate(v => v.paused && v.currentTime === 0));
  assert.deepEqual(errors, []);
});
