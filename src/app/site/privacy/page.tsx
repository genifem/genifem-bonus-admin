import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy policy" };

const SUPPORT = "support@genifem.com";

/**
 * The privacy policy the app stores link to (plan G13), at stars.genifem.com/privacy. It says
 * what the API actually keeps (app/modules/*\/models.py) and who it goes to; change it when
 * that changes, and move the date.
 */
export default function PrivacyPage() {
  return (
    <LegalPage title="Crew Stars privacy policy" updated="December 1, 2026">
      <p>
        Crew Stars is a staff recognition app. Restaurant operators (&ldquo;your employer&rdquo;) use it so their
        teams can thank each other with shout-outs, earn coins and badges, and redeem rewards. Genifem
        (&ldquo;we&rdquo;) provides Crew Stars to your employer. Your employer decides who has an account and runs
        the program for their team; we handle the information below on their behalf and on their instructions.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Your account, from your employer:</strong> your name, employee ID, role, store and area, hire date,
          and, if your employer adds it, your mobile number, which is stored encrypted and used only to send you a
          set-up code.
        </li>
        <li>
          <strong>Signing in:</strong> the password you choose (we keep only a one-way hash of it, never the password
          itself), when you sign in, failed attempts, and for each session the IP address and the type of device and
          app version it came from.
        </li>
        <li>
          <strong>What you do in Crew Stars:</strong> shout-outs you send and receive, including any message you
          write, likes, coins, badges, spins and prizes, and the rewards you ask for and what happened to them. For a
          cash or gift-card reward we keep its value, because your employer pays it through payroll.
        </li>
        <li>
          <strong>Your settings:</strong> the app language and whether notifications are on.
        </li>
        <li>
          <strong>Notifications:</strong> if you allow notifications, your phone&rsquo;s push token, so we can tell
          you about shout-outs and rewards.
        </li>
        <li>
          <strong>Owners and managers using the web portal:</strong> name, work email, a hash of the password, and,
          if turned on, 2-step verification.
        </li>
      </ul>
      <p>
        Crew Stars does not collect your location, contacts, photos or files, and it has no ads and no advertising
        ID. We do not sell personal information or use it for advertising.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To run Crew Stars: shout-outs, the wall, coins, badges, spins, rewards and notifications.</li>
        <li>To keep accounts secure, for example locking an account after too many wrong passwords.</li>
        <li>So your employer can run the program, approve rewards and pay cash rewards through payroll.</li>
        <li>To answer support requests, fix problems, and meet legal obligations.</li>
      </ul>

      <h2>Who can see it</h2>
      <ul>
        <li>
          <strong>Your coworkers</strong> see shout-outs on their store&rsquo;s wall, with the names of the people
          involved.
        </li>
        <li>
          <strong>Your managers and your employer&rsquo;s owners</strong> see your activity, coins and reward requests
          so they can run the program.
        </li>
        <li>
          <strong>Genifem staff</strong> can see it when they need to, to support your employer and keep the service
          running.
        </li>
        <li>
          <strong>Service providers</strong> that run parts of Crew Stars for us, only for that purpose: Amazon Web
          Services and MongoDB Atlas (servers and database), Vercel (the web portal), Expo, Google Firebase Cloud
          Messaging and Apple Push Notification service (notifications), Brevo (email to owners), and Twilio (text
          messages with set-up codes, where used).
        </li>
        <li>Authorities, when the law requires it.</li>
      </ul>

      <h2>Security</h2>
      <p>
        Everything travels over encrypted connections (HTTPS). Passwords are stored only as hashes, mobile numbers are
        encrypted, and the app keeps your sign-in on your phone in the phone&rsquo;s secure keychain.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your information while your employer uses Crew Stars and you are on their team. When you leave, your
        employer closes your account: you can no longer sign in and your phone stops getting notifications. Your
        employer may need to keep some records for longer, such as rewards paid through payroll. You can ask us to
        delete your account and data at any time (see below). Deleted information can remain in backups for a short
        time until they are replaced.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>Turn notifications off in the app&rsquo;s Settings, or in your phone&rsquo;s settings.</li>
        <li>Change the app language in Settings.</li>
        <li>
          Ask to see, correct or delete your information through your manager, or by emailing{" "}
          <a href={`mailto:${SUPPORT}`}>{SUPPORT}</a>.
        </li>
        <li>
          Delete your account: see <a href="/delete-account">how to delete your Crew Stars account</a>.
        </li>
      </ul>

      <h2>Children</h2>
      <p>
        Crew Stars is for adult staff at work. It is not meant for children, and we do not knowingly collect
        information from children under 13.
      </p>

      <h2>Changes</h2>
      <p>
        If we change this policy, we will update it here and change the date at the top. If a change is significant,
        we will also tell your employer.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy: <a href={`mailto:${SUPPORT}`}>{SUPPORT}</a>.
      </p>
    </LegalPage>
  );
}
