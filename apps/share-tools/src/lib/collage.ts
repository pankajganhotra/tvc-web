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

export function drawCollage(canvas: HTMLCanvasElement, photos: Source[], layout: Layout, year: number): void {
  const { w, h, cols, rows } = LAYOUTS[layout];
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;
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
  const tile = document.createElement("canvas");
  tile.width = tw;
  tile.height = th;
  const tctx = tile.getContext("2d", { willReadFrequently: true });
  if (!tctx) return;
  for (let i = 0; i < cols * rows; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    tctx.clearRect(0, 0, tw, th);
    if (photos.length) {
      drawCover(tctx, photos[i % photos.length], 0, 0, tw, th);
    } else {
      tctx.fillStyle = "#ccc";
      tctx.fillRect(0, 0, tw, th);
    }
    const data = tctx.getImageData(0, 0, tw, th);
    applyLook(data.data, tw, th, look);
    tctx.putImageData(data, 0, 0);
    ctx.drawImage(tile, padX + c * (tw + gap), padTop + r * (th + gap));
  }
  if (story) {
    ctx.fillStyle = "#2a2118";
    ctx.textAlign = "center";
    ctx.font = "700 110px system-ui, sans-serif";
    ctx.fillText(`Throwback ${year}`, w / 2, 135);
    ctx.font = "500 44px system-ui, sans-serif";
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
    ctx.font = "800 84px system-ui, sans-serif";
    ctx.fillText(String(year), w / 2, by + 85);
  }
}

export async function loadPhoto(file: File): Promise<ImageBitmap> {
  return createImageBitmap(file, { imageOrientation: "from-image" });
}
