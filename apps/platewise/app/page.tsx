import Image from "next/image";
import { Header, Footer, APP_URL } from "@/components/Chrome";
import { AppLink } from "@/components/Tracking";

function Ring({ size = 148 }: { size?: number }) {
  const r = 52, c = 2 * Math.PI * r, pct = 950 / 1896;
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" role="img" aria-label="950 of 1896 calories eaten">
      <circle cx="64" cy="64" r={r} fill="none" stroke="#E7DCC8" strokeWidth="12" />
      <circle className="ring-arc" cx="64" cy="64" r={r} fill="none" stroke="#E4572E" strokeWidth="12"
        strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)}
        style={{ ["--c" as string]: c, ["--o" as string]: c * (1 - pct) }} transform="rotate(-90 64 64)" />
      <text x="64" y="64" textAnchor="middle" className="ring-n">950</text>
      <text x="64" y="84" textAnchor="middle" className="ring-l">of 1896 kcal</text>
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow">Photo calorie and diet tracker</p>
            <h1>Snap your plate. Know your calories.</h1>
            <p className="lead">
              PlateWise names each dish on your plate, estimates the portion in bowls and pieces, and adds up calories and
              protein in seconds. Built for the food people actually eat: dal and rotis, dumplings, pasta, tacos, curries and
              stir-fries.
            </p>
            <div className="cta-row">
              <AppLink className="btn" href={APP_URL}>Open web app</AppLink>
              <AppLink className="btn btn-ghost" href={APP_URL}>Join the beta</AppLink>
            </div>
            <p className="muted small">Free to start. No ads. No tracking cookies.</p>
          </div>
          <div className="hero-art">
            <div className="phone float">
              <Image src="/01_today.png" alt="PlateWise Today screen showing 950 kcal eaten, 946 left, with breakfast and lunch logged" width={1080} height={1920} priority sizes="(max-width: 700px) 70vw, 320px" />
            </div>
            <div className="ring-card"><Ring /></div>
          </div>
        </section>

        <section className="strip" aria-labelledby="how">
          <div className="wrap"><h2 id="how" className="sec-h">From photo to calories in three steps</h2></div>
          <ol className="strip-track" tabIndex={0} aria-label="How PlateWise works, scrollable">
            {[
              ["1", "Snap", "Take a photo or pick one from your gallery. Or just type it: “2 aloo paratha with curd”.", "/02_photo_log.png", "Log a meal screen with Take photo and From gallery buttons"],
              ["2", "Dishes", "PlateWise names each dish and guesses the portion in katoris, rotis, plates or pieces. Unsure items are highlighted.", "/02_photo_log.png", "Detected dishes: paneer butter masala, jeera rice and butter naan with portion buttons"],
              ["3", "Calories", "Half portion or double? One tap. Calories and protein update and land in today’s log.", "/01_today.png", "Today screen with calorie progress bar and meals"],
            ].map(([n, t, d, img, alt]) => (
              <li key={n} className="step">
                <span className="num">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <div className="step-img"><Image src={img} alt={alt} width={540} height={960} sizes="260px" loading="eager" style={n === "2" ? { marginTop: -150 } : undefined} /></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap bento-sec" aria-labelledby="feat">
          <h2 id="feat" className="sec-h">A plan built on your body</h2>
          <div className="bento">
            <article className="card c-photo">
              <div className="txt">
                <h3>Photo log with tap-to-fix</h3>
                <p>Every dish gets a portion and a calorie count. Switch between half, 1x, 1.5x and 2x. Anything PlateWise is unsure about is highlighted so you can correct it in a tap.</p>
              </div>
              <Image loading="eager" src="/02_photo_log.png" alt="Log a meal screen with detected dishes and portion buttons" width={1080} height={1920} sizes="300px" />
            </article>
            <article className="card c-bmi">
              <h3>A goal from your BMI</h3>
              <p>Enter height, weight, age and activity. PlateWise shows your BMI on Asian cut-offs, sets a daily calorie and protein target, and keeps the pace safe: never below a safe intake, never faster than 1% of your weight a week.</p>
              <p className="big"><span>1%</span> weekly cap</p>
            </article>
            <article className="card c-prog">
              <div className="txt">
                <h3>See when you will get there</h3>
                <p>Your goal date, projected two ways: from your scale and from your food log. When they disagree, PlateWise tells you, usually a sign portions are being underestimated.</p>
                <p className="dates"><span>Scale <b>20 Mar</b></span><span>Log <b>27 Mar</b></span></p>
              </div>
              <Image src="/03_progress.png" alt="Progress screen with weight trend line and 14 day protein bars" width={1080} height={1920} sizes="300px" loading="eager" />
            </article>
            <article className="card c-region">
              <h3>Knows regional home cooking</h3>
              <p>Indian thalis and street food, East Asian noodles and dumplings, Mediterranean mezze, Mexican plates and everyday Western meals.</p>
              <ul className="chips" aria-label="Examples">
                {["Dal tadka", "Poha", "Ramen", "Falafel", "Burrito", "Pasta", "Pho", "Biryani"].map((x) => <li key={x}>{x}</li>)}
              </ul>
            </article>
            <article className="card c-priv">
              <h3>Private by design</h3>
              <p>No ads. No tracking cookies. Delete your account and everything with it from Settings at any time.</p>
            </article>
          </div>
        </section>

        <section className="band">
          <div className="wrap band-in">
            <div>
              <h2>Free to start.</h2>
              <p>PlateWise is in beta. Open it in your browser, sign in with Google and log your first plate in under a minute.</p>
            </div>
            <AppLink className="btn btn-light" href={APP_URL}>Open web app</AppLink>
          </div>
        </section>

        <section className="wrap note">
          <p className="muted small">PlateWise gives estimates, not medical advice. Talk to a doctor before big changes to how you eat, especially if you are pregnant, under 18 or managing a health condition. Meal photos are shrunk and stripped of location on your device before Google Gemini reads them; PlateWise does not keep them.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
