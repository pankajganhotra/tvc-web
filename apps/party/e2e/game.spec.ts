import { expect, test, type Page } from "@playwright/test";

const errors: string[] = [];
const watch = (p: Page) => {
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
};

test("host + 3 phones finish a full game, rejoin keeps score, play again", async ({ browser }) => {
  const host = await (await browser.newContext()).newPage();
  watch(host);
  await host.goto("/");
  await host.getByTestId("new-game").click();
  await expect(host.getByTestId("big-code")).toHaveText(/^[A-Z]{4}$/);
  const code = (await host.getByTestId("big-code").textContent())!;
  await expect(host.locator(".qr svg")).toBeVisible();
  await expect(host.getByTestId("start")).toBeDisabled();

  const names = ["Asha", "Bo", "Chitra"];
  const phones: Page[] = [];
  for (const n of names) {
    const p = await (await browser.newContext()).newPage();
    watch(p);
    await p.goto(`/join?code=${code}`);
    await p.getByTestId("name").fill(n);
    await p.getByTestId("join").click();
    await expect(p.getByTestId("wait")).toBeVisible();
    phones.push(p);
  }
  for (const n of names) await expect(host.getByTestId("players")).toContainText(n);
  await host.getByTestId("start").click();

  for (let round = 1; round <= 3; round++) {
    await expect(host.getByTestId("prompt")).toBeVisible();
    for (const [i, p] of phones.entries()) {
      await p.getByTestId("fake").fill(`Fake ${round}${i}`);
      await p.getByTestId("submit-fake").click();
    }
    for (const p of phones) {
      await expect(p.getByTestId("option").first()).toBeVisible();
      const opts = p.getByTestId("option");
      const n = await opts.count();
      expect(n).toBe(4);
      for (let k = 0; k < n; k++) if (await opts.nth(k).isEnabled()) { await opts.nth(k).click(); break; }
    }
    await expect(host.getByTestId("reveal")).toBeVisible();
    if (round === 1) {
      const score = await phones[0].locator(".bar span").nth(1).textContent();
      await phones[0].reload();
      await expect(phones[0].getByTestId("me")).toHaveText("Asha");
      await expect(phones[0].locator(".bar span").nth(1)).toHaveText(score!);
    }
    await host.getByTestId("next").click();
  }

  await expect(phones[1].getByTestId("buzz")).toBeVisible();
  await phones[1].getByTestId("buzz").click();
  await expect(host.getByTestId("buzz-winner")).toHaveText("Bo buzzed first!");
  await host.getByTestId("next").click();
  await expect(host.getByTestId("scoreboard")).toContainText("Bo");
  await expect(phones[2].getByTestId("scoreboard")).toBeVisible();

  await host.getByTestId("again").click();
  await expect(host.getByTestId("start")).toBeEnabled();
  await expect(host.getByTestId("players")).toContainText("Chitra");

  expect(errors).toEqual([]);
});

test("packs screen logs pack_interest", async ({ page, request }) => {
  watch(page);
  await page.goto("/packs");
  const stats = async () => (await request.get("http://localhost:8787/stats?token=e2e")).json();
  const before = (await stats())["c:pack_interest"] ?? 0;
  await page.getByTestId("pack-interest").first().click();
  await expect(page.getByTestId("pack-interest").first()).toBeDisabled();
  await expect.poll(async () => (await stats())["c:pack_interest"] ?? 0).toBeGreaterThan(before);
  expect((await request.get("http://localhost:8787/stats?token=bad")).status()).toBe(403);
});
