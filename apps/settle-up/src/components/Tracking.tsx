"use client";
import { useEffect } from "react";

const KEYS = ["utm_source", "utm_campaign", "ref"] as const;
// Anonymous page-view counter (TVC-9): host, path, utm_source, utm_campaign, ref, referrer host, server time.
// No cookies, no storage, no visitor id. Create-only Firestore `visits` collection; see platewise/scripts/visits.py.
const DB = "projects/tvc-platewise/databases/(default)/documents";

export function VisitCounter() {
  useEffect(() => {
    const h = location.hostname;
    if (h === "localhost" || h === "127.0.0.1") return;
    const q = new URLSearchParams(location.search);
    let rh = "";
    try {
      rh = document.referrer ? new URL(document.referrer).hostname : "";
    } catch {}
    if (rh === h) rh = "";
    const c = (v: string | null) => ({ stringValue: (v || "").slice(0, 100) });
    const id = Array.from(crypto.getRandomValues(new Uint8Array(10)), (b) => b.toString(16).padStart(2, "0")).join("");
    fetch(`https://firestore.googleapis.com/v1/${DB}:commit`, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        writes: [
          {
            update: {
              name: `${DB}/visits/${id}`,
              fields: { host: c(h), path: c(location.pathname), utm_source: c(q.get("utm_source")), utm_campaign: c(q.get("utm_campaign")), ref: c(q.get("ref")), referrer: c(rh) },
            },
            updateTransforms: [{ fieldPath: "ts", setToServerValue: "REQUEST_TIME" }],
            currentDocument: { exists: false },
          },
        ],
      }),
    }).catch(() => {});
  }, []);
  return null;
}
