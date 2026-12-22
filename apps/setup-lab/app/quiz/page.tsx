import type { Metadata } from "next";
import { Quiz } from "../../components/Quiz";
import { Disclaimer } from "../../components/Shell";
import { QUIZ } from "../../lib/data";

export const metadata: Metadata = { title: "Quiz: real setup or lookalike?", description: "Five historical Nifty 50 charts. Spot the valid setup. Score stays in your browser." };
export default function Page() {
  return (
    <div className="wrap page">
      <Disclaimer top />
      <p className="eyebrow">5 questions · historical charts only</p>
      <h1>Real setup or lookalike?</h1>
      <p className="lede">Each chart is real Nifty 50 history, frozen on 21 Sep 2026. Pick an answer to see why. Your score is saved in this browser only.</p>
      <Quiz questions={QUIZ} />
    </div>
  );
}
