import type { Metadata } from "next";
import Doc from "@/components/Doc";
export const metadata: Metadata = { title: "Privacy policy | PlateWise" };

export default function Privacy() {
  return (
    <Doc title="Privacy policy" updated="11 December 2026">
      <p>PlateWise is a calorie and diet tracker made by The Vibe Coder. This policy explains what we collect, why, and the choices you have. Questions: <a href="mailto:support@thevibecoder.co.in">support@thevibecoder.co.in</a>.</p>
      <h2>What we collect</h2>
      <ul>
        <li><b>Account:</b> your name and email, via Google sign-in, to sign you in.</li>
        <li><b>Body measurements:</b> sex, year of birth, height, weight and goal weight, to work out your BMI, calorie target and goal dates.</li>
        <li><b>Food log:</b> your meals, calories and protein.</li>
        <li><b>Meal photos and descriptions (optional):</b> sent to Google Gemini to be read into foods and calories. PlateWise does not store the photos.</li>
      </ul>
      <h2>Meal photos</h2>
      <p>Photos are resized and stripped of location and other metadata on your device, then sent to Google&apos;s Gemini API through Firebase AI Logic to identify the food. On Gemini&apos;s free tier, Google may use what is sent to improve its models. Adding food by hand is always an alternative and sends nothing to Gemini.</p>
      <h2>What we do not do</h2>
      <ul>
        <li>No advertising and no ad identifiers.</li>
        <li>No tracking cookies, no cross-site tracking and no crash-reporting services.</li>
        <li>Anonymous page views and page speed only: see &quot;Website and app visits&quot; below.</li>
        <li>No sale of your data and no purchases in the app.</li>
        <li>The app is not directed at children and is intended for people aged 18 and over.</li>
      </ul>
      <h2>Website and app visits</h2>
      <p>We count anonymous page views, using cookieless Vercel Web Analytics and a simple counter that stores the page, the referring website and any campaign tag (such as utm_source) in our own database, so we can see which links bring visitors. Vercel Speed Insights also measures how fast pages load. There are no cookies, no cross-site tracking and no personal identifier, and no data is sold.</p>
      <h2>Service providers</h2>
      <p>We use Google Firebase (Authentication, Firestore database, App Check and AI Logic) and Google Sign-In to run the service. Your account, measurements and food log are stored in Firestore and are accessible only to your account.</p>
      <h2>Deleting your data</h2>
      <p>You can delete your account, and everything stored with it, from Settings in the app at any time. You can also email us to ask for deletion.</p>
      <h2>Not medical advice</h2>
      <p>PlateWise gives general estimates. It is not medical advice.</p>
      <h2>Changes</h2>
      <p>If this policy changes, we will update the date above.</p>
    </Doc>
  );
}
