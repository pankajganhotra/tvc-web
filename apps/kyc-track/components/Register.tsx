"use client";
import { useMemo, useState } from "react";

/* Design preview of the KYC Track client list (TVC-78 spec): sample clients, sample date.
   A document is Expiring inside WINDOW days of its expiry and Expired after it. */
const DAY = 86_400_000;
const START = Date.UTC(2026, 11, 22);
const SPAN = 120;
const WINDOW = 30;

type Doc = { name: string; expires?: string; state: "pending" | "rejected" | "verified"; note?: string };
type Client = { name: string; docs: Doc[] };

const CLIENTS: Client[] = [
  { name: "Meera Iyer", docs: [{ name: "PAN", state: "pending", note: "uploaded today" }, { name: "Aadhaar", state: "pending" }] },
  { name: "Rohan Gupta", docs: [{ name: "Passport", state: "verified", expires: "2026-12-27" }] },
  { name: "Farhan Ali", docs: [{ name: "Address proof", state: "rejected", note: "unreadable scan" }] },
  { name: "Kabir Mehta", docs: [{ name: "PAN", state: "verified" }, { name: "Driving licence", state: "verified", expires: "2027-02-03" }] },
  { name: "Sneha Rao", docs: [{ name: "PAN", state: "verified" }, { name: "Aadhaar", state: "verified" }, { name: "Passport", state: "verified", expires: "2027-03-08" }] },
  { name: "Ananya Das", docs: [{ name: "PAN", state: "verified" }, { name: "Passport", state: "verified", expires: "2027-04-14" }] },
];

export type Status = "pending" | "expiring" | "expired" | "rejected" | "verified";
const RANK: Record<Status, number> = { expired: 0, rejected: 1, expiring: 2, pending: 3, verified: 4 };
export const LABEL: Record<Status, string> = { pending: "Pending", expiring: "Expiring", expired: "Expired", rejected: "Rejected", verified: "Verified" };

const fmt = (t: number, year = false) =>
  new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", ...(year ? { year: "numeric" } : {}), timeZone: "UTC" });

function docStatus(d: Doc, today: number): { s: Status; t?: number } {
  if (d.state !== "verified") return { s: d.state };
  if (!d.expires) return { s: "verified" };
  const t = Date.parse(d.expires);
  if (today > t) return { s: "expired", t };
  if (t - today <= WINDOW * DAY) return { s: "expiring", t };
  return { s: "verified", t };
}

export function Chip({ s }: { s: Status }) {
  return (
    <span className={`chip c-${s}`}>
      <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {s === "pending" && <><circle cx="8" cy="8" r="6" /><path d="M8 4.8V8l2.2 1.4" /></>}
        {s === "expiring" && <><path d="M8 2.2 14.2 13H1.8z" /><path d="M8 6.6v3" /><path d="M8 11.4v.1" /></>}
        {s === "expired" && <><circle cx="8" cy="8" r="6" /><path d="m5.6 5.6 4.8 4.8m0-4.8-4.8 4.8" /></>}
        {s === "rejected" && <><circle cx="8" cy="8" r="6" /><path d="M8 4.8v3.6" /><path d="M8 10.9v.1" /></>}
        {s === "verified" && <><circle cx="8" cy="8" r="6" /><path d="m5.3 8.2 1.9 1.9 3.6-3.8" /></>}
      </svg>
      {LABEL[s]}
    </span>
  );
}

export default function Register() {
  const [day, setDay] = useState(0);
  const today = START + day * DAY;

  const rows = useMemo(
    () =>
      CLIENTS.map((c) => {
        const ds = c.docs.map((d) => ({ ...d, ...docStatus(d, today) }));
        const worst = ds.reduce((a, b) => (RANK[b.s] < RANK[a.s] ? b : a));
        const detail =
          worst.s === "verified"
            ? ds.length === 1 ? `${ds[0].name} checked` : `All ${ds.length} documents checked`
            : worst.s === "expiring"
              ? `${worst.name}, renew by ${fmt(worst.t!)}`
              : worst.s === "expired"
                ? `${worst.name}, expired ${fmt(worst.t!)}`
                : `${ds.filter((d) => d.s === worst.s).map((d) => d.name).join(", ")}${worst.note ? `, ${worst.note}` : ""}`;
        return { name: c.name, s: worst.s, detail };
      }).sort((a, b) => RANK[a.s] - RANK[b.s]),
    [today],
  );

  const due = rows.filter((r) => r.s !== "verified");
  const done = rows.filter((r) => r.s === "verified");
  const count = (s: Status[]) => rows.filter((r) => s.includes(r.s)).length;
  const pins = CLIENTS.flatMap((c) => c.docs.filter((d) => d.expires).map((d) => ({ who: c.name, d: (Date.parse(d.expires!) - START) / DAY })));

  return (
    <figure className="reg" aria-labelledby="reg-cap">
      <div className="reg-scrub">
        <label htmlFor="reg-day">
          <span>Move the date</span>
          <output htmlFor="reg-day" className="num">{fmt(today, true)}</output>
        </label>
        <div className="scrub-track">
          <input
            id="reg-day" type="range" min={0} max={SPAN} step={1} value={day}
            onChange={(e) => setDay(+e.target.value)}
            aria-valuetext={fmt(today, true)}
          />
          <div className="pins" aria-hidden="true">
            {pins.map((p) => <i key={p.who + p.d} style={{ left: `${(p.d / SPAN) * 100}%` }} className={p.d < day ? "past" : ""} />)}
          </div>
          <div className="ticks num" aria-hidden="true"><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span></div>
        </div>
      </div>

      <div className="reg-sheet">
        <dl className="stats">
          <div><dt>Pending</dt><dd className="num">{count(["pending"])}</dd></div>
          <div><dt>Renewals</dt><dd className="num">{count(["expiring", "expired"])}</dd></div>
          <div><dt>Verified</dt><dd className="num">{count(["verified"])}</dd></div>
        </dl>
        <p className="grp">Needs action</p>
        <ul className="rows" aria-live="polite">
          {due.map((r) => <Row key={r.name} {...r} />)}
        </ul>
        <p className="grp">Done</p>
        <ul className="rows">
          {done.map((r) => <Row key={r.name} {...r} />)}
        </ul>
      </div>
      <figcaption id="reg-cap">Design preview with sample clients. Expiring means within {WINDOW} days of the expiry date.</figcaption>
    </figure>
  );
}

function Row({ name, s, detail }: { name: string; s: Status; detail: string }) {
  const ini = name.split(" ").map((w) => w[0]).join("");
  return (
    <li className="row">
      <span className="ini" aria-hidden="true">{ini}</span>
      <span className="who"><b>{name}</b><span>{detail}</span></span>
      <Chip key={s} s={s} />
    </li>
  );
}
