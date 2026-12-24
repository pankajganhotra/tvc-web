/** Build a readable palette from one brand colour. All text pairs are >= 4.5:1. */
const hex = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const lum = (h: string) => { const [r, g, b] = hex(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const toHex = (r: number, g: number, b: number) => "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const mix = (a: string, b: string, t: number) => { const [p, q] = [hex(a), hex(b)]; return toHex(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t); };
export function palette(brand?: string) {
  const c = brand && /^#[0-9a-f]{6}$/i.test(brand) ? brand.toLowerCase() : "#1f6f6b";
  // darken until white text reads on it (buttons, dark bands)
  let strong = c; for (let i = 0; i < 12 && contrast(strong, "#ffffff") < 4.5; i++) strong = mix(strong, "#000000", 0.12);
  return {
    brand: strong,
    onBrand: "#ffffff",
    ink: mix(strong, "#000000", 0.78),
    paper: mix(c, "#ffffff", 0.94),
    soft: mix(c, "#ffffff", 0.86),
    line: mix(c, "#ffffff", 0.72),
    muted: mix(strong, "#000000", 0.5),
  };
}
export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 48);
export const waLink = (phone: string, text: string) => `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
