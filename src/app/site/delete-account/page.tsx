import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Delete your account" };

const SUPPORT = "support@genifem.com";
const REQUEST = `mailto:${SUPPORT}?subject=${encodeURIComponent("Delete my Crew Stars account")}`;

/**
 * How to delete a Crew Stars account and its data (plan G13), at
 * stars.genifem.com/delete-account: the page Google Play's Data safety form and the app link
 * to. Accounts belong to the employer's roster, so a request is checked with the employer and
 * then carried out by Genifem support.
 */
export default function DeleteAccountPage() {
  return (
    <LegalPage title="Delete your Crew Stars account" updated="December 1, 2026">
      <p>
        Your Crew Stars account is set up by your employer. You can ask for it and its data to be deleted at any time,
        whether or not you still work there.
      </p>

      <h2>How to ask</h2>
      <ul>
        <li>
          <strong>Ask your manager.</strong> Your employer can close your account straight away from their Crew Stars
          portal and pass your request on to us.
        </li>
        <li>
          <strong>Or email us</strong> at <a href={REQUEST}>{SUPPORT}</a> with the subject &ldquo;Delete my Crew Stars
          account&rdquo;. Include your company code (the one you type when you sign in to the app), your employee ID
          and your name.
        </li>
      </ul>
      <p>
        We check with your employer that the account is yours, so no one can delete someone else&rsquo;s account. We
        reply when it is done, within 30 days.
      </p>

      <h2>What is deleted</h2>
      <ul>
        <li>Your account: your name, mobile number, password and sign-in records.</li>
        <li>Your phone&rsquo;s push token and your notifications.</li>
        <li>Your shout-out messages, likes, coins, badges, spins and settings.</li>
      </ul>

      <h2>What may be kept</h2>
      <ul>
        <li>
          Records of cash and gift-card rewards your employer paid you through payroll, which they may have to keep
          for tax and payroll purposes, for as long as the law requires.
        </li>
        <li>Totals that no longer identify you, such as how many shout-outs a store gave in a month.</li>
        <li>Backups, until they are replaced in the normal course, which takes a short time.</li>
      </ul>

      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${SUPPORT}`}>{SUPPORT}</a>. Our <a href="/privacy">privacy policy</a> explains what
        Crew Stars collects and why.
      </p>
    </LegalPage>
  );
}
