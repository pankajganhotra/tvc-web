import type { Metadata } from "next";
import { BRAND } from "../../lib/brand";
import "../party.css";

export const metadata: Metadata = { title: "Privacy and fair play", description: "No accounts, nothing stored. Tambola here is for fun points only." };

export default function Page() {
  return (
    <main className="pt" style={{ maxWidth: 760, margin: "0 auto" }}>
      <h1 className="pt-title">Privacy and fair play</h1>
      <h2 style={{ marginTop: 32 }}>What we keep</h2>
      <p>Nothing. There are no accounts. The names you type and your game moves travel live between the big screen and the phones in the room, and are gone when the host closes the tab. We do not store them, and we do not sell or share anything. The only things saved are on your own device: a random seat id so a page reload keeps your place.</p>
      <h2 style={{ marginTop: 32 }}>Tambola is for fun</h2>
      <p>Tambola in {BRAND.name} scores fun points only. There is no entry fee, no stake and no cash or money prize, and the points have no value outside the evening.</p>
      <h2 style={{ marginTop: 32 }}>Who can see what</h2>
      <p>Rooms are casual. Do not type anything private as a name or a guess. Anyone who knows the four-letter code while the room is open can join it.</p>
    </main>
  );
}
