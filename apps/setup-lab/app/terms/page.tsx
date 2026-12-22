import type { Metadata } from "next";
import { Disclaimer } from "../../components/Shell";

export const metadata: Metadata = { title: "Terms of use" };
export default function Page() {
  return (
    <div className="wrap page prose">
      <Disclaimer top />
      <h1>Terms of use</h1>
      <div dangerouslySetInnerHTML={{ __html: `<p>Last updated: 22 Dec 2026. By using setuplab.thevibecoder.co.in you agree to these terms.</p>
<h2>1. What this is</h2><p>Setup Lab provides educational content about chart patterns. It is not investment advice and does not recommend any security. See the <a href="/disclaimer">disclaimer</a>.</p>
<h2>2. Use</h2><p>You may read the site and take the quiz for personal learning. Do not copy, resell or scrape the content, or present it as advice to others.</p>
<h2>3. Content and data</h2><p>Charts use Yahoo Finance daily index data, frozen at 21 Sep 2026. Data may contain errors. We give no warranty on accuracy or completeness.</p>
<h2>4. Membership</h2><p>Membership is not on sale yet. The waitlist only records your interest. Planned pricing (Rs 299 a month or Rs 2,499 a year) may change before launch. Paid terms will be published here before you are asked to pay.</p>
<h2>5. Liability</h2><p>To the extent the law allows, we are not liable for any loss arising from use of the site or reliance on its content.</p>
<h2>6. Law</h2><p>Indian law applies. Courts in India have jurisdiction.</p>
<h2>7. Contact</h2><p>hello@thevibecoder.co.in</p>` }} />
    </div>
  );
}
