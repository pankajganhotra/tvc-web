import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HostApp from "../../../components/party/HostApp";
import { GAMES } from "../../../party/games";
import { getTheme } from "../../../party/themes";
import "../../party.css";

export async function generateMetadata({ params }: { params: Promise<{ game: string }> }): Promise<Metadata> {
  const g = GAMES[(await params).game];
  return g ? { title: `${g.title}: play it on a big screen with phones`, description: g.blurb } : {};
}

export default async function Page({ params, searchParams }: { params: Promise<{ game: string }>; searchParams: Promise<{ theme?: string; t?: string }> }) {
  const { game } = await params;
  if (!Object.hasOwn(GAMES, game)) notFound();
  const q = await searchParams;
  return <HostApp theme={getTheme(q.theme)} tkind={q.t ?? null} initial={[game]} />;
}
