"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LAYOUTS, drawCollage, loadPhoto, type Layout } from "@/lib/collage";
import { MotionConfig, motion } from "motion/react";
import { YEARS } from "@/lib/filters";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const MAX_PHOTOS = 9;

export function Collage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [photos, setPhotos] = useState<ImageBitmap[]>([]);
  const [year, setYear] = useState(2016);
  const [layout, setLayout] = useState<Layout>("grid");
  const [error, setError] = useState("");

  useEffect(() => {
    if (canvasRef.current && photos.length) drawCollage(canvasRef.current, photos, layout, year);
  }, [photos, year, layout]);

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

  const has = photos.length > 0;
  const [over, setOver] = useState(false);
  const [saved, setSaved] = useState(false);
  const onDownload = async () => { await download(); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <MotionConfig reducedMotion="user">
      <section className="tool" aria-label="Throwback collage maker">
        <div className="side">
          <label className={`drop${over ? " over" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); onFiles(e.dataTransfer.files); }}>
            <strong>{has ? `${photos.length} photo${photos.length > 1 ? "s" : ""} added, tap to change` : "Choose photos"}</strong>
            <span>Or drop 1 to 9 photos here</span>
            <input type="file" accept="image/*" multiple onChange={(e) => onFiles(e.target.files)} hidden />
          </label>
          <div className="group">
            <p id="yr">Year</p>
            <ToggleGroup type="single" value={String(year)} onValueChange={(v) => v && setYear(Number(v))} aria-labelledby="yr" className="chips">
              {YEARS.map((y) => (
                <ToggleGroupItem key={y} value={String(y)} className="chip" aria-label={String(y)}>
                  {year === y && <motion.span layoutId="yearbg" className="bg" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                  <span>{y}</span>
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <div className="group">
            <p id="ly">Layout</p>
            <ToggleGroup type="single" value={layout} onValueChange={(v) => v && setLayout(v as Layout)} aria-labelledby="ly" className="seg">
              {Object.keys(LAYOUTS).map((k) => (
                <ToggleGroupItem key={k} value={k} className="segitem">
                  {layout === k && <motion.span layoutId="layoutbg" className="bg" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                  <span>{k === "grid" ? "Square grid" : "Story 9:16"}</span>
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          {error && <p role="alert" className="error">{error}</p>}
          {has ? (
            <div className="acts">
              <motion.div whileTap={{ scale: 0.98 }}><Button size="lg" className="btn primary" onClick={onDownload}>{saved ? "Saved" : "Download PNG"}</Button></motion.div>
              <motion.div whileTap={{ scale: 0.98 }}><Button size="lg" variant="outline" className="btn" onClick={share}>Share</Button></motion.div>
            </div>
          ) : null}
          <p className="hint">Your photos stay on your device. Nothing is uploaded.</p>
        </div>
        <motion.div className={`stage ${layout}`} key={`${layout}-${year}`} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
          {!has && <p className="empty">Your collage shows up here. Add a few photos to start.</p>}
          <canvas ref={canvasRef} className={has ? "" : "hidden"} aria-label="Collage preview" />
        </motion.div>
      </section>
    </MotionConfig>
  );
}
