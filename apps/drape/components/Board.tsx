"use client";
import { useState } from "react";
import Image from "next/image";

/* Sample wardrobe: eight AI-generated garment photos, cut out the way Drape cuts out yours.
   Outfits are picked by hand to show the idea; they are not output from the app. */
type Piece = { id: string; name: string; w: number; h: number; slot: "top" | "layer" | "bottom" | "shoes" };
const PIECES: Piece[] = [
  { id: "shirt", name: "White oxford shirt", w: 429, h: 520, slot: "top" },
  { id: "tee", name: "Black tee", w: 461, h: 435, slot: "top" },
  { id: "kurta", name: "Indigo block-print kurta", w: 480, h: 490, slot: "top" },
  { id: "overshirt", name: "Olive overshirt", w: 480, h: 506, slot: "layer" },
  { id: "trousers", name: "Charcoal wide-leg trousers", w: 273, h: 520, slot: "bottom" },
  { id: "jeans", name: "Straight blue jeans", w: 312, h: 520, slot: "bottom" },
  { id: "loafers", name: "Tan loafers", w: 214, h: 270, slot: "shoes" },
  { id: "sneakers", name: "White sneakers", w: 230, h: 288, slot: "shoes" },
];
const BY = Object.fromEntries(PIECES.map((p) => [p.id, p]));

const LOOKS = [
  { id: "office", label: "Office", pick: ["shirt", "trousers", "loafers"], note: "Crisp shirt, soft trouser, leather shoe." },
  { id: "weekend", label: "Weekend", pick: ["tee", "overshirt", "jeans", "sneakers"], note: "The overshirt does the work of a jacket." },
  { id: "dinner", label: "Dinner out", pick: ["kurta", "trousers", "loafers"], note: "Print on top, a plain dark trouser below." },
  { id: "travel", label: "Travel day", pick: ["tee", "overshirt", "trousers", "sneakers"], note: "Pockets, layers and shoes you can walk in." },
];

export default function Board() {
  const [look, setLook] = useState(LOOKS[0]);
  const worn = look.pick.map((id) => BY[id]);
  const top = worn.find((p) => p.slot === "top")!;
  const layer = worn.find((p) => p.slot === "layer");
  const bottom = worn.find((p) => p.slot === "bottom")!;
  const shoes = worn.find((p) => p.slot === "shoes")!;

  return (
    <figure className="board" aria-labelledby="board-cap">
      <div className="looks" role="group" aria-label="Pick an occasion">
        {LOOKS.map((l) => (
          <button key={l.id} type="button" aria-pressed={l.id === look.id} onClick={() => setLook(l)}>{l.label}</button>
        ))}
      </div>

      <div className="fit" key={look.id} aria-live="polite">
        <p className="sr">{look.label}: {worn.map((p) => p.name).join(", ")}.</p>
        <div className={`fit-grid${layer ? " has-layer" : ""}`} aria-hidden="true">
          <Img p={top} cls="f-top" i={0} />
          {layer && <Img p={layer} cls="f-layer" i={1} />}
          <Img p={bottom} cls="f-bottom" i={2} />
          <Img p={shoes} cls="f-shoes" i={3} />
        </div>
        <p className="fit-note"><b>{look.label}.</b> {look.note}</p>
      </div>

      <ul className="rail" aria-label="Sample wardrobe">
        {PIECES.map((p) => (
          <li key={p.id} className={look.pick.includes(p.id) ? "on" : ""}>
            <Image src={`/wardrobe/${p.id}.webp`} alt={p.name} width={p.w} height={p.h} sizes="72px" />
          </li>
        ))}
      </ul>
      <figcaption id="board-cap">Sample wardrobe: garment photos made with an image model for this page, outfits picked by hand to show the idea.</figcaption>
    </figure>
  );
}

function Img({ p, cls, i }: { p: Piece; cls: string; i: number }) {
  return (
    <div className={`fit-piece ${cls}`} style={{ ["--i" as string]: i }}>
      <Image src={`/wardrobe/${p.id}.webp`} alt="" width={p.w} height={p.h} sizes="(max-width: 600px) 45vw, 240px" priority={i < 2} />
    </div>
  );
}
