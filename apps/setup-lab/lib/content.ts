export type SetupInfo = {
  slug: string; name: string; short: string; what: string[]; forms: string[]; rules: string; caveat?: string; mistakes: string[];
  credit: { text: string; href: string; licence: string };
};
export const FREE: SetupInfo[] = [
  {
    slug: "orb", name: "Opening Range Breakout", short: "The first stretch of a session sets a box. A close outside it is the event.",
    what: [
      "The opening range is the high and low of the first stretch of a session, usually the first 15 or 30 minutes. It is the market's first rough answer to where fair value sits that day.",
      "A breakout is a close beyond that box later in the session. Traders watch it because many people place orders at the same two lines.",
    ],
    forms: [
      "It can form on any day where the first stretch is tight and later flow pushes price out of it. It can also fail: price pokes out, finds no follow-through and slides back inside the box.",
      "The chart below shows the same idea at a coarser scale, one week at a time: Monday's range is the box, and a close beyond it on Tuesday to Thursday is the event.",
    ],
    rules: "Test rule: Monday's (first session of the week) high and low form the box. A close beyond it on a later day, not the last session, opens a trade in that direction at the next open. The trade exits at the last session's close of the week, or at the opposite side of the box.",
    caveat: "Free, long intraday history does not exist, so the 15-minute version is not tested here. The test uses daily bars and a weekly box. Treat it as the same idea at a different clock, not as proof about the intraday version.",
    mistakes: [
      "Trading a box that is already wide. A wide range leaves little room before the usual stop.",
      "Treating the first poke outside as the confirmation. A close beyond the box is a stricter test than a wick.",
      "Ignoring costs. Frequent entries mean frequent brokerage, tax and slippage, and they add up.",
      "Reading one clean example as a pattern. Look at the failures next to it.",
    ],
    credit: { text: "Opening-range idea and breakout framing: standard market-structure education; breakout test logic written from scratch for this site.", href: "https://github.com/je-suis-tm/quant-trading", licence: "Reference: je-suis-tm/quant-trading, Apache-2.0" },
  },
  {
    slug: "bollinger-squeeze", name: "Bollinger Squeeze", short: "Bands pinch tight. Calm sometimes comes before a bigger move, in either direction.",
    what: [
      "Bollinger Bands wrap a 20-session average with two lines two standard deviations either side. When price is calm the bands narrow. When it is wild they widen.",
      "A squeeze is when the band width falls to an unusually low level compared with its own recent past. Here: the lowest 10 percent of the last 126 sessions.",
    ],
    forms: [
      "It can form after a quiet stretch, when daily ranges shrink and the bands tighten. A close outside a band soon after is the event traders watch.",
      "The squeeze says the move may get bigger. It does not say which way, and many breakouts reverse straight away.",
    ],
    rules: "Test rule: a squeeze in any of the last 5 sessions, then a close above the upper band (long) or below the lower band (short). Enter at the next open. Exit when price closes back through the 20-session average, or after 30 sessions.",
    mistakes: [
      "Calling any tight band a squeeze. It has to be tight compared with its own history.",
      "Assuming a direction before price picks one.",
      "Holding on after price closes back inside the middle line. The test exits there.",
      "Forgetting that wide bands are the opposite condition: the volatility already happened.",
    ],
    credit: { text: "Bollinger band logic follows the approach in je-suis-tm/quant-trading, re-implemented from the description.", href: "https://github.com/je-suis-tm/quant-trading", licence: "Apache-2.0" },
  },
  {
    slug: "fair-value-gap", name: "Fair Value Gap", short: "Three candles, one clean gap. A price band the market skipped through.",
    what: [
      "A fair value gap, or FVG, is a three-candle pattern. The middle candle moves so fast that the first candle's high and the third candle's low do not overlap. The empty band between them is the gap.",
      "The idea is that price sometimes returns to fill part of that band. 'Sometimes' is the honest word.",
    ],
    forms: [
      "It can form after a sharp one-day move. If candle 3's low stays above candle 1's high, the gap is valid. If the wicks overlap, it is not, no matter how strong the middle candle looks.",
      "After it forms, price may come back into the band, ignore it or cut straight through. The examples show all three.",
    ],
    rules: "Test rule: a gap at least 0.1% wide. Place a limit order in the middle of the gap, valid for 5 sessions. Stop beyond the middle candle's extreme, target twice the stop distance. Both directions.",
    mistakes: [
      "Marking gaps that are not gaps. Check candle 1's high against candle 3's low, every time.",
      "Assuming every gap gets filled, or that a fill means a reversal.",
      "Using the same stop for every gap size. A tiny gap and a huge one are different animals.",
      "Stacking several gaps on one chart until something always looks like it worked.",
    ],
    credit: { text: "Fair value gap definition follows joshyattridge/smart-money-concepts.", href: "https://github.com/joshyattridge/smart-money-concepts", licence: "MIT" },
  },
];
export const LOCKED = [
  { name: "RSI Divergence", short: "Price makes a new extreme, momentum does not." },
  { name: "Break of Structure", short: "When the sequence of highs and lows changes." },
  { name: "MACD Crossover", short: "Two moving averages cross. Popular, and tested hard." },
];
export const NO_EDGE = "Most published strategies show no edge after costs.";
export const NO_EDGE_SRC = "An analysis of about 2,000 published strategies found no edge after costs (AlphaBot study).";
