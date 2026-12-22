import Generator from "@/components/Generator";
import Waitlist from "@/components/Waitlist";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faq = [
  ["Do I need to sign up?", "No. Fill in the form and download the PDF. There is no account."],
  ["Is my invoice sent anywhere?", "No. The PDF is built in your browser and the invoice details are never uploaded."],
  ["Can I add my logo?", "Yes. It is read in your browser and is not stored or uploaded."],
  ["Which currencies can I use?", "Pick USD, EUR, GBP, INR, AUD or CAD, or type any other currency code."],
  ["Is it free?", "Yes, the generator is free to use. A paid Pro version is only an idea for now; join the waitlist to tell us if you want it."],
];

export default function Page() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <main>
      <nav className="top" aria-label="Site">
        <a className="brand" href="/"><i aria-hidden="true" />Invoice</a>
        <a className="link" href="#wl">Pro waitlist</a>
      </nav>
      <header className="hero">
        <h1>Write the invoice. Download the PDF.</h1>
        <p>A free invoice generator that works in your browser. No signup, no watermark, and nothing you type is uploaded.</p>
      </header>
      <Generator />
      <div className="lower">
        <Waitlist id="wl" />
        <section className="faq" aria-labelledby="faq-h">
          <h2 id="faq-h">Questions</h2>
          <Accordion type="single" collapsible>{faq.map(([q, a]) => (<AccordionItem key={q} value={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent>{a}</AccordionContent></AccordionItem>))}</Accordion>
        </section>
      </div>
      <footer><span>Made by <a href="https://www.thevibecoder.co.in">TheVibeCoder</a></span><a href="/privacy">Privacy</a></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </main>
  );
}
