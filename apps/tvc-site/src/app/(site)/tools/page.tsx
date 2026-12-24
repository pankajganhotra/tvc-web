import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free tools we talk about",
  description:
    "ElevenLabs, systeme.io and Hostinger: what each does, what is free, the real limits and the renewal price.",
};

const CHECKED = "23 December 2026";

const tools = [
  {
    name: "ElevenLabs",
    href: "https://elevenlabs.io",
    pricing: "https://elevenlabs.io/pricing",
    does: "Turns text into natural-sounding voiceover, in many languages.",
    forWho: "Anyone making videos or reels who does not want to record their own voice.",
    free: [
      "Free plan: $0, 10,000 credits a month.",
      "3 projects in Studio; image generation limited to 3 a day.",
      "Text to speech in the web app is capped at 5,000 characters per generation on most models.",
    ],
    catch:
      "The commercial licence starts at the paid Starter plan: $6 a month, or $5 a month billed yearly, with 30,000 credits.",
  },
  {
    name: "systeme.io",
    href: "https://systeme.io",
    pricing: "https://systeme.io/pricing",
    does: "Sales funnels, email, online courses and a simple blog in one tool.",
    forWho: "Creators and small businesses starting to sell a course or a product online.",
    free: [
      "Free plan: no credit card needed.",
      "Up to 2,000 contacts, 3 sales funnels, 1 online course and unlimited email sends.",
      "Also 1 automation rule, 1 email campaign, 1 blog and 1 custom domain.",
    ],
    catch:
      "Paid plans start at Startup: $17 a month, with 5,000 contacts, 10 funnels and 5 courses.",
  },
  {
    name: "Hostinger",
    href: "https://www.hostinger.com",
    pricing: "https://www.hostinger.com/in/web-hosting",
    does: "Paid web hosting for WordPress and regular websites.",
    forWho: "People running a WordPress site or a business site who need real hosting, not a free static host.",
    free: [
      "No free plan. For a portfolio, GitHub Pages or Cloudflare Pages are free.",
      "Shared hosting is listed in rupees on a 48-month term only: Single ₹69 a month, Premium ₹149, Unlimited ₹249.",
    ],
    catch:
      "The low price is for the 48-month term paid in advance (Single: ₹3,312 up front). Renewal is ₹289 a month for Single, ₹449 for Premium and ₹649 for Unlimited. Check the renewal price before you buy.",
  },
];

export default function ToolsPage() {
  return (
    <article className="grid gap-10 md:grid-cols-12">
      <p className="text-small text-muted md:col-span-3">
        Prices checked {CHECKED}, from each tool&apos;s own pricing page. They change, so confirm on the official page.
      </p>
      <div className="md:col-span-8 md:col-start-5">
        <h1 className="font-display text-head leading-[1.02] font-light tracking-[-0.04em]">
          Free tools we talk about
        </h1>
        <p className="mt-6 max-w-[68ch] text-lg">
          Some links on this page may earn us a commission if you buy, at no extra cost to you.
          It does not change what we write about a tool.
        </p>
        <div className="mt-12 space-y-14">
          {tools.map((t) => (
            <section key={t.name} className="max-w-[68ch]">
              <h2 className="font-display text-2xl tracking-[-0.02em]">{t.name}</h2>
              <p className="mt-3">{t.does}</p>
              <p className="mt-2">
                <strong>Who it is for:</strong> {t.forWho}
              </p>
              <p className="mt-4 font-medium">What is free, and the limits</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {t.free.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="mt-4">
                <strong>The catch:</strong> {t.catch}
              </p>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <a className="underline underline-offset-4" href={t.href} target="_blank" rel="sponsored noopener">
                  Visit {t.name}
                </a>
                <a className="underline underline-offset-4" href={t.pricing} target="_blank" rel="noopener">
                  Official pricing page
                </a>
              </p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
