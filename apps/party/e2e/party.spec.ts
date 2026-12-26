import { expect, test, type BrowserContext, type Page } from "@playwright/test";

const errors: string[] = [];
const watch = (p: Page) => {
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
};

async function phone(ctx: BrowserContext, code: string, name: string) {
  const p = await ctx.newPage();
  watch(p);
  await p.goto(`/p?code=${code}&t=local`);
  await p.getByTestId("name").fill(name);
  await p.getByTestId("join").click();
  await expect(p.getByTestId("wait")).toBeVisible();
  return p;
}

test("solo link: tambola with host + 2 phones, claims are checked by the engine", async ({ browser }) => {
  const ctx = await browser.newContext();
  const host = await ctx.newPage();
  watch(host);
  await host.goto("/play/tambola?t=local");
  await expect(host.getByTestId("big-code")).toHaveText(/^[A-Z]{4}$/);
  const code = (await host.getByTestId("big-code").textContent())!;
  const a = await phone(ctx, code, "Asha"), b = await phone(ctx, code, "Bo");
  await expect(host.getByTestId("players")).toContainText("Bo");
  await host.getByTestId("start").click();
  await expect(a.getByTestId("ticket")).toBeVisible();
  await expect(b.getByTestId("ticket")).toBeVisible();
  expect(await a.getByTestId("ticket").locator("button").count()).toBe(15);

  // a claim before the numbers are called is refused with a friendly note and a small penalty
  await a.getByTestId("claim-full").click();
  await expect(a.getByTestId("notice")).toContainText("Not yet");

  for (let i = 0; i < 12; i++) await host.getByRole("button", { name: "Call now" }).click();
  await expect(a.getByTestId("phone-last")).not.toHaveText("–");
  await expect(host.getByTestId("last-number")).toHaveText(/^\d+$/);

  for (let i = 0; i < 78; i++) await host.getByRole("button", { name: "Call now" }).click().catch(() => {});
  await b.getByTestId("claim-full").click();
  await expect(b.getByTestId("notice")).toContainText("Yes!");
  await expect(host.getByTestId("between")).toBeVisible();
  await expect(host.getByTestId("claims")).toContainText("Bo");
  await expect(host.getByTestId("board")).toContainText("Bo");
  expect(errors).toEqual([]);
});

test("an evening: tambola then draw and guess with one score", async ({ browser }) => {
  const ctx = await browser.newContext();
  const host = await ctx.newPage();
  watch(host);
  await host.goto("/evening?t=local");
  await host.getByTestId("pick-tambola").click();
  await host.getByTestId("pick-draw").click();
  await host.getByTestId("open-room").click();
  const code = (await host.getByTestId("big-code").textContent())!;
  const a = await phone(ctx, code, "Asha"), b = await phone(ctx, code, "Bo");
  await host.getByTestId("start").click();
  await expect(a.getByTestId("ticket")).toBeVisible();
  for (let i = 0; i < 90; i++) await host.getByRole("button", { name: "Call now" }).click().catch(() => {});
  await a.getByTestId("claim-full").click().catch(() => {});
  await expect(host.getByTestId("between")).toBeVisible();
  await host.getByTestId("next").click();

  // whoever sees a word is the drawer
  await expect.poll(async () => (await a.getByTestId("my-word").count()) + (await b.getByTestId("my-word").count())).toBe(1);
  const drawer = (await a.getByTestId("my-word").count()) ? a : b;
  const guesser = drawer === a ? b : a;
  await expect(drawer.getByTestId("my-word")).toBeVisible();
  const word = (await drawer.getByTestId("my-word").textContent())!;
  const box = (await drawer.getByTestId("pad").boundingBox())!;
  await drawer.mouse.move(box.x + 40, box.y + 40);
  await drawer.mouse.down();
  for (let i = 1; i <= 20; i++) await drawer.mouse.move(box.x + 40 + i * 8, box.y + 40 + i * 5);
  await drawer.mouse.up();
  await expect.poll(async () => host.locator("canvas.pt-canvas").evaluate((c: HTMLCanvasElement) => {
    const d = c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data;
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 0) return true;
    return false;
  })).toBe(true);

  await guesser.getByTestId("guess").fill("definitely wrong");
  await guesser.getByTestId("send-guess").click();
  await expect(host.locator(".pt-feed")).toContainText("definitely wrong");
  await guesser.getByTestId("guess").fill(word);
  await guesser.getByTestId("send-guess").click();
  await expect(guesser.getByTestId("draw-reveal")).toContainText("You got +"); // two players: the turn ends when the one guesser has it
  // everyone has it: reveal, then the next drawing begins after the pause; skip the rest from the host
  await expect(host.getByTestId("reveal")).toContainText("+");
  expect(errors).toEqual([]);
});
