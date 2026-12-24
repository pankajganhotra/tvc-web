import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProspect } from "@/lib/db";
import { LAYOUT_OF } from "@/lib/types";
import { palette } from "@/lib/palette";
import { Beacon } from "@/components/beacon";
import { Booking, Food, Store } from "@/components/layouts";

export const dynamic = "force-dynamic";
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await getProspect((await params).slug);
  return { title: p ? `${p.name}: a concept by TVC` : "Not found", robots: { index: false, follow: false } };
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const p = await getProspect(slug);
  if (!p) notFound();
  const c = palette(p.brand);
  const layout = LAYOUT_OF[p.type] ?? "booking";
  const L = { booking: Booking, food: Food, store: Store }[layout];
  const style = { "--brand": c.brand, "--on-brand": c.onBrand, "--ink": c.ink, "--paper": c.paper, "--soft": c.soft, "--line": c.line, "--muted": c.muted, "--f-display": `var(--f-${layout})` } as React.CSSProperties;
  return (
    <div className={`site ${layout}`} style={style}>
      <L p={p} />
      <p className="concept">Concept by TVC, not the official site · <a href={`mailto:hello@thevibecoder.co.in?subject=${encodeURIComponent("Remove demo " + slug)}`}>Remove</a></p>
      <Beacon slug={slug} />
    </div>
  );
}
