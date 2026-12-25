/** Owner project tracker (TVC-58): groups the Paperclip snapshot into projects, in plain English. */
export type Issue = {
  identifier: string;
  title: string;
  status: string;
  assignee: string | null;
  blocked_on: string | null;
  blocked_action: string | null;
  last_comment: string | null;
  parent_identifier: string | null;
  priority?: string | null;
  issue_updated_at: string;
};

/** Listed in match order (first rule that fits wins); `rank` is the order shown on the page. */
export const GROUPS = [
  { key: "design", rank: 11, name: "Design and fonts", links: [], re: /\bfonts?\b|readable (fonts|type)/i },
  { key: "sitekeeper", rank: 1, name: "Sitekeeper (website manager)", links: [{ label: "Open", href: "https://cms.thevibecoder.co.in" }], re: /\bcms\b|sitekeeper/i },
  { key: "realestate", rank: 3, name: "Real estate 3D", links: [], re: /real estate (3d|offer)|3d real estate|lead crm/i },
  { key: "games", rank: 4, name: "Games", links: [], re: /\bgames?\b|kafila|caravan dash|crumble|brick ?blocker|tamasha|fooled you|knockout/i },
  { key: "products", rank: 6, name: "Products and demand tests", links: [{ label: "Invoice tool", href: "https://invoice.thevibecoder.co.in" }, { label: "Setup Lab", href: "https://setuplab.thevibecoder.co.in" }], re: /demand|saas|ideas?\b|invoice|pill|widget|setup lab|road trip|short-series|useful tools/i },
  { key: "freelance", rank: 0, name: "Freelance and client work", links: [{ label: "Portfolio", href: "https://www.thevibecoder.co.in/work" }], re: /freelance|outreach|proposal|site rescue|perfect ?homes|divine leaf|truelancer|upwork|plan week|demo (sites|maker)|chat add-on/i },
  { key: "templates", rank: 2, name: "App templates", links: [{ label: "Portfolio", href: "https://www.thevibecoder.co.in/work" }], re: /template|designer sign-off|hero|design bar|storyboard/i },
  { key: "reelfarm", rank: 7, name: "Reelfarm and channels", links: [], re: /reelfarm|reels?\b|toon|thumbnail|clips?\b|profile art|social profile|channel|episode|caption|video|\bstory\b|shorts\b|kahani|itihaas|pihu|instagram|\big\b|tear-jerker|product ads/i },
  { key: "apps", rank: 5, name: "Apps", links: [{ label: "All apps", href: "/admin" }], re: /settle up|lifafa|blessbox|platewise|openpace|hisaab|drape|\bkyc\b|\bapps?\b|admob|play\b|intro sites|closed testers|ui pass|products:|flutter/i },
  { key: "money", rank: 9, name: "Money", links: [], re: /money|revenue|analytics|monetiz/i },
  { key: "sites", rank: 8, name: "Our websites and tools", links: [{ label: "Website", href: "https://www.thevibecoder.co.in" }], re: /thevibecoder|tvc (site|website)|websites?|landing|vercel|\bseo\b|web apps|portal/i },
] as const;
export const OTHER = { key: "other", rank: 12, name: "Everything else", links: [] as { label: string; href: string }[] };

/** Strips ticket numbers so headlines read as plain English. */
export const plain = (s: string) =>
  s.replace(/\bTVCA?-\d+\b[:,]?\s*/g, "").replace(/\(\s*(from|due)[^)]*\)/gi, "").replace(/^W\d+\s+/, "").replace(/\s{2,}/g, " ").trim();

export function groupOf(i: Pick<Issue, "title">) {
  return GROUPS.find((g) => g.re.test(i.title)) ?? OTHER;
}

export type Summary = {
  key: string; name: string; links: readonly { label: string; href: string }[];
  done: number; total: number;
  moving: Issue[]; blocked: Issue[]; inReview: Issue[]; updatedAt: string | null;
};

export function summarize(issues: Issue[]): Summary[] {
  const by = new Map<string, { g: { key: string; rank: number; name: string; links: readonly { label: string; href: string }[] }; items: Issue[] }>();
  for (const i of issues) {
    const g = groupOf(i);
    if (!by.has(g.key)) by.set(g.key, { g, items: [] });
    by.get(g.key)!.items.push(i);
  }
  return [...by.values()]
    .sort((a, b) => a.g.rank - b.g.rank)
    .map(({ g, items }) => ({
      key: g.key, name: g.name, links: g.links,
      done: items.filter((i) => i.status === "done").length, total: items.length,
      moving: items.filter((i) => i.status === "in_progress"),
      inReview: items.filter((i) => i.status === "in_review"),
      blocked: items.filter((i) => i.status === "blocked"),
      updatedAt: items.map((i) => i.issue_updated_at).sort().at(-1) ?? null,
    }));
}

/** Owner-blocked items with the one action needed, newest first. */
export const needsOwner = (issues: Issue[]) =>
  issues.filter((i) => i.status === "blocked" && i.blocked_on === "OWNER").sort((a, b) => b.issue_updated_at.localeCompare(a.issue_updated_at));


// Owner 2026-12-20: each ongoing task shows as a card with a stage tracker and sub-task progress.
export const STAGES = ["Queued", "Working", "Review", "Done"] as const;

export function progressOf(i: Issue, all: Issue[]) {
  const stage = i.status === "done" ? 3 : i.status === "in_review" ? 2 : i.status === "in_progress" || i.status === "blocked" ? 1 : 0;
  const subs = all.filter((x) => x.parent_identifier === i.identifier && x.status !== "cancelled");
  return { stage, stuck: i.status === "blocked", subDone: subs.filter((x) => x.status === "done").length, subTotal: subs.length };
}
