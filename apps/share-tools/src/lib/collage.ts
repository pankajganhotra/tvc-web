import { applyLook, lookFor } from "./filters";

export type Layout = "grid" | "story";

export const LAYOUTS: Record<Layout, { label: string; w: number; h: number; cols: number; rows: number }> = {
  grid: { label: "3×3 grid (square)", w: 1080, h: 1080, cols: 3, rows: 3 },
  story: { label: "Story (9:16)", w: 1080, h: 1920, cols: 2, rows: 3 },
};

export type Source = CanvasImageSource & { width: number; height: number };

function drawCover(ctx: CanvasRenderingContext2D, img: Source, x: number, y: number, w: number, h: number) {
  const s = Math.max(w / img.width, h / img.height);
  const sw = w / s;
  const sh = h / s;
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}

export function drawCollage(canvas: HTMLCanvasElement, photos: Source[], layout: Layout, year: number, font = "system-ui, sans-serif", scale = 1): void {
  const { w, h, cols, rows } = LAYOUTS[layout];
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;
  ctx.setTransform(scale, 0, 0, scale, 0, 0); // draw in 1080-wide units; scale < 1 only for the sample preview
  const look = lookFor(year);
  const story = layout === "story";
  const gap = story ? 12 : 6;
  const padX = story ? 48 : 0;
  const padTop = story ? 200 : 0;
  const padBottom = story ? 220 : 0;
  ctx.fillStyle = story ? "#f4ead8" : "#fff";
  ctx.fillRect(0, 0, w, h);
  const tw = Math.floor((w - padX * 2 - gap * (cols - 1)) / cols);
  const th = Math.floor((h - padTop - padBottom - gap * (rows - 1)) / rows);
  const pw = Math.round(tw * scale);
  const ph = Math.round(th * scale);
  const tile = document.createElement("canvas");
  tile.width = pw;
  tile.height = ph;
  const tctx = tile.getContext("2d", { willReadFrequently: true });
  if (!tctx) return;
  for (let i = 0; i < cols * rows; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    tctx.clearRect(0, 0, pw, ph);
    if (photos.length) {
      drawCover(tctx, photos[i % photos.length], 0, 0, pw, ph);
    } else {
      tctx.fillStyle = "#ccc";
      tctx.fillRect(0, 0, pw, ph);
    }
    const data = tctx.getImageData(0, 0, pw, ph);
    applyLook(data.data, pw, ph, look);
    tctx.putImageData(data, 0, 0);
    ctx.drawImage(tile, padX + c * (tw + gap), padTop + r * (th + gap), tw, th);
  }
  if (story) {
    ctx.fillStyle = "#2a2118";
    ctx.textAlign = "center";
    ctx.font = `400 120px ${font}`;
    ctx.fillText(`Throwback ${year}`, w / 2, 135);
    ctx.font = `400 48px ${font}`;
    ctx.fillText("the good old days", w / 2, h - 110);
  } else {
    // year badge in the centre tile
    const bw = 260;
    const bh = 110;
    const bx = (w - bw) / 2;
    const by = (h - bh) / 2;
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = "#2a2118";
    ctx.textAlign = "center";
    ctx.font = `400 92px ${font}`;
    ctx.fillText(String(year), w / 2, by + 85);
  }
}

export async function loadPhoto(file: File): Promise<ImageBitmap> {
  return createImageBitmap(file, { imageOrientation: "from-image" });
}
