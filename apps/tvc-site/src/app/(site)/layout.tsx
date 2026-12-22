import { Reveal } from "@/components/home/reveal";
import { SiteFooter, SiteHeader, frame } from "@/components/site-chrome";

// Chrome for inner pages: work, app pages, policies. Same header and frame as the homepage.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  // .site: the same theme as the homepage (tokens in globals.css). The console keeps .live.
  return (
    <div className="site flex min-h-full flex-col">
      <Reveal />
      <SiteHeader
        links={[
          { label: "Services", href: "/#services" },
          { label: "Our work", href: "/work" },
          { label: "Contact", href: "/#contact", wide: true },
        ]}
      />
      <main className={`${frame} flex-1 pt-12 md:pt-20`}>{children}</main>
      <SiteFooter />
    </div>
  );
}
