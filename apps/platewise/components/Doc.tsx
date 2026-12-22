import { Header, Footer } from "./Chrome";
export default function Doc({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="wrap doc">
        <h1>{title}</h1>
        <p className="muted small">Last updated {updated}</p>
        {children}
      </main>
      <Footer />
    </>
  );
}
