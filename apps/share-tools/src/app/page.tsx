import { Collage } from "@/components/Collage";

export default function Home() {
  return (
    <main>
      <nav className="top" aria-label="Site"><span className="brand"><i aria-hidden="true" />Throwback</span></nav>
      <header className="hero">
        <h1>Your <em>2016</em>, printed.</h1>
        <p>Pick up to nine photos and a year. You get a hazy, warm collage in that year&apos;s look, square or story size. Free, no login, no watermark.</p>
      </header>
      <Collage />
      <footer>
        <p>Your photos never leave your device. The collage is made in your browser and nothing is uploaded.</p>
        <p>Sample photos by Ilham Rahmansyah, Tina Rataj, Daniel Ebersole, Ben Moore, Jennifer Trovato, Kenneth Thewissen, Rula Sibai, Florian Klauer and Gozha Net on <a href="https://unsplash.com">Unsplash</a>.</p>
        <p><a href="https://www.thevibecoder.co.in">Made by TheVibeCoder</a></p>
      </footer>
    </main>
  );
}
