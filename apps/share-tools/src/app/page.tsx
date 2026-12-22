import { Collage } from "@/components/Collage";

export default function Home() {
  return (
    <main>
      <div className="top"><i aria-hidden="true" />Throwback</div>
      <header>
        <h1>Throwback collage maker</h1>
        <p>Pick your photos, choose a year, get a retro collage. Free, no login, no watermark.</p>
      </header>
      <Collage />
      <footer>
        <p>Your photos never leave your device. Everything runs in your browser.</p>
        <p>
          <a href="https://www.thevibecoder.co.in">Made by TheVibeCoder</a>
        </p>
      </footer>
    </main>
  );
}
