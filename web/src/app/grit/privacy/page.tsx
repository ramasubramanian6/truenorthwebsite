import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Prose } from "@/components/page";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "GRIT App Privacy Policy",
  description: `How the GRIT parent app by ${SITE.name} handles your family's data, and how to delete your account.`,
  alternates: { canonical: "/grit/privacy/" },
};

/*
 * The privacy policy for the GRIT parent mobile app (Google Play and the App
 * Store link here). Every statement must match what the app and its server
 * really do: see docs/mobile/PARENT_DATA_PLAN.md and mobile/src in the GRIT
 * repository. Update the date in the hero whenever this text changes.
 */
export default function GritAppPrivacyPage() {
  const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="GRIT App Privacy Policy"
        lead="Last updated 30 November 2026. How the GRIT app for parents handles your family's data."
      />
      <Prose>
        <p>
          GRIT is a school management system made by {SITE.name} (&ldquo;we&rdquo;). The GRIT app lets
          parents see what their child&rsquo;s school shares with them and send requests to the school.
          This policy covers the app. Our website has its own <Link href="/privacy/">Privacy Policy</Link>.
        </p>

        <h2>Who Is Responsible for Your Data</h2>
        <p>
          Your child&rsquo;s school decides what records it keeps and shares, and is responsible for
          them. We run GRIT for the school and handle the data only to provide the service to the
          school and to you. For questions about your child&rsquo;s records, such as a wrong mark or
          attendance entry, contact the school first. For questions about this app, contact us.
        </p>

        <h2>Who Can Sign In</h2>
        <p>
          Only a parent or guardian whose mobile number the school has on file for an enrolled child
          can sign in. Your account is opened the first time you sign in with that number. The app is
          for parents, not for children.
        </p>

        <h2>What We Collect</h2>
        <ul>
          <li>
            <strong>To sign you in:</strong> your mobile number, a one-time code we send you, and an
            identifier for your phone. The code is stored only in scrambled (hashed) form and expires
            after 5 minutes.
          </li>
          <li>
            <strong>What the school shares with you:</strong> your child&rsquo;s name, class, photo,
            attendance, diary and homework, timetable, notices, fees and receipts, report cards, school
            calendar and bus details (including the driver&rsquo;s name and phone number).
          </li>
          <li>
            <strong>What you send:</strong> leave requests, homework marked done, reports of a day marked
            wrongly, requests to correct your child&rsquo;s details (which may include address, emergency
            contact and medical details), and feedback to the school management.
          </li>
          <li>
            <strong>For notifications:</strong> a notification token for your phone, if you allow
            notifications.
          </li>
          <li>
            <strong>To keep the service working:</strong> the app version, your phone&rsquo;s platform and
            language, and the network address of each request, used to protect against misuse.
          </li>
          <li>
            <strong>Crash reports:</strong> when the app fails, a technical report of the error. Names,
            numbers, messages and sign-in details are removed on the phone before it is sent.
          </li>
        </ul>
        <p>
          The app does not use your location, contacts, camera, microphone or photos, and it does not
          show ads or track you across other apps.
        </p>

        <h2>How We Use It</h2>
        <ul>
          <li>To sign you in and keep your account secure.</li>
          <li>To show you your own children&rsquo;s records, and only theirs.</li>
          <li>To deliver what you send to your school, and the school&rsquo;s answers back to you.</li>
          <li>To send notifications about your child, such as a new notice, homework, an absence or results.</li>
          <li>To find and fix problems in the app.</li>
        </ul>
        <p>We do not sell your data, and we do not use it for advertising.</p>

        <h2>Who We Share It With</h2>
        <ul>
          <li>
            <strong>Your child&rsquo;s school</strong>, which sees what you send it, under your name.
          </li>
          <li>
            <strong>Service providers</strong> that help us run GRIT, only for that purpose: cloud hosting
            (Amazon Web Services, in India), sign-in code delivery (WhatsApp by Meta, and email), push
            notifications (Expo, Google Firebase Cloud Messaging and Apple Push Notification service),
            app updates (Expo) and crash reporting (Sentry).
          </li>
          <li>Authorities, where the law requires it.</li>
        </ul>

        <h2>On Your Phone</h2>
        <p>
          Your sign-in is kept in the phone&rsquo;s secure storage. Your child&rsquo;s records are not kept
          in plain storage on the phone, and the sign-in is left out of phone backups. Signing out
          removes the sign-in and the notification token from the phone.
        </p>

        <h2>How We Protect It</h2>
        <p>
          All traffic between the app and our servers is encrypted. Every request is checked so that a
          parent can only read their own children&rsquo;s records at their own school. Access by our staff
          is limited to what is needed to run and support the service.
        </p>

        <h2>How Long We Keep It</h2>
        <ul>
          <li>Sign-in codes expire after 5 minutes.</li>
          <li>A phone that has not used the app for 60 days is signed out.</li>
          <li>
            Your child&rsquo;s records, and what you send the school, are kept for as long as the school
            uses GRIT and its own record keeping requires.
          </li>
        </ul>

        <h2 id="delete" className="scroll-mt-28">Deleting Your Account</h2>
        <p>
          To delete your GRIT app account, email {mail} from any address with the subject
          &ldquo;Delete my GRIT account&rdquo;, and give the mobile number you sign in with and your
          school&rsquo;s name. We will confirm the request with you before acting on it.
        </p>
        <p>When your account is deleted:</p>
        <ul>
          <li>You are signed out on every phone, and the notification tokens are removed.</li>
          <li>Your account is anonymised and switched off, at every school it belongs to.</li>
          <li>
            Your child&rsquo;s records stay with the school, which must keep them (attendance, fees,
            marks and the contact details it holds for you). To have those changed or removed, contact
            the school.
          </li>
        </ul>
        <p>
          While your number is still on file at the school, you can sign in again later; this opens a
          new account.
        </p>

        <h2>Your Rights</h2>
        <p>
          You may ask to see, correct or delete the personal data we hold about you, and withdraw your
          consent to notifications at any time in your phone&rsquo;s settings. Corrections to your
          child&rsquo;s details can be requested from Child Profile in the app, and go to the school.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          If we change this policy, we will update the date at the top of this page.
        </p>

        <h2>Contact</h2>
        <p>Write to {mail} with any privacy question or request about the GRIT app.</p>
      </Prose>
    </>
  );
}
