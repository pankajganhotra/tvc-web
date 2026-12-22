import type { Metadata } from "next";
import Doc from "@/components/Doc";
export const metadata: Metadata = { title: "Terms | PlateWise" };

export default function Terms() {
  return (
    <Doc title="Terms of use" updated="8 December 2026">
      <p>By using PlateWise you agree to these terms. PlateWise is currently in beta.</p>
      <h2>Not medical advice</h2>
      <p>Calorie, protein, BMI and goal-date figures are estimates from photos, descriptions and general formulas. They can be wrong. PlateWise is not a medical service. Talk to a doctor before big changes to how you eat, especially if you are pregnant, under 18 or managing a health condition.</p>
      <h2>Your account</h2>
      <p>You sign in with a Google account and are responsible for activity on it. You must be 18 or older to use PlateWise. Please give accurate measurements, as targets depend on them.</p>
      <h2>Acceptable use</h2>
      <p>Do not misuse the service, attempt to break or overload it, or access other people&apos;s data.</p>
      <h2>Your content</h2>
      <p>Your food log and measurements are yours. You allow us to process them only to run the app for you, as described in the <a href="/privacy-policy">privacy policy</a>.</p>
      <h2>Beta and availability</h2>
      <p>The service is provided as is, without warranties. Features may change, and the service may be interrupted or discontinued. To the extent the law allows, we are not liable for losses arising from your use of PlateWise.</p>
      <h2>Ending use</h2>
      <p>You can stop at any time and delete your account from Settings.</p>
      <h2>Contact</h2>
      <p><a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a></p>
    </Doc>
  );
}
