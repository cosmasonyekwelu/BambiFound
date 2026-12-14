import React from 'react';
import { Link } from 'react-router-dom';
import { LegalLayout, type LegalSection } from '../components/LegalLayout';

const SECTIONS: LegalSection[] = [
  {
    id: 'using-bambifound',
    title: 'Using BambiFound',
    content: (
      <>
        <p>
          These Terms of Service govern your access to and use of BambiFound, including our website, web app, and
          related services. By creating an account or using BambiFound, you agree to these terms and our{' '}
          <Link to="/privacy" className="font-medium text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest">
            Privacy Policy
          </Link>
          .
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>You must be at least 18 years old (or the age of majority where you live) to create an account.</li>
          <li>Provide accurate, truthful information about yourself, your skills, and any startup you list.</li>
          <li>Keep your login credentials confidential. You are responsible for activity under your account.</li>
          <li>Do not create multiple accounts to circumvent limits, blocks, or moderation decisions.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'platform-role',
    title: 'What BambiFound is — and is not',
    content: (
      <>
        <p>
          BambiFound is an introduction and discovery platform that helps founders, early-stage startups, and
          technical or domain talent find each other.
        </p>
        <p>
          BambiFound is not an employer, staffing agency, legal advisor, broker-dealer, or investment platform. We do
          not verify every claim a member makes, and we are not a party to any employment contract, co-founder
          agreement, equity split, NDA, or consulting arrangement formed between users.
        </p>
      </>
    ),
  },
  {
    id: 'your-content',
    title: 'Profiles, startup listings, and your content',
    content: (
      <>
        <p>
          You keep ownership of everything you write or upload to BambiFound, including your bio, skills, intents,
          avatar, startup listings, and messages.
        </p>
        <p>
          To operate the product, you grant BambiFound a limited, non-exclusive, royalty-free license to host, store,
          display, and process your content solely to provide and improve the service (for example, showing your
          profile to potential matches and delivering your messages). That license ends when you delete the content or
          close your account, subject to normal backups.
        </p>
        <p>
          Only publish startup listings and open roles that you are authorized to represent and that reflect real
          opportunities.
        </p>
      </>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    content: (
      <>
        <p>To keep BambiFound useful for people actually building things, you agree not to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Send unsolicited bulk messages, agency pitches, or spam intros.</li>
          <li>Scrape, crawl, harvest, or resell member profiles, startup listings, or contact details.</li>
          <li>Impersonate another person or misrepresent your affiliation with a company or investor.</li>
          <li>Harass, threaten, discriminate against, or defraud other users, or post unlawful content.</li>
          <li>Attempt to bypass authentication, rate limits, access controls, or probe the service for vulnerabilities without written permission.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'plans-billing',
    title: 'Free plan and paid memberships',
    content: (
      <>
        <p>
          Creating a member profile and listing your first startup profile on BambiFound is free forever. We may also
          offer optional paid membership plans with additional discovery or listing features.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="font-semibold text-ink">Billing:</strong> paid plans are processed securely through
            Paystack at the price shown before checkout.
          </li>
          <li>
            <strong className="font-semibold text-ink">Cancellation:</strong> you may cancel a paid membership at any
            time; your paid access remains active until the end of the current billing period.
          </li>
          <li>
            <strong className="font-semibold text-ink">Pricing changes:</strong> we will give advance notice before
            changing subscription pricing for existing subscribers.
          </li>
          <li>
            <strong className="font-semibold text-ink">Billing issues:</strong> if you believe you were charged in
            error, contact{' '}
            <a href="mailto:legal@bambifound.com" className="font-medium text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest">
              legal@bambifound.com
            </a>{' '}
            within 14 days so we can investigate and resolve it.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'collaborations',
    title: 'Introductions, hiring, and co-founder agreements',
    content: (
      <>
        <p>
          Connecting on BambiFound is only the start of a conversation. Before sharing confidential intellectual
          property, committing time, transferring money, or agreeing to equity or compensation, you are solely
          responsible for doing your own due diligence and putting appropriate written agreements in place.
        </p>
      </>
    ),
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual property',
    content: (
      <>
        <p>
          The BambiFound name, logo, visual design, and underlying software are owned by BambiFound and protected by
          applicable intellectual property laws. Do not copy, reverse-engineer, or redistribute the platform or use
          BambiFound branding without prior written consent.
        </p>
        <p>
          If you share product feedback or feature suggestions with us, we may use them to improve BambiFound without
          obligation or compensation.
        </p>
      </>
    ),
  },
  {
    id: 'termination',
    title: 'Suspension and termination',
    content: (
      <>
        <p>
          You may stop using BambiFound or request account deletion at any time. We reserve the right to suspend or
          terminate accounts that violate these Terms, abuse other members, or create security or legal risk for the
          platform.
        </p>
        <p>
          Sections that by their nature should survive termination — including ownership, disclaimers, and limitations
          of liability — remain in effect after your account ends.
        </p>
      </>
    ),
  },
  {
    id: 'disclaimers-liability',
    title: 'Disclaimers and limitation of liability',
    content: (
      <>
        <p>
          BambiFound is provided on an “as is” and “as available” basis without warranties of any kind, whether express
          or implied. We do not guarantee uninterrupted uptime, the accuracy of user-submitted profiles, or that using
          BambiFound will result in a co-founder match, hire, funding, or business outcome.
        </p>
        <p>
          To the maximum extent permitted by law, BambiFound and its team will not be liable for any indirect,
          incidental, special, consequential, or punitive damages, or any loss of profits, equity, revenue, or data
          arising out of your use of the service or interactions with other users. Where liability cannot be excluded,
          our total aggregate liability is limited to the amount you paid BambiFound in the 12 months preceding the
          claim (or USD $50 if you have not made a paid transaction).
        </p>
      </>
    ),
  },
  {
    id: 'changes-contact',
    title: 'Changes to these terms and contact',
    content: (
      <>
        <p>
          We may revise these Terms from time to time. When we make material updates, we will update the date at the
          top of this page and provide notice via email or within the app before the changes take effect. Continuing
          to use BambiFound after updated Terms take effect means you accept them.
        </p>
        <p>
          Questions about these Terms can be sent to{' '}
          <a href="mailto:legal@bambifound.com" className="font-medium text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest">
            legal@bambifound.com
          </a>
          .
        </p>
      </>
    ),
  },
];

export const TermsPage: React.FC = () => (
  <LegalLayout
    title="Terms of Service"
    pageTitle="Terms of Service — BambiFound"
    summary="The rules for using BambiFound, what we provide as a platform, and what founders, startups, and talent are responsible for."
    lastUpdated="December 14, 2026"
    contactEmail="legal@bambifound.com"
    siblingLink={{ label: 'Read Privacy Policy', to: '/privacy' }}
    sections={SECTIONS}
  />
);
