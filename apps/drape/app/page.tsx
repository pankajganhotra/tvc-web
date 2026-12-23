import Image from "next/image";
import { Header, Footer, EARLY } from "@/components/Chrome";
import Board from "@/components/Board";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero">
          <div className="wrap hero-in">
            <div className="hero-copy">
              <p className="status"><span className="dot" aria-hidden="true" />Android app in development. Not on Google Play yet.</p>
              <h1>Get dressed from the clothes you <em>already own.</em></h1>
              <p className="lede">
                Photograph your clothes once. Drape cuts each piece out, sorts it into your wardrobe and puts outfits
                together for where you are going, so the shirt at the back of the shelf gets worn again.
              </p>
              <div className="cta-row">
                <a className="btn" href={EARLY}>Get early access</a>
                <a className="link" href="#how">How it works</a>
              </div>
            </div>
            <Board />
          </div>
        </section>

        <section id="how" className="band">
          <div className="wrap">
            <h2>Snap it, cut it out, wear it.</h2>
            <ol className="steps">
              <li>
                <figure className="snap">
                  <Image src="/wardrobe/kurta-snap.webp" alt="A generated photo of a kurta laid flat on a grey floor" width={560} height={700} sizes="(max-width: 700px) 44vw, 260px" />
                  <Image src="/wardrobe/kurta.webp" alt="The same kurta cut out from the background" width={480} height={490} sizes="(max-width: 700px) 44vw, 260px" />
                  <figcaption>Sample photo made with an image model, cut out with rembg</figcaption>
                </figure>
                <span className="n">01</span>
                <h3>Snap</h3>
                <p>Lay a piece flat and take one photo. A plain floor or bedsheet works best.</p>
              </li>
              <li>
                <span className="n">02</span>
                <h3>Cut out and sort</h3>
                <p>The background is removed on your phone, then each piece is recognised and filed: tops, layers, bottoms, shoes.</p>
              </li>
              <li>
                <span className="n">03</span>
                <h3>Style</h3>
                <p>Pick where you are going and Drape builds an outfit from your own wardrobe, not from a shop.</p>
              </li>
            </ol>
          </div>
        </section>

        <section id="photos" className="band">
          <div className="wrap split">
            <div>
              <h2>Your photos, plainly.</h2>
              <p className="muted">Exactly what will happen to a photo of your clothes, as the app is being built.</p>
            </div>
            <dl className="facts">
              <div><dt>On your phone</dt><dd>Google ML Kit cuts the garment out of the photo before anything leaves the device.</dd></div>
              <div><dt>Sent, encrypted</dt><dd>The cut-out goes over an encrypted connection to our image-analysis service, only to recognise the garment.</dd></div>
              <div><dt>Never used</dt><dd>To identify you, shared with anyone else, or sold.</dd></div>
              <div><dt>Not needed</dt><dd>An account. Drape has no sign-up and no ads.</dd></div>
            </dl>
          </div>
        </section>

        <section className="end">
          <div className="wrap end-in">
            <h2>Want to try it first?</h2>
            <p>Write to us and we will send you the test build when it is ready.</p>
            <a className="btn" href={EARLY}>Get early access</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
