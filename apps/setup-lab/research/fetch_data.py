"""Freeze Nifty 50 / Bank Nifty daily OHLC (Yahoo Finance via yfinance), cut at CUTOFF."""
import json, pathlib, yfinance as yf
CUTOFF = "2026-09-21"  # build date (2026-12-22) minus 3 months
OUT = pathlib.Path(__file__).parent / "data"
for sym, name in [("^NSEI", "nifty50"), ("^NSEBANK", "banknifty")]:
    d = yf.download(sym, start="2015-01-01", end="2026-09-22", progress=False, auto_adjust=False)
    d.columns = [c[0] for c in d.columns]
    d = d[["Open", "High", "Low", "Close"]].dropna()
    d = d[d.index <= CUTOFF]
    rows = [[i.strftime("%Y-%m-%d"), *[round(float(v), 2) for v in r]] for i, r in zip(d.index, d.values)]
    assert rows[-1][0] <= CUTOFF
    (OUT / f"{name}.json").write_text(json.dumps({"symbol": sym, "cutoff": CUTOFF, "cols": "date,open,high,low,close", "rows": rows}))
    print(name, len(rows), rows[0][0], rows[-1][0])
