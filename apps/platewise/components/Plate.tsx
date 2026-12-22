"use client";
import { useState } from "react";

// The four dishes PlateWise read from the example lunch in the app screenshot
// (public/02_photo_log.png). Portion factors match lib/ui/log/log_screen.dart.
const DISHES = [
  { name: "Paneer butter masala", unit: "katori", kcal: 340, protein: 14 },
  { name: "Jeera rice", unit: "plate", kcal: 250, protein: 5 },
  { name: "Butter naan", unit: "piece", kcal: 260, protein: 7 },
  { name: "Cucumber raita", unit: "small bowl", kcal: 60, protein: 3, unsure: true },
];
const FACTORS: [string, number][] = [["½×", 0.5], ["1×", 1], ["1.5×", 1.5], ["2×", 2]];
const amount = (f: number, unit: string) => `${f === 0.5 ? "½" : f} ${unit}${f > 1 ? "s" : ""}`;

export function Plate() {
  const [f, setF] = useState<number[]>(DISHES.map(() => 1));
  const kcal = Math.round(DISHES.reduce((s, d, i) => s + d.kcal * f[i], 0));
  const protein = Math.round(DISHES.reduce((s, d, i) => s + d.protein * f[i], 0) * 10) / 10;

  return (
    <div className="plate">
      <ul className="dishes">
        {DISHES.map((d, i) => (
          <li key={d.name} className={d.unsure ? "dish unsure" : "dish"}>
            <div className="dish-top">
              <p className="dish-name">{d.name}</p>
              <p className="dish-meta num">
                {amount(f[i], d.unit)} · {Math.round(d.kcal * f[i])} kcal · {Math.round(d.protein * f[i] * 10) / 10} g protein
              </p>
              {d.unsure && <p className="dish-flag">PlateWise was not sure about this one. Check it.</p>}
            </div>
            <div className="seg" role="radiogroup" aria-label={`Portion of ${d.name}`}>
              {FACTORS.map(([label, v]) => (
                <button
                  key={label}
                  type="button"
                  role="radio"
                  aria-checked={f[i] === v}
                  onClick={() => setF((xs) => xs.map((x, j) => (j === i ? v : x)))}
                >
                  {label}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <aside className="label" aria-live="polite" aria-label="Totals for this plate">
        <p className="label-title">This plate</p>
        <p className="label-sub">Lunch · 4 dishes</p>
        <div className="label-kcal">
          <span>Calories</span>
          <span className="num" key={kcal}>{kcal}</span>
        </div>
        <div className="label-row">
          <span>Protein</span>
          <span className="num">{protein} g</span>
        </div>
        <ul className="label-lines">
          {DISHES.map((d, i) => (
            <li key={d.name}>
              <span>{d.name}</span>
              <span className="num">{Math.round(d.kcal * f[i])}</span>
            </li>
          ))}
        </ul>
        <p className="label-foot">Estimates from a photo, not lab values. Your daily target sets how much of the day this uses.</p>
      </aside>
    </div>
  );
}
