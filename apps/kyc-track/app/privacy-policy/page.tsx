import type { Metadata } from "next";
import Doc from "@/components/Doc";
export const metadata: Metadata = { title: "Privacy policy | KYC Track" };

export default function Privacy() {
  return (
    <Doc title="Privacy policy">
      <p>KYC Track is not released yet. The full privacy policy will be published on this page before the app is listed on Google Play.</p>
      <h2>This website</h2>
      <p>This website counts anonymous page views and measures page speed with Vercel, without cookies. Questions: <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>.</p>
    </Doc>
  );
}
