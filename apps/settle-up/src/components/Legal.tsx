import { Header, Footer } from './Chrome';

export function Legal({ toc, body }: { toc: string; body: string }) {
  return (
    <>
      <Header />
      <div className="wrap legal">
        <aside className="toc" aria-label="Contents">
          <p className="label">Contents</p>
          <div dangerouslySetInnerHTML={{ __html: toc }} />
        </aside>
        <main id="main" className="content" dangerouslySetInnerHTML={{ __html: body }} />
      </div>
      <Footer />
    </>
  );
}
