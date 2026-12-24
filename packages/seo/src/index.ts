// Shared SEO + AI-search (GEO) helpers. A site passes its own true facts once (a Site) and gets
// metadata, robots, sitemap, llms.txt and JSON-LD back. Nothing here invents ratings or numbers.
export type Site = {
  name: string;
  url: string; // origin, no trailing slash
  title: string;
  description: string;
  /** One plain sentence: what it does and for whom (also feeds llms.txt). */
  summary?: string;
  paths?: string[]; // indexable paths, "/" first
  /** Extra llms.txt bullet links: [label, path-or-url, note]. */
  links?: [string, string, string?][];
  kind?: "Organization" | "SoftwareApplication" | "WebSite";
  applicationCategory?: string; // e.g. "FinanceApplication"
  operatingSystem?: string; // e.g. "Android"
  sameAs?: string[];
  /** Private / app screens: robots disallow all and no sitemap. */
  noindex?: boolean;
  /** FAQ pairs: only pass questions that are visible on the page. */
  faq?: [string, string][];
};

const abs = (s: Site, p: string) => (/^https?:/.test(p) ? p : s.url + (p === "/" ? "" : p));

// Search and AI crawlers are welcome on public sites.
export const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"];

export function robots(s: Site) {
  if (s.noindex) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: `${s.url}/sitemap.xml`,
    host: s.url,
  };
}

export function sitemap(s: Site) {
  const now = new Date();
  return (s.paths ?? ["/"]).map((p) => ({ url: abs(s, p), lastModified: now }));
}

/** "./" = the page being rendered, so subpages that inherit this from the layout keep their own canonical. */
export function metadata(s: Site, path = "./") {
  return {
    metadataBase: new URL(s.url),
    title: s.title,
    description: s.description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: s.name, title: s.title, description: s.description, url: path },
    twitter: { card: "summary_large_image", title: s.title, description: s.description },
    ...(s.noindex ? { robots: { index: false, follow: false } } : {}),
  } as const;
}

const label = (p: string) => (p === "/" ? "Home" : p.split("/").filter(Boolean).pop()!.replace(/[-_]/g, " ").replace(/^./, (c) => c.toUpperCase()));

export function llmsTxt(s: Site): string {
  const lines = [`# ${s.name}`, "", `> ${s.summary ?? s.description}`, "", "## Pages", ""];
  for (const p of s.paths ?? ["/"]) lines.push(`- [${label(p)}](${abs(s, p)})`);
  for (const [label, href, note] of s.links ?? []) lines.push(`- [${label}](${abs(s, href)})${note ? `: ${note}` : ""}`);
  return lines.join("\n") + "\n";
}

export function jsonLd(s: Site): object[] {
  const out: object[] = [{ "@context": "https://schema.org", "@type": "WebSite", name: s.name, url: s.url, description: s.description }];
  if (s.kind === "Organization") {
    out.push({ "@context": "https://schema.org", "@type": "Organization", name: s.name, url: s.url, description: s.description, ...(s.sameAs ? { sameAs: s.sameAs } : {}) });
  } else if (s.kind === "SoftwareApplication") {
    out.push({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: s.name,
      url: s.url,
      description: s.description,
      applicationCategory: s.applicationCategory ?? "UtilitiesApplication",
      ...(s.operatingSystem ? { operatingSystem: s.operatingSystem } : {}),
      publisher: { "@type": "Organization", name: "TVC - TheVibeCoder", url: "https://www.thevibecoder.co.in" },
    });
  }
  if (s.faq?.length)
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  return out;
}

/** Safe string for <script type="application/ld+json" dangerouslySetInnerHTML>. */
export const jsonLdHtml = (s: Site) => JSON.stringify(jsonLd(s)).replace(/</g, "\\u003c");
