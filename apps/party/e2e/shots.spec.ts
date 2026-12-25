import { expect, test, type Page } from "@playwright/test";

// Design evidence: SHOTS=<dir> pnpm exec playwright test shots. Skipped in normal runs.
const OUT = process.env.SHOTS;
test.skip(!OUT, "set SHOTS=<dir> to capture screenshots");

const errors: string[] = [];
const watch = (p: Page) => {
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
};
const shot = (p: Page, name: string) => p.screenshot({ path: `${OUT}/${name}.png`, caret: "initial" });

test("every screen at 1440 and 390", async ({ browser }) => {
  test.setTimeout(180_000);
  const host = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  watch(host);
  await host.goto("/");
  await shot(host, "host-01-landing-1440");
  await host.getByTestId("new-game").click();
  await expect(host.getByTestId("big-code")).toHaveText(/^[A-Z]{4}$/);
  const code = (await host.getByTestId("big-code").textContent())!;

  const names = ["Asha", "Ben", "Chitra"];
  const phones: Page[] = [];
  for (const n of names) {
    const p = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
    watch(p);
    await p.goto(`/join?code=${code}`);
    if (!phones.length) await shot(p, "phone-01-join-390");
    await p.getByTestId("name").fill(n);
    await p.getByTestId("join").click();
    await expect(p.getByTestId("wait")).toBeVisible();
    if (!phones.length) await shot(p, "phone-02-waiting-390");
    phones.push(p);
  }
  await shot(host, "host-02-lobby-1440");
  await host.getByTestId("start").click();

  const fakes = ["A very confident pigeon", "Three hundred spoons", "Grandma's secret recipe"];
  for (let round = 1; round <= 3; round++) {
    await expect(host.getByTestId("prompt")).toBeVisible();
    if (round === 1) { await shot(host, "host-03-prompt-1440"); await shot(phones[0], "phone-03-answer-390"); }
    for (const [i, p] of phones.entries()) {
      await p.getByTestId("fake").fill(`${fakes[i]} ${round > 1 ? round : ""}`.trim());
      await p.getByTestId("submit-fake").click();
    }
    for (const [i, p] of phones.entries()) {
      await expect(p.getByTestId("option").first()).toBeVisible();
      if (round === 1 && i === 0) await shot(p, "phone-04-vote-390");
      const opts = p.getByTestId("option");
      const n = await opts.count();
      for (let k = 0; k < n; k++) if (await opts.nth(k).isEnabled()) { await opts.nth(k).click(); break; }
    }
    await expect(host.getByTestId("reveal")).toBeVisible();
    if (round === 1) { await host.waitForTimeout(4000); await shot(host, "host-04-reveal-1440"); }
    await host.getByTestId("next").click();
  }

  await expect(phones[1].getByTestId("buzz")).toBeVisible();
  await shot(phones[1], "phone-05-buzzer-390");
  await phones[1].getByTestId("buzz").click();
  await expect(host.getByTestId("buzz-winner")).toBeVisible();
  await shot(host, "host-05-buzz-1440");
  await host.getByTestId("next").click();
  await expect(host.getByTestId("scoreboard")).toBeVisible();
  await host.waitForTimeout(1500);
  await shot(host, "host-06-scoreboard-1440");
  await shot(phones[2], "phone-06-scoreboard-390");

  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const p = await (await browser.newContext({ viewport: { width: w, height: h } })).newPage();
    watch(p);
    await p.goto("/packs");
    await shot(p, `packs-${w}`);
    if (w === 390) { await p.goto("/"); await shot(p, "host-01-landing-390"); }
    await p.goto("/card?score=82&a=Asha&b=Ben");
    await shot(p, `card-${w}`);
  }
  expect(errors).toEqual([]);
});
