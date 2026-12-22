export type Look = {
  year: number;
  brightness: number; // added, -1..1
  contrast: number; // 1 = unchanged
  saturation: number; // 1 = unchanged
  warmth: number; // +red / -blue, -1..1
  fade: number; // lifts the blacks, 0..1
  vignette: number; // 0..1
  grain: number; // 0..1
};

export const YEARS = [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019] as const;

const BASE = { brightness: 0, contrast: 1, saturation: 1, warmth: 0, fade: 0, vignette: 0, grain: 0 };

// Original looks, loosely inspired by how each year's feeds felt. No third-party presets.
const LOOKS: Record<number, Omit<Look, "year">> = {
  2012: { ...BASE, brightness: 0.02, contrast: 1.25, saturation: 1.3, warmth: 0.12, vignette: 0.55 },
  2013: { ...BASE, brightness: 0.05, contrast: 1.1, saturation: 1.15, warmth: 0.2, vignette: 0.35, fade: 0.08 },
  2014: { ...BASE, brightness: 0.06, contrast: 0.95, saturation: 0.9, warmth: 0.1, fade: 0.2, vignette: 0.2 },
  2015: { ...BASE, brightness: 0.04, contrast: 0.9, saturation: 0.8, warmth: 0.05, fade: 0.28, grain: 0.1 },
  2016: { ...BASE, brightness: 0.08, contrast: 0.88, saturation: 0.85, warmth: 0.16, fade: 0.32, vignette: 0.15, grain: 0.18 },
  2017: { ...BASE, brightness: 0.07, contrast: 1.05, saturation: 0.95, warmth: -0.1, fade: 0.12 },
  2018: { ...BASE, brightness: -0.02, contrast: 1.08, saturation: 0.7, warmth: -0.04, fade: 0.1, grain: 0.1 },
  2019: { ...BASE, brightness: 0.05, contrast: 1.02, saturation: 1.1, warmth: 0.14, fade: 0.14, vignette: 0.1 },
};

export function lookFor(year: number): Look {
  return { year, ...(LOOKS[year] ?? LOOKS[2016]) };
}

const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v);

/** Deterministic noise so grain looks the same on every render. */
function noise(i: number): number {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x) - 0.5;
}

/** Pixel-level filter (works in every browser, unlike ctx.filter which iOS Safari lacks). */
export function applyLook(data: Uint8ClampedArray, w: number, h: number, look: Look): void {
  const { brightness, contrast, saturation, warmth, fade, vignette, grain } = look;
  const cx = w / 2;
  const cy = h / 2;
  const maxD = Math.hypot(cx, cy);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      let r = data[i] + brightness * 255;
      let g = data[i + 1] + brightness * 255;
      let b = data[i + 2] + brightness * 255;
      r = (r - 128) * contrast + 128;
      g = (g - 128) * contrast + 128;
      b = (b - 128) * contrast + 128;
      const l = 0.299 * r + 0.587 * g + 0.114 * b;
      r = l + (r - l) * saturation + warmth * 40;
      g = l + (g - l) * saturation + warmth * 8;
      b = l + (b - l) * saturation - warmth * 40;
      if (fade > 0) {
        r = r * (1 - fade * 0.5) + fade * 70;
        g = g * (1 - fade * 0.5) + fade * 62;
        b = b * (1 - fade * 0.5) + fade * 74;
      }
      if (vignette > 0) {
        const d = Math.hypot(x - cx, y - cy) / maxD;
        const k = 1 - vignette * d * d * 0.9;
        r *= k;
        g *= k;
        b *= k;
      }
      if (grain > 0) {
        const n = noise(i) * grain * 60;
        r += n;
        g += n;
        b += n;
      }
      data[i] = clamp(r);
      data[i + 1] = clamp(g);
      data[i + 2] = clamp(b);
    }
  }
}
