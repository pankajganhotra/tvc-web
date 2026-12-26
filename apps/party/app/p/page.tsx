import type { Metadata } from "next";
import PhoneApp from "../../components/party/PhoneApp";
import { getTheme } from "../../party/themes";
import "../party.css";

export const metadata: Metadata = { title: "Join the evening", description: "Type the four letters from the big screen to join the games.", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ code?: string; theme?: string; t?: string }> }) {
  const q = await searchParams;
  return <PhoneApp theme={getTheme(q.theme)} code={(q.code ?? "").replace(/[^a-z]/gi, "").slice(0, 4)} tkind={q.t ?? null} />;
}
