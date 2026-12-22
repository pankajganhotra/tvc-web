import type { Metadata } from "next";
import Link from "next/link";
import s from "../legal.module.css";

export const metadata: Metadata = { title: "Terms of Use - Brick Blocker" };

export default function Page() {
  return (
    <main className={s.wrap}>
      <Link href="/" className={s.back}>&larr; Brick Blocker</Link>
      <h1>Terms of Use</h1>
      <p>Last updated: December 2026.</p>
      <h2>Using the game</h2>
      <p>Brick Blocker is provided by TVC - TheVibeCoder for personal, non-commercial play. The app is currently in closed testing, so it may change, have bugs, or be removed at any time.</p>
      <h2>No warranty</h2>
      <p>The game is provided as is, without warranties of any kind. To the extent allowed by law, we are not liable for any loss arising from its use.</p>
      <h2>Ownership and credits</h2>
      <p>The game and this site belong to TVC - TheVibeCoder. Art and sound effects are by Kenney (kenney.nl) under the CC0 licence.</p>
      <h2>Privacy</h2>
      <p>See our <Link href="/privacy-policy">privacy policy</Link>. In short, we collect no personal data.</p>
    </main>
  );
}
