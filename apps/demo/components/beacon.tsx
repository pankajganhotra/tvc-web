"use client";
import { useEffect } from "react";
export function Beacon({ slug }: { slug: string }) {
  useEffect(() => { fetch("/api/open", { method: "POST", body: JSON.stringify({ slug }), keepalive: true }).catch(() => {}); }, [slug]);
  return null;
}
