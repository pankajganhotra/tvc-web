import type { Metadata } from "next";
import Link from "next/link";
import { Greeting } from "@/components/Greeting";

export const metadata: Metadata = {
  title: "Greeting Image Maker: free New Year greeting cards for WhatsApp",
  description:
    "Type your names and message, pick a theme, download a greeting image for WhatsApp or stories. Free, no login, no watermark, made in your browser.",
  alternates: { canonical: "/greeting" },
  openGraph: { title: "Greeting Image Maker", description: "Free greeting images for WhatsApp and stories. No signup.", url: "/greeting", type: "website" },
};

export default function Page() {
  return (
    <main>
      <header>
        <h1>Greeting image maker</h1>
        <p>Add your names and message, pick a theme, download. Free, no login, no watermark.</p>
        <nav><Link href="/">Throwback collage</Link></nav>
      </header>
      <Greeting />
      <footer>
        <p>Everything runs in your browser. Nothing you type is uploaded.</p>
        <p><a href="https://www.thevibecoder.co.in">TVC - TheVibeCoder</a></p>
      </footer>
    </main>
  );
}
