import { Header, Footer } from "./Chrome";
export default function Doc({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="wrap doc">
        <h1>{title}</h1>
        {children}
      </main>
      <Footer />
    </>
  );
}
