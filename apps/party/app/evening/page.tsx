import type { Metadata } from "next";
import HostApp from "../../components/party/HostApp";
import { getTheme } from "../../party/themes";
import "../party.css";

export const metadata: Metadata = { title: "Plan your evening of party games", description: "Pick games, open a room, and play them one after another on one big screen with one running score. Phones join with a code." };

export default async function Page({ searchParams }: { searchParams: Promise<{ theme?: string; t?: string }> }) {
  const q = await searchParams;
  return <HostApp theme={getTheme(q.theme)} tkind={q.t ?? null} />;
}
