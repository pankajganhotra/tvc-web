# invoice-site
Free no-signup invoice generator (TVC-24 demand test). Next.js, PDF built client-side with jsPDF.
- Data: Supabase tables `invoice_waitlist`, `invoice_downloads` (anon insert-only RLS). Schema: `sql/schema.sql`.
- Counts (internal rows excluded): `scripts/invoice-counts`.
- Visit once with `?internal=1` to flag a browser as internal.
- Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Vercel project env).
