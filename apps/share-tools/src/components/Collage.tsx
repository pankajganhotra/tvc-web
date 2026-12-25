"use client";

import { track } from "@vercel/analytics";
import { useCallback, useEffect, useRef, useState } from "react";
import { LAYOUTS, drawCollage, loadPhoto, type Layout } from "@/lib/collage";
import { MotionConfig, motion } from "motion/react";
import { Download, ImagePlus, Share2 } from "lucide-react";
import { YEARS } from "@/lib/filters";
import { serif } from "@/app/fonts";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const MAX_PHOTOS = 9;
const SAMPLES = Array.from({ length: 9 }, (_, i) => `/samples/s${i + 1}.jpg`);
const LAYOUT_NAME: Record<Layout, string> = { grid: "Square grid", story: "Story 9:16" };

export function Collage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [photos, setPhotos] = useState<ImageBitmap[]>([]);
  const [sample, setSample] = useState(true);
  const [year, setYear] = useState(2016);
  const [layout, setLayout] = useState<Layout>("grid");
  const [error, setError] = useState("");
  const [fontReady, setFontReady] = useState(false);
  const [over, setOver] = useState(false);
  const [saved, setSaved] = useState(false);
  const font = serif.style.fontFamily;

  // Sample prints so the page opens on a real collage, not an empty box.
  useEffect(() => {
    let live = true;
    Promise.all(SAMPLES.map(async (u) => createImageBitmap(await (await fetch(u)).blob())))
      .then((b) => { if (live) setPhotos((old) => (old.length ? (b.forEach((x) => x.close()), old) : b)); })
      .catch(() => {});
    document.fonts.load(`92px ${font}`).catch(() => {}).then(() => live && setFontReady(true));
    return () => { live = false; };
  }, [font]);

  useEffect(() => {
    // One draw, once the display face is in; the sample preview renders at half size to keep the main thread free.
    if (canvasRef.current && photos.length && fontReady) drawCollage(canvasRef.current, photos, layout, year, font, sample ? 0.5 : 1);
  }, [photos, year, layout, font, fontReady, sample]);

  const onFiles = useCallback(async (list: FileList | null) => {
    if (!list || !list.length) return;
    setError("");
    try {
      const files = Array.from(list).filter((f) => f.type.startsWith("image/")).slice(0, MAX_PHOTOS);
      if (!files.length) throw new Error("no images");
      const bitmaps = await Promise.all(files.map(loadPhoto));
      setPhotos((old) => {
        old.forEach((b) => b.close());
        return bitmaps;
      });
      setSample(false);
    } catch {
      setError("Could not read those photos. Try JPG or PNG files.");
    }
  }, []);

  const toBlob = () =>
    new Promise<Blob | null>((res) => {
      const c = canvasRef.current;
      if (c) c.toBlob(res, "image/png");
      else res(null);
    });

  const download = async () => {
    const blob = await toBlob();
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `throwback-${year}-${layout}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const share = async () => {
    const blob = await toBlob();
    if (!blob) return;
    const file = new File([blob], `throwback-${year}.png`, { type: "image/png" });
    try {
      if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: `Throwback ${year}` });
      else await download();
    } catch {
      /* user cancelled the share sheet */
    }
  };

  const onDownload = async () => { track("throwback_download"); await download(); setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const n = photos.length;

  return (
    <MotionConfig reducedMotion="user">
      <section className="lab" aria-label="Throwback collage maker">
        <div className="order">
          <div className="step">
            <h2><b>1</b>Photos</h2>
            <label className={`drop${over ? " over" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
              onDrop={(e) => { e.preventDefault(); setOver(false); onFiles(e.dataTransfer.files); }}>
              <ImagePlus aria-hidden="true" />
              <span>
                <strong>{sample ? "Choose your photos" : `${n} photo${n > 1 ? "s" : ""} added. Change them`}</strong>
                <small>Pick or drop 1 to 9. They stay on this device.</small>
              </span>
              <input ref={inputRef} type="file" accept="image/*" multiple onChange={(e) => onFiles(e.target.files)} className="sr-only" />
            </label>
          </div>
          <div className="step">
            <h2 id="yr"><b>2</b>Year</h2>
            <ToggleGroup type="single" value={String(year)} onValueChange={(v) => v && setYear(Number(v))} aria-labelledby="yr" className="years">
              {YEARS.map((y) => (
                <ToggleGroupItem key={y} value={String(y)} className="year" aria-label={String(y)}>
                  {year === y && <motion.span layoutId="yearbg" className="bg" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                  <span>{y}</span>
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <div className="step">
            <h2 id="ly"><b>3</b>Size</h2>
            <ToggleGroup type="single" value={layout} onValueChange={(v) => v && setLayout(v as Layout)} aria-labelledby="ly" className="sizes">
              {(Object.keys(LAYOUTS) as Layout[]).map((k) => (
                <ToggleGroupItem key={k} value={k} className="size">
                  <i className={`thumb ${k}`} aria-hidden="true">{Array.from({ length: LAYOUTS[k].cols * LAYOUTS[k].rows }, (_, j) => <em key={j} />)}</i>
                  <span>{LAYOUT_NAME[k]}</span>
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          {error && <p role="alert" className="error">{error}</p>}
          {sample ? (
            <Button size="lg" className="btn primary" onClick={() => inputRef.current?.click()}><ImagePlus aria-hidden="true" />Use my photos</Button>
          ) : (
            <div className="acts">
              <motion.div whileTap={{ scale: 0.98 }}><Button size="lg" className="btn primary" onClick={onDownload}><Download aria-hidden="true" />{saved ? "Saved" : "Download PNG"}</Button></motion.div>
              <motion.div whileTap={{ scale: 0.98 }}><Button size="lg" variant="outline" className="btn" onClick={share}><Share2 aria-hidden="true" />Share</Button></motion.div>
            </div>
          )}
        </div>
        <figure className={`print ${layout}`}>
          <motion.div className="sheet" key={`${layout}-${year}`} initial={{ opacity: 0.55, filter: "saturate(0.2) brightness(1.15)" }} animate={{ opacity: 1, filter: "saturate(1) brightness(1)" }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <canvas ref={canvasRef} width={1080} height={1080} aria-label={`Collage preview, ${year} look, ${LAYOUT_NAME[layout]}`} />
          </motion.div>
          <figcaption>{sample ? "Sample photos from Unsplash. Add yours to make your own." : `Your ${year} print, ${LAYOUTS[layout].w} × ${LAYOUTS[layout].h} px.`}</figcaption>
        </figure>
      </section>
    </MotionConfig>
  );
}
