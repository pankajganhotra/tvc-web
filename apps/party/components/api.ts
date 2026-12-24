export const API = process.env.NEXT_PUBLIC_PARTY_API ?? "http://localhost:8787";
export const wsUrl = (code: string) => API.replace(/^http/, "ws") + "/ws/" + code;
export function track(name: string, pack?: string) {
  fetch(API + "/event", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name, pack }) }).catch(() => {});
}
