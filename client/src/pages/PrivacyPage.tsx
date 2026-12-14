import React from 'react';
import { Link } from 'react-router-dom';
import { LegalLayout, type LegalSection } from '../components/LegalLayout';

const SECTIONS: LegalSection[] = [
  {
    id: 'what-we-collect',
    title: 'Information we collect',
    content: (
      <>
        <p>
          We collect only the information needed to run your BambiFound account, surface relevant matches, and help
          founders, startups, and talent connect.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-semibold text-ink">Account details:</strong> your full name, email address,
            hashed password, and email verification status.
          </li>
          <li>
            <strong className="font-semibold text-ink">Profile and onboarding information:</strong> headline, bio,
            location, profile photo, role, availability, skills, interests, work experience, stated goals or intents,
            and any external links you choose to share (such as GitHub, LinkedIn, X, or your personal site).
          </li>
          <li>
            <strong className="font-semibold text-ink">Startup listings:</strong> venture name, description, stage,
            location, and open roles when you create or update a startup profile.
          </li>
          <li>
            <strong className="font-semibold text-ink">Connections and messages:</strong> intro requests you send or
            receive and direct messages exchanged with other users on BambiFound.
          </li>
          <li>
            <strong className="font-semibold text-ink">Billing metadata:</strong> membership tier, transaction
            references, and subscription status when you upgrade to a paid plan. Payment card details are processed
            directly by our payment processor and are never stored on BambiFound servers.
          </li>
          <li>
            <strong className="font-semibold text-ink">Basic technical data:</strong> standard server request logs
            (such as IP address, browser type, and timestamps) used to keep the service reliable and prevent abuse.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How we use your information',
    content: (
      <>
        <p>We use the data you provide for the following purposes:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Create, authenticate, and protect your BambiFound account.</li>
          <li>Match founders, startups, and talent based on skills, experience, location preferences, and goals.</li>
          <li>Display your profile and startup listings to signed-in members who are looking to collaborate.</li>
          <li>Deliver intro requests, direct messages, and transactional emails (such as email verification and password resets).</li>
          <li>Process paid memberships, prevent spam or fraud, and diagnose technical errors.</li>
        </ul>
        <p>
          We do not sell your personal information to data brokers, and we do not run third-party behavioral
          advertising trackers on BambiFound.
        </p>
      </>
    ),
  },
  {
    id: 'matching',
    title: 'Matching and automated processing',
    content: (
      <>
        <p>
          To recommend relevant collaborators and startups, BambiFound compares structured fields from your profile
          (skills, roles, availability, location) and the plain-language intent you enter during onboarding or in your
          profile settings.
        </p>
        <p>
          Where enabled, automated matching may use third-party language model providers to summarize why two profiles
          overlap. We send only the profile and intent details required to generate match explanations and never send
          your password, payment records, or private authentication credentials.
        </p>
      </>
    ),
  },
  {
    id: 'visibility',
    title: 'What other users can see',
    content: (
      <>
        <p>
          BambiFound is a network for meeting collaborators. Signed-in members can view the public profile fields you
          fill out (such as your name, role, bio, skills, links, and active intent) and any startup listings you
          publish.
        </p>
        <p>
          Your account email address, password hash, billing records, and private direct messages are not publicly
          listed. Direct messages are visible only to the participants in that conversation.
        </p>
      </>
    ),
  },
  {
    id: 'service-providers',
    title: 'Service providers we work with',
    content: (
      <>
        <p>
          We rely on a small set of infrastructure partners to operate BambiFound. Each provider receives only the data
          needed to perform its role:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-semibold text-ink">Hosting and database:</strong> Netlify (web hosting) and Render
            with PostgreSQL (application API and database storage).
          </li>
          <li>
            <strong className="font-semibold text-ink">Payments:</strong> Paystack for checkout and subscription
            verification.
          </li>
          <li>
            <strong className="font-semibold text-ink">Media uploads:</strong> Cloudinary for hosting profile avatars
            you choose to upload.
          </li>
          <li>
            <strong className="font-semibold text-ink">Transactional email:</strong> Brevo for delivering verification
            and password-reset messages.
          </li>
          <li>
            <strong className="font-semibold text-ink">Legal compliance:</strong> we may disclose information if
            required by applicable law, subpoena, or valid legal process, or to protect the safety of our users.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'cookies-storage',
    title: 'Cookies and local storage',
    content: (
      <>
        <p>We keep browser storage minimal and strictly functional:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-semibold text-ink">Authentication cookie:</strong> an <code className="rounded bg-paper-2 px-1.5 py-0.5 text-[14px] text-ink">httpOnly</code> refresh cookie
            (<code className="rounded bg-paper-2 px-1.5 py-0.5 text-[14px] text-ink">refreshToken</code>) used to keep
            you signed in securely for up to 7 days. It is not readable by client-side JavaScript.
          </li>
          <li>
            <strong className="font-semibold text-ink">Session hint:</strong> a simple <code className="rounded bg-paper-2 px-1.5 py-0.5 text-[14px] text-ink">localStorage</code> flag
            (<code className="rounded bg-paper-2 px-1.5 py-0.5 text-[14px] text-ink">bf_has_session</code>) so the
            public site avoids unnecessary authentication checks for logged-out visitors.
          </li>
          <li>
            <strong className="font-semibold text-ink">Offline asset cache:</strong> a service worker caches static
            scripts, stylesheets, and fonts for faster repeat visits. Authenticated API responses and personal data are
            never cached by the service worker.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'Data retention',
    content: (
      <>
        <p>
          We retain your account, profile, startup listings, and messages for as long as your account remains active.
          If you ask us to delete your account, we delete or anonymize your personal data within 30 days, except where
          we are legally required to retain limited transaction or security records (such as billing receipts and
          fraud-prevention logs).
        </p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'How we protect your data',
    content: (
      <>
        <p>
          Passwords are stored using salted one-way hashing, traffic between your browser and our servers is encrypted
          over HTTPS, refresh tokens are stored in <code className="rounded bg-paper-2 px-1.5 py-0.5 text-[14px] text-ink">httpOnly</code> cookies,
          and payment card details are handled directly by Paystack.
        </p>
        <p>
          No online system can guarantee absolute security, so please use a strong, unique password and contact us
          immediately if you suspect unauthorized access to your account.
        </p>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights and choices',
    content: (
      <>
        <p>Depending on where you live (including the EU/UK under GDPR, California under CCPA/CPRA, and Nigeria under NDPR), you may have the right to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Access a copy of the personal data we hold about you.</li>
          <li>
            Correct inaccurate information directly from your{' '}
            <Link to="/profile/edit" className="font-medium text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest">
              profile settings
            </Link>{' '}
            or by emailing us.
          </li>
          <li>Request deletion of your account and associated personal data.</li>
          <li>Request export of your data in a portable format, or object to certain processing.</li>
        </ul>
        <p>
          To exercise any of these rights, email{' '}
          <a href="mailto:privacy@bambifound.com" className="font-medium text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest">
            privacy@bambifound.com
          </a>{' '}
          from the address associated with your account. We will respond within 30 days.
        </p>
      </>
    ),
  },
  {
    id: 'changes-contact',
    title: 'Changes and contact',
    content: (
      <>
        <p>
          We may update this Privacy Policy as BambiFound evolves. When we make material changes, we will update the
          date at the top of this page and notify signed-in users by email or inside the product.
        </p>
        <p>
          Questions or privacy requests can be sent to{' '}
          <a href="mailto:privacy@bambifound.com" className="font-medium text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest">
            privacy@bambifound.com
          </a>
          .
        </p>
      </>
    ),
  },
];

export const PrivacyPage: React.FC = () => (
  <LegalLayout
    title="Privacy Policy"
    pageTitle="Privacy Policy — BambiFound"
    summary="What information BambiFound collects, how we use it to match founders, startups, and talent, and the controls you have over your data."
    lastUpdated="December 14, 2026"
    contactEmail="privacy@bambifound.com"
    siblingLink={{ label: 'Read Terms of Service', to: '/terms' }}
    sections={SECTIONS}
  />
);
