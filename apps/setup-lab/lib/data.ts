import setupsJson from "../src/data/setups.json";
import quizJson from "../src/data/quiz.json";

export type Candle = [string, number, number, number, number];
export type Box = { i0: number; i1: number; lo: number | null; hi: number | null; label: string; kind: "range" | "gap" };
export type Marker = { i: number; label: string; kind: "signal" | "exit" };
export type Lines = Partial<Record<"up" | "mid" | "lo", (number | null)[]>>;
export type Example = {
  outcome: "worked" | "failed"; direction: "long" | "short"; entry: string; exit: string; movePct: number;
  instrument: string; candles: Candle[]; boxes: Box[]; markers: Marker[]; lines: Lines;
};
export type Stats = {
  trades: number; losing: number; maxDrawdownPct: number; returnAfterCostsPct: number; returnBeforeCostsPct: number;
  buyHoldPct: number; period: [string, string]; label: string;
};
export type Quiz = {
  id: string; setup: string; prompt: string; options: string[]; answer: number; candles: Candle[];
  hideAfter: number | null; boxes: Box[]; markers: Marker[]; lines: Lines; why: string;
};
export const SETUPS = setupsJson as unknown as {
  cutoff: string; costPerSidePct: number;
  setups: Record<string, { instruments: Record<string, Stats>; examples: Example[] }>;
};
export const QUIZ = quizJson as unknown as Quiz[];
export const DISCLAIMER = "Not SEBI registered. Education only, not investment advice. No buy/sell recommendations.";
export const CUTOFF_LABEL = "21 Sep 2026";
