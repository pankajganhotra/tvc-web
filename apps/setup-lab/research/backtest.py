"""Offline backtests -> ../src/data/*.json. Run: python backtest.py  (needs requirements.txt)
Engine: backtesting.py (AGPL-3.0), used offline only; its code is not shipped.
Pattern logic follows je-suis-tm/quant-trading (Apache-2.0, Bollinger) and
joshyattridge/smart-money-concepts (MIT, fair value gap), re-implemented here in pandas.
Costs per side: brokerage 0.01% + STT (avg) 0.01% + slippage 0.02% = 0.04%."""
import json, pathlib, warnings
import numpy as np, pandas as pd
from backtesting import Backtest, Strategy
warnings.filterwarnings("ignore")
HERE = pathlib.Path(__file__).parent
OUT = HERE.parent / "src" / "data"
OUT.mkdir(parents=True, exist_ok=True)
COST = 0.0004

def load(name):
    j = json.loads((HERE / "data" / f"{name}.json").read_text())
    d = pd.DataFrame(j["rows"], columns=["date", "Open", "High", "Low", "Close"])
    d["date"] = pd.to_datetime(d["date"]); return d.set_index("date")

# ---------- signals (arrays aligned to the frame) ----------
def sig_orb(d):
    """Weekly opening range: range of the week's first session. Close beyond it later in the week."""
    wk = d.index.isocalendar().week.values + d.index.isocalendar().year.values * 100
    s = pd.Series(wk, index=d.index)
    first = s != s.shift(1); last = s != s.shift(-1)
    hi = d["High"].where(first).ffill(); lo = d["Low"].where(first).ffill()
    live = ~first
    long_ = live & (d["Close"] > hi) & ~last
    short = live & (d["Close"] < lo) & ~last
    return dict(long=long_.values, short=short.values, last=last.values, hi=hi.values, lo=lo.values, first=first.values)

def bb(d, n=20, k=2):
    m = d["Close"].rolling(n).mean(); sd = d["Close"].rolling(n).std(ddof=0)
    return m + k * sd, m, m - k * sd
def sig_boll(d):
    up, mid, lo = bb(d)
    bw = (up - lo) / mid
    squeeze = bw <= bw.rolling(126).quantile(0.10)
    recent = squeeze.rolling(5).max().shift(1).fillna(0).astype(bool)
    return dict(long=(recent & (d["Close"] > up)).values, short=(recent & (d["Close"] < lo)).values,
                up=up.values, mid=mid.values, lo=lo.values, bw=bw.values, squeeze=squeeze.values)

def sig_fvg(d):
    h, l = d["High"].values, d["Low"].values
    n = len(d); bull = np.zeros(n, bool); bear = np.zeros(n, bool)
    gtop = np.full(n, np.nan); gbot = np.full(n, np.nan)
    for i in range(2, n):
        if l[i] > h[i - 2] and (l[i] - h[i - 2]) / h[i - 2] >= 0.001:
            bull[i] = True; gtop[i] = l[i]; gbot[i] = h[i - 2]
        elif h[i] < l[i - 2] and (l[i - 2] - h[i]) / l[i - 2] >= 0.001:
            bear[i] = True; gtop[i] = l[i - 2]; gbot[i] = h[i]
    return dict(bull=bull, bear=bear, top=gtop, bot=gbot)

# ---------- strategies ----------
class ORB(Strategy):
    S = None
    def init(self): self.i = 0
    def next(self):
        i = len(self.data) - 1; S = self.S
        if self.position and S["last"][i]: self.position.close(); return
        if self.position or i + 1 >= len(S["last"]): return
        if S["long"][i]: self.buy(size=0.95, sl=S["lo"][i])
        elif S["short"][i]: self.sell(size=0.95, sl=S["hi"][i])

class Boll(Strategy):
    S = None
    def init(self): self.entry_i = 0
    def next(self):
        i = len(self.data) - 1; S = self.S; c = self.data.Close[-1]
        if self.position:
            held = i - self.entry_i
            if (self.position.is_long and c < S["mid"][i]) or (self.position.is_short and c > S["mid"][i]) or held >= 30:
                self.position.close()
            return
        if S["long"][i]: self.buy(size=0.95); self.entry_i = i + 1
        elif S["short"][i]: self.sell(size=0.95); self.entry_i = i + 1

class FVG(Strategy):
    S = None
    def init(self): self.placed = 0
    def next(self):
        i = len(self.data) - 1; S = self.S
        for o in list(self.orders):
            if not o.is_contingent and i - self.placed >= 5: o.cancel()
        if self.position or self.orders or i < 2: return
        mid_c_lo, mid_c_hi = self.data.Low[-2], self.data.High[-2]
        if S["bull"][i]:
            entry = (S["top"][i] + S["bot"][i]) / 2; sl = mid_c_lo
            if sl < entry: self.buy(size=0.5, limit=entry, sl=sl, tp=entry + 2 * (entry - sl)); self.placed = i
        elif S["bear"][i]:
            entry = (S["top"][i] + S["bot"][i]) / 2; sl = mid_c_hi
            if sl > entry: self.sell(size=0.5, limit=entry, sl=sl, tp=entry - 2 * (sl - entry)); self.placed = i

SETUPS = {"orb": (ORB, sig_orb), "bollinger-squeeze": (Boll, sig_boll), "fair-value-gap": (FVG, sig_fvg)}

def run(d, strat, sig, commission):
    cls = type(strat.__name__, (strat,), {"S": sig})
    bt = Backtest(d, cls, cash=10_000_000, commission=commission, exclusive_orders=True, finalize_trades=True)
    st = bt.run(); return st

def summarise(d, strat, sig):
    a = run(d, strat, sig, COST); b = run(d, strat, sig, 0.0)
    t = a["_trades"]; n = int(a["# Trades"])
    return dict(trades=n, losing=int((t["PnL"] < 0).sum()), maxDrawdownPct=round(float(a["Max. Drawdown [%]"]), 1),
                returnAfterCostsPct=round(float(a["Return [%]"]), 1), returnBeforeCostsPct=round(float(b["Return [%]"]), 1),
                buyHoldPct=round(float(a["Buy & Hold Return [%]"]), 1),
                avgTradePct=round(float(t["ReturnPct"].mean() * 100), 2) if n else 0.0,
                period=[d.index[0].strftime("%Y-%m-%d"), d.index[-1].strftime("%Y-%m-%d")]), a["_trades"]

def candles(d, i0, i1):
    w = d.iloc[i0:i1]; return [[x.strftime("%Y-%m-%d"), *[round(float(v), 1) for v in r]] for x, r in zip(w.index, w.values)]

def pick(trades, d, lo="2017-06-01", hi="2025-06-30"):
    t = trades[(trades["EntryTime"] >= lo) & (trades["EntryTime"] <= hi)].copy()
    t["r"] = t["ReturnPct"]
    win = t[t["r"] > 0].sort_values("r"); los = t[t["r"] < 0].sort_values("r")
    out = []
    if len(win): out.append(("worked", win.iloc[len(win) * 2 // 3]))
    if len(los): out.append(("failed", los.iloc[len(los) // 3]))
    rest = t.drop([x[1].name for x in out]); rest = rest[(rest["EntryTime"] > "2021-01-01")]
    if len(rest): out.append(("worked" if rest.iloc[len(rest) // 2]["r"] > 0 else "failed", rest.iloc[len(rest) // 2]))
    return out

def ex_common(d, kind, tr, sig, name):
    ei = d.index.get_loc(tr["EntryTime"]); xi = d.index.get_loc(tr["ExitTime"])
    return ei, xi

result = {"cutoff": "2026-09-21", "costPerSidePct": COST * 100, "setups": {}}
for slug, (strat, fn) in SETUPS.items():
    result["setups"][slug] = {"instruments": {}, "examples": []}
    for name, label in [("nifty50", "Nifty 50"), ("banknifty", "Bank Nifty")]:
        d = load(name); sig = fn(d)
        s, tr = summarise(d, strat, sig); s["label"] = label
        result["setups"][slug]["instruments"][name] = s
        if name != "nifty50": continue
        for outcome, t in pick(tr, d):
            ei, xi = d.index.get_loc(t["EntryTime"]), d.index.get_loc(t["ExitTime"])
            direction = "long" if t["Size"] > 0 else "short"
            ex = dict(outcome=outcome, direction=direction, entry=t["EntryTime"].strftime("%Y-%m-%d"),
                      exit=t["ExitTime"].strftime("%Y-%m-%d"), movePct=round(float(t["ReturnPct"] * 100) - 2 * COST * 100, 2),
                      instrument="Nifty 50", boxes=[], markers=[], lines={})
            sidx = ei - 1  # signal bar = bar before the fill
            if slug == "orb":
                fi = sidx
                while fi > 0 and not sig["first"][fi]: fi -= 1
                i0, i1 = fi - 6, max(xi, sidx) + 6
                ex["boxes"] = [dict(i0=fi - i0, i1=xi - i0 + 1, lo=round(float(sig["lo"][sidx]), 1), hi=round(float(sig["hi"][sidx]), 1), label="Monday's range (the 'opening range')", kind="range")]
                ex["markers"] = [dict(i=sidx - i0, label="Close beyond the range", kind="signal"), dict(i=xi - i0, label="Exit", kind="exit")]
            elif slug == "bollinger-squeeze":
                i0, i1 = ei - 45, xi + 8
                sq = [j for j in range(sidx - 5, sidx + 1) if sig["squeeze"][j]]
                s0 = sq[0] if sq else sidx - 5
                ex["boxes"] = [dict(i0=s0 - i0, i1=(sq[-1] if sq else sidx) - i0 + 1, lo=None, hi=None, label="Squeeze: bands unusually tight", kind="range")]
                ex["markers"] = [dict(i=sidx - i0, label="Close outside the band", kind="signal"), dict(i=xi - i0, label="Exit", kind="exit")]
                ex["lines"] = {k: [None if np.isnan(v) else round(float(v), 1) for v in sig[k][i0:i1]] for k in ("up", "mid", "lo")}
            else:
                gi = sidx
                while gi > 0 and not (sig["bull"][gi] or sig["bear"][gi]): gi -= 1
                i0, i1 = gi - 12, xi + 8
                ex["boxes"] = [dict(i0=gi - 2 - i0, i1=gi - i0 + 1, lo=round(float(sig["bot"][gi]), 1), hi=round(float(sig["top"][gi]), 1), label="Fair value gap (3 candles, no overlap)", kind="gap")]
                ex["markers"] = [dict(i=gi - i0, label="Gap confirmed", kind="signal"), dict(i=xi - i0, label="Exit", kind="exit")]
            i0 = max(i0, 0); ex["candles"] = candles(d, i0, min(i1, len(d)))
            result["setups"][slug]["examples"].append(ex)

# ---------- quiz questions (answers computed from the frozen data) ----------
d = load("nifty50"); fv = sig_fvg(d); bo = sig_boll(d); orb = sig_orb(d)
def win(i, before=14, after=8, hide_after=None):
    i0 = max(i - before, 0); return i0, candles(d, i0, min(i + after, len(d)))
quiz = []
# Q1: valid bullish FVG
i = next(j for j in range(d.index.get_loc(d.index[d.index >= "2021-01-01"][0]), len(d)) if fv["bull"][j] and (fv["top"][j] - fv["bot"][j]) / fv["bot"][j] > 0.004)
i0, c = win(i, 12, 4)
quiz.append(dict(id="q1", setup="Fair Value Gap", prompt="The shaded zone sits between candle 1's high and candle 3's low. Is it a valid bullish fair value gap?",
    options=["Yes, a valid fair value gap", "No, the candles overlap"], answer=0, candles=c, hideAfter=None,
    boxes=[dict(i0=i - 2 - i0, i1=i - i0 + 1, lo=round(float(fv["bot"][i]), 1), hi=round(float(fv["top"][i]), 1), label="Candidate gap", kind="gap")],
    why="Candle 3's low is above candle 1's high, so no trading overlapped that price band. That is the whole definition. It says nothing about whether price will return."))
# Q2: invalid: strong up middle candle but overlap
j = next(j for j in range(d.index.get_loc(d.index[d.index >= "2021-01-01"][0]), len(d))
         if d.Close.iloc[j-1] > d.Open.iloc[j-1] * 1.008 and d.Low.iloc[j] <= d.High.iloc[j-2] and d.Low.iloc[j] > d.High.iloc[j-2] * 0.998 and d.Close.iloc[j] > d.Open.iloc[j])
i0, c = win(j, 12, 4)
quiz.append(dict(id="q2", setup="Fair Value Gap", prompt="A big green middle candle, so surely a gap? Candle 3's low is marked. Is this a valid fair value gap?",
    options=["Yes, strong move means a gap", "No, candle 3's low dips into candle 1's range"], answer=1, candles=c, hideAfter=None,
    boxes=[dict(i0=j - 2 - i0, i1=j - i0 + 1, lo=round(float(d.Low.iloc[j]), 1), hi=round(float(d.High.iloc[j-2]), 1), label="Overlap, no gap", kind="range")],
    why="A strong candle is not enough. The wicks of candles 1 and 3 overlap, so price traded through the whole band. Without a clean gap there is no fair value gap."))
# Q3: squeeze yes
k = next(j for j in range(d.index.get_loc(d.index[d.index >= "2019-01-01"][0]), len(d)) if bo["squeeze"][j] and bo["squeeze"][j-1] and bo["squeeze"][j-2])
i0, c = win(k, 30, 10)
ln = {x: [None if np.isnan(v) else round(float(v), 1) for v in bo[x][i0:i0+len(c)]] for x in ("up", "mid", "lo")}
quiz.append(dict(id="q3", setup="Bollinger squeeze", prompt="The bands look pinched around the marked candles. Is this a Bollinger squeeze (bandwidth in its lowest 10% of the past 6 months)?",
    options=["Yes, bandwidth is unusually low", "No, bandwidth is normal or wide"], answer=0, candles=c, hideAfter=None, lines=ln,
    boxes=[dict(i0=k - 2 - i0, i1=k - i0 + 1, lo=None, hi=None, label="Candidate squeeze", kind="range")],
    why="Bandwidth here is at or below the 10th percentile of the previous 126 sessions. Calm often precedes a bigger move, but the direction is not given by the squeeze."))
# Q4: wide bands
m = next(j for j in range(d.index.get_loc(d.index[d.index >= "2020-03-01"][0]), len(d)) if bo["bw"][j] > np.nanpercentile(bo["bw"][j-126:j], 90))
i0, c = win(m, 30, 10)
ln = {x: [None if np.isnan(v) else round(float(v), 1) for v in bo[x][i0:i0+len(c)]] for x in ("up", "mid", "lo")}
quiz.append(dict(id="q4", setup="Bollinger squeeze", prompt="Price just closed beyond the upper band here. Is this a squeeze breakout?",
    options=["Yes, any close outside the band is one", "No, the bands were wide, not squeezed"], answer=1, candles=c, hideAfter=None, lines=ln,
    boxes=[dict(i0=m - 2 - i0, i1=m - i0 + 1, lo=None, hi=None, label="Bands wide here", kind="range")],
    why="A squeeze needs unusually tight bands first. After a volatile stretch the bands are wide, and a close outside them is just a continuation of volatility."))
# Q5: weekly ORB, what happened by Friday (failed breakout)
cands = [j for j in range(d.index.get_loc(d.index[d.index >= "2019-01-01"][0]), len(d)-6) if orb["long"][j] and not orb["last"][j]]
def fri_close(j):
    e = j
    while not orb["last"][e]: e += 1
    return e
f = next(j for j in cands if d.Close.iloc[fri_close(j)] < orb["hi"][j] and d.Close.iloc[fri_close(j)] > orb["lo"][j])
e = fri_close(f)
w0 = f
while not orb["first"][w0]: w0 -= 1
i0 = w0 - 6; c = candles(d, i0, min(e + 4, len(d)))
quiz.append(dict(id="q5", setup="Opening range breakout", prompt="Monday's range is boxed. On the marked day price closed above it. Where did the week's last session close?",
    options=["Above Monday's high", "Back inside Monday's range", "Below Monday's low"], answer=1, candles=c, hideAfter=f - i0 + 1,
    boxes=[dict(i0=w0 - i0, i1=e - i0 + 1, lo=round(float(orb["lo"][f]), 1), hi=round(float(orb["hi"][f]), 1), label="Monday's range", kind="range")],
    markers=[dict(i=f - i0, label="Closed above range", kind="signal")],
    why="Breakouts fail often. This one slid back inside the range by Friday. Setups describe conditions that can form, never what comes next."))
for q in quiz:
    q.setdefault("lines", {}); q.setdefault("markers", [])
(OUT / "setups.json").write_text(json.dumps(result, separators=(",", ":")))
(OUT / "quiz.json").write_text(json.dumps(quiz, separators=(",", ":")))
print(json.dumps({k: v["instruments"] for k, v in result["setups"].items()}, indent=1))
print({k: [(e["outcome"], e["entry"], e["movePct"]) for e in v["examples"]] for k, v in result["setups"].items()})
