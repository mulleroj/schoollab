import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../netlify-dist/", import.meta.url);

test("ships the approved Speckled Band trailer, English cues and local artwork", async () => {
  const media = name => readFile(new URL(`media/${name}`, outputRoot));
  const sha = data => createHash("sha256").update(data).digest("hex");
  assert.equal(sha(await media("the-speckled-band-trailer.mp4")),
    "1470c442894cf9f0f444a7b889953c7da426bc9e44156739a01fdf2785e2a701");
  const vtt = (await media("the-speckled-band.en.vtt")).toString().replaceAll("\r\n", "\n");
  assert.equal(sha(vtt), "f3f615af9115700ff06e79e535b8b506647f57e4face7c386148332fe89885e7");
  assert.equal(vtt.match(/-->/g)?.length, 12);
  for (const name of ["the-speckled-band-cover", "baker-street-poster", "baker-street-scene"]) {
    const image = await media(`${name}.webp`);
    assert.equal(image.toString("ascii", 8, 12), "WEBP");
  }
});

test("creates a Netlify entry page with SchoolLab metadata", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.match(html, /<html lang="cs">/i);
  assert.match(html, /<title>SchoolLab \| Digitální školní projekty<\/title>/i);
  assert.match(html, /id="root"/);
  assert.match(html, /property="og:title" content="SchoolLab \| Explore\. Learn\. Build\."/i);
  assert.match(html, /schoollab-stsul\.netlify\.app\/og\.png/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
});

test("publishes all required static assets", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");
  const assetPaths = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(
    ([, path]) => path,
  );

  assert.ok(assetPaths.some((path) => path.endsWith(".js")), "JavaScript bundle is missing");
  assert.ok(assetPaths.some((path) => path.endsWith(".css")), "CSS bundle is missing");

  await Promise.all([
    access(new URL("favicon.svg", outputRoot)),
    access(new URL("og.png", outputRoot)),
    access(new URL("media/ziva-knihovna-vojta.png", outputRoot)),
    access(new URL("media/vojta-pozdrav.mp4", outputRoot)),
    access(new URL("media/pygmalion-book-cover-b2.png", outputRoot)),
    access(new URL("media/pygmalion-book-cover-b2.webp", outputRoot)),
    access(new URL("media/pygmalion-trailer-v18-final-higgins.mp4", outputRoot)),
    access(new URL("media/the-portraits-secret-trailer.mp4", outputRoot)),
    ...assetPaths.map((path) => access(new URL(`.${path}`, outputRoot))),
  ]);
});

test("Netlify configuration points at the generated directory", async () => {
  const config = await readFile(new URL("../netlify.toml", import.meta.url), "utf8");

  assert.match(config, /command\s*=\s*"npm run build"/);
  assert.match(config, /publish\s*=\s*"netlify-dist"/);
});
