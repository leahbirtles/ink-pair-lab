import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.goto(new URL("index.html", import.meta.url).href);
  const rows = page.locator("dl");
  const inputs = page.locator("input");
  assert.ok((await rows.innerText()).includes("16.293"));
  assert.equal(await rows.locator("dd").count(), 6);
  for (const field of await inputs.all())
    assert.ok(await field.evaluate((node) => node.labels.length));
  for (const [index, value] of ["#000000", "#ffffff"].entries())
    await inputs.nth(index).fill(String(value));
  assert.ok((await rows.innerText()).includes("21.000:1"));
  await page.getByRole("button", { name: "Ocean", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["#ffffff", "#064d66"],
  );
  await page.getByRole("button", { name: "Apricot", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["#341b11", "#ffc790"],
  );
  await page.getByRole("button", { name: "Fog", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["#777777", "#eeeeee"],
  );
  await page.getByRole("button", { name: "Signal", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["#111111", "#eeff55"],
  );
  await page.locator("#reset").click();
  assert.ok((await rows.innerText()).includes("16.293"));
  await page.setViewportSize({ width: 320, height: 640 });
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= 320),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
