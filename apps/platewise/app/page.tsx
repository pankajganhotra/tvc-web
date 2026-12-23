import Image from "next/image";
import { Header, Footer, APP_URL } from "@/components/Chrome";
import { AppLink } from "@/components/Tracking";
import { Plate } from "@/components/Plate";

const steps = [
  { n: "01", t: "Snap or type", d: "Take a photo, pick one from your gallery, or just write it: “2 aloo paratha with curd”." },
  { n: "02", t: "Check the dishes", d: "Each dish gets a name and a portion in katoris, rotis, plates or pieces. Anything PlateWise is unsure of is marked for you to check." },
  { n: "03", t: "Fix in a tap", d: "Ate half, or seconds? Tap ½×, 1.5× or 2× and the calories and protein land in today’s log." },
];

const plan: [string, string][] = [
  ["BMI on Asian cut-offs", "Enter height, weight, age and how active you are. PlateWise reads your BMI against the Asian ranges, where 18.5 to 22.9 is normal."],
  ["A daily target", "From that it sets a calorie and protein target for each day, and never sets it below a safe intake."],
  ["1% a week, at most", "Loss is capped at 1% of your body weight a week, so the plan stays one you can keep."],
  ["Two goal dates", "One projected from your scale, one from your food log. When they drift apart, portions are usually being underestimated."],
];

const cuisines = ["Dal tadka", "Poha", "Aloo paratha", "Biryani", "Ramen", "Pho", "Dumplings", "Falafel", "Burrito", "Pasta"];

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero">
          <div className="wrap hero-in">
            <div className="hero-copy">
              <h1>Snap your plate. Know your calories.</h1>
              <p className="lead">
                PlateWise names each dish in a photo of your meal, estimates the portion and adds up calories and protein.
                It knows home cooking: dal and rotis, dumplings, pasta, tacos, curries and stir-fries.
              </p>
              <div className="ctas">
                <AppLink className="btn" href={APP_URL}>Open the web app</AppLink>
                <a className="btn btn-quiet" href="#plate">Try a plate first</a>
              </div>
              <p className="fine">Free while in beta. No ads. Sign in with Google.</p>
            </div>
            <figure className="hero-shot">
              <Image src="/screens/today.webp" width={780} height={1387} priority sizes="(max-width: 820px) 78vw, 340px"
                alt="PlateWise Today screen: 950 kcal eaten of a 1896 kcal target, 29 of 91 g protein, with breakfast and lunch logged" />
            </figure>
          </div>
        </section>

        <section className="sec" id="plate" aria-labelledby="pl-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="pl-h">One lunch, read from a photo</h2>
              <p className="body">
                These are the four dishes PlateWise found in an example thali. Change a portion and the totals follow,
                the same way they do in the app.
              </p>
            </div>
            <Plate />
          </div>
        </section>

        <section className="sec" id="how" aria-labelledby="how-h">
          <div className="wrap how">
            <h2 id="how-h">From photo to log in three steps</h2>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s.n}>
                  <span className="step-n num" aria-hidden="true">{s.n}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec" id="plan" aria-labelledby="plan-h">
          <div className="wrap plan">
            <div>
              <h2 id="plan-h">A plan built on your body</h2>
              <dl className="facts">
                {plan.map(([t, d]) => (
                  <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
                ))}
              </dl>
            </div>
            <figure className="plan-shot">
              <Image src="/screens/progress.webp" width={780} height={1387} sizes="(max-width: 820px) 78vw, 320px"
                alt="Progress screen: weight trend toward the goal with projected dates from scale and food log, and 14 days of protein bars" />
            </figure>
          </div>
        </section>

        <section className="sec" aria-labelledby="cu-h">
          <div className="wrap cuisines">
            <h2 id="cu-h">Knows the food you actually eat</h2>
            <p className="body">Indian thalis and street food, East Asian noodles and dumplings, Mediterranean mezze, Mexican plates and everyday Western meals. For example:</p>
            <ul aria-label="Example dishes">
              {cuisines.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </section>

        <section className="sec" aria-labelledby="pv-h">
          <div className="wrap private">
            <h2 id="pv-h">Your meals stay yours</h2>
            <ul>
              <li>On your phone, each photo is shrunk and its location and camera data removed before Google Gemini reads it. PlateWise does not keep the photo.</li>
              <li>No ads, and no tracking cookies.</li>
              <li>Delete your account and everything in it from Settings at any time.</li>
            </ul>
            <a className="link" href="/privacy-policy">Read the privacy policy</a>
          </div>
        </section>

        <section className="close">
          <div className="wrap close-in">
            <div>
              <h2>Log your next plate in under a minute.</h2>
              <p>Open PlateWise in your browser and sign in with Google. It is free while in beta.</p>
            </div>
            <AppLink className="btn btn-invert" href={APP_URL}>Open the web app</AppLink>
          </div>
        </section>

        <section className="wrap note">
          <p>
            PlateWise gives estimates, not medical advice. Talk to a doctor before big changes to how you eat, especially if
            you are pregnant, under 18 or managing a health condition.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
