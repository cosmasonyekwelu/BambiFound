import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ArrowRightIcon, CheckIcon } from '../components/icons';

const STEPS = [
  {
    n: '01',
    title: 'Find',
    body: "Say what you're building or what you want to join. Then browse founders, startups, and open roles.",
  },
  {
    n: '02',
    title: 'Match',
    body: 'We suggest people whose skills and goals fit yours, and tell you why each one made the list.',
  },
  {
    n: '03',
    title: 'Connect',
    body: 'Send a short intro. If they accept, you talk to each other directly.',
  },
  {
    n: '04',
    title: 'Build',
    body: "Start working together, whether that's co-founding, a first hire, or a few hours of advice.",
  },
];

const AUDIENCES = [
  {
    title: 'Founders & Co-Founders',
    body: "You have an idea and need someone to build it with. Find a co-founder whose skills cover the parts yours don't.",
    cta: 'Find a co-founder',
    href: '/auth/register',
    route: true,
  },
  {
    title: 'Early-Stage Startups',
    body: 'Hire your first engineers, designers, and operators. Post the roles you need and hear from people who want early-stage work.',
    cta: 'List your startup',
    href: '#list-startup',
    route: false,
  },
  {
    title: 'Technical & Domain Talent',
    body: "Engineers, designers, and specialists who'd rather join early. See what startups are building and what they're missing.",
    cta: 'Explore opportunities',
    href: '/auth/register',
    route: true,
  },
];

// Example data only. Labelled as such in the UI; not real companies.
const EXAMPLE_LISTINGS = [
  {
    name: 'Kroma Labs',
    stage: 'Seed',
    location: 'San Francisco',
    summary: 'AI infrastructure. Tools for running models on your own hardware.',
    roles: ['Founding backend engineer', 'DevOps lead'],
  },
  {
    name: 'Veritas Health',
    stage: 'Pre-seed',
    location: 'Boston or remote',
    summary: 'Health tech. Patient intake software for small clinics.',
    roles: ['Technical co-founder', 'Full-stack developer'],
  },
  {
    name: 'Oasis Energy',
    stage: 'Seed',
    location: 'New York',
    summary: 'Climate tech. Energy monitoring for commercial buildings.',
    roles: ['Product designer', 'Growth lead'],
  },
];

const MATCH_REASONS = ['Backend + product overlap', 'Both open to remote', 'Looking for a technical co-founder'];
const LOOP = ['Profile', 'Intent', 'Match', 'Connect'];

const ExampleMatch: React.FC = () => (
  <figure className="m-0">
    <div className="overflow-hidden rounded-xl border border-rule bg-paper-raised shadow-[0_1px_2px_rgba(20,40,29,0.04),0_18px_40px_-20px_rgba(20,40,29,0.18)]">
      <div className="flex items-center justify-between border-b border-rule px-5 py-3 text-[13px]">
        <span className="font-semibold text-ink">Example match</span>
        <span className="text-ink-3">Illustration</span>
      </div>

      <div className="px-5 pt-5">
        <div className="flex gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest text-[14px] font-semibold text-paper" aria-hidden="true">
            MO
          </span>
          <div className="min-w-0">
            <p className="text-[15px] font-semibold text-ink">
              Maya O. <span className="font-normal text-ink-3">· Founder</span>
            </p>
            <p className="mt-0.5 text-[15px] leading-snug text-ink-2">
              Building invoicing for small clinics. Needs a technical co-founder.
            </p>
          </div>
        </div>

        <div className="ml-5 h-5 border-l border-dashed border-rule-strong" aria-hidden="true" />

        <div className="flex gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sage-2 text-[14px] font-semibold text-forest-deep" aria-hidden="true">
            DS
          </span>
          <div className="min-w-0">
            <p className="text-[15px] font-semibold text-ink">
              Daniel S. <span className="font-normal text-ink-3">· Backend engineer</span>
            </p>
            <p className="mt-0.5 text-[15px] leading-snug text-ink-2">
              Seven years in Go and Postgres. Wants to co-found, works remotely.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-5 mt-5 border-t border-rule pt-4">
        <p className="text-[13px] font-semibold text-ink">Why you're seeing this</p>
        <ul className="mt-2.5 space-y-2">
          {MATCH_REASONS.map((r) => (
            <li key={r} className="flex items-start gap-2.5 text-[15px] text-ink-2">
              <CheckIcon size={18} className="mt-[3px] shrink-0 text-forest" />
              {r}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex items-center gap-4 border-t border-rule bg-paper-2/60 px-5 py-3.5" aria-hidden="true">
        <span className="inline-flex h-9 items-center rounded-md bg-forest px-3.5 text-[14px] font-semibold text-paper">Send intro</span>
        <span className="text-[14px] font-medium text-ink-3">Not now</span>
      </div>
    </div>

    <figcaption className="mt-4 text-[13px] text-ink-3">
      <span className="sr-only">How a match comes together: </span>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {LOOP.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span className={i === 2 ? 'font-semibold text-forest' : ''}>{step}</span>
            {i < LOOP.length - 1 && <ArrowRightIcon size={13} className="text-rule-strong" />}
          </li>
        ))}
      </ol>
    </figcaption>
  </figure>
);

export const LandingPage: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-forest focus:px-4 focus:py-3 focus:text-paper">
        Skip to content
      </a>
      <Navbar />

      <main id="main" className="flex-1 pt-16">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="border-b border-rule">
          <div className="bf-container grid grid-cols-12 gap-x-6 gap-y-14 pb-16 pt-12 sm:pt-20 lg:pb-24 lg:pt-24">
            <div className="col-span-12 lg:col-span-7">
              <h1
                id="hero-title"
                className="max-w-[12ch] text-balance font-display text-[2.75rem] font-[430] leading-[1.02] tracking-[-0.03em] text-forest-deep sm:text-[4rem] lg:text-[5.25rem]"
              >
                Find the people who help you build.
              </h1>
              <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.6] text-ink-2">
                BambiFound connects founders, startups, and talent with the people and opportunities that fit their skills, goals,
                experience, and ambitions.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link to="/auth/register" className="bf-btn bf-btn-primary h-12 px-6 text-[16px]">
                  Get Started
                </Link>
                <a href="#directory" className="bf-link group h-12 text-[16px]">
                  Explore Startups
                  <ArrowRightIcon className="transition-transform duration-150 group-hover:translate-x-0.5" />
                </a>
              </div>

              <p className="mt-10 flex max-w-[34rem] flex-col gap-x-3 gap-y-1 border-t border-rule pt-5 sm:flex-row sm:items-baseline">
                <a
                  href="#list-startup"
                  className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-rule-strong decoration-1 underline-offset-[5px] transition-colors duration-150 hover:decoration-forest sm:min-h-0"
                >
                  List Your Startup — Free
                </a>
                <span className="text-[15px] text-ink-3">Your first startup profile is free forever.</span>
              </p>
            </div>

            <div className="col-span-12 sm:mx-auto sm:max-w-[30rem] lg:col-span-5 lg:mx-0 lg:max-w-none lg:pt-4">
              <ExampleMatch />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" aria-labelledby="how-title" className="border-b border-rule">
          <div className="bf-container grid grid-cols-12 gap-x-6 gap-y-10 py-20 lg:py-28">
            <div className="col-span-12 lg:col-span-4 lg:pr-6">
              <p className="bf-kicker">How it works</p>
              <h2 id="how-title" className="bf-h2 mt-3 max-w-[14ch]">
                From a profile to a first conversation.
              </h2>
              <p className="mt-4 max-w-sm text-[17px] leading-relaxed text-ink-2">
                Tell us what you need. We do the sorting, you do the talking.
              </p>
            </div>
            <ol className="col-span-12 grid border-t border-rule sm:grid-cols-2 lg:col-span-8">
              {STEPS.map((s, i) => (
                <li
                  key={s.n}
                  className={`border-b border-rule py-8 sm:pr-8 ${i % 2 === 1 ? 'sm:border-l sm:pl-8 sm:pr-0' : ''}`}
                >
                  <span className="font-display text-[1.75rem] leading-none text-terracotta tabular-nums" aria-hidden="true">
                    {s.n}
                  </span>
                  <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.01em] text-ink">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-[30ch] text-[16px] leading-relaxed text-ink-2">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Who it's for */}
        <section id="explore" aria-labelledby="who-title" className="border-b border-rule">
          <div className="bf-container py-20 lg:py-28">
            <div className="grid grid-cols-12 gap-x-6">
              <div className="col-span-12 lg:col-span-8">
                <p className="bf-kicker">Who it's for</p>
                <h2 id="who-title" className="bf-h2 mt-3 max-w-[20ch]">
                  For the first people at a company, and the people who join them.
                </h2>
              </div>
            </div>
            <div className="mt-12 grid border-t border-rule md:grid-cols-3">
              {AUDIENCES.map((a, i) => (
                <div
                  key={a.title}
                  className={`flex flex-col border-b border-rule py-8 md:border-b-0 md:pb-0 ${i > 0 ? 'md:border-l md:pl-8' : ''} ${i < 2 ? 'md:pr-8' : ''}`}
                >
                  <h3 className="text-[20px] font-semibold tracking-[-0.01em] text-ink">{a.title}</h3>
                  <p className="mt-3 flex-1 text-[16px] leading-relaxed text-ink-2">{a.body}</p>
                  {a.route ? (
                    <Link to={a.href} className="bf-link group mt-5 self-start">
                      {a.cta}
                      <ArrowRightIcon className="transition-transform duration-150 group-hover:translate-x-0.5" />
                    </Link>
                  ) : (
                    <a href={a.href} className="bf-link group mt-5 self-start">
                      {a.cta}
                      <ArrowRightIcon className="transition-transform duration-150 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Startup directory preview */}
        <section id="startups" aria-labelledby="dir-title" className="border-b border-rule">
          <div className="bf-container py-20 lg:py-28">
            <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
              <div className="col-span-12 lg:col-span-7">
                <p className="bf-kicker">Startup directory</p>
                <h2 id="dir-title" className="bf-h2 mt-3 max-w-[18ch]">
                  Early startups, and the roles they need filled.
                </h2>
              </div>
              <div className="col-span-12 lg:col-span-5 lg:justify-self-end">
                <Link to="/dashboard" className="bf-btn bf-btn-secondary h-12 px-5">
                  View Opportunities
                </Link>
              </div>
            </div>

            <div id="directory" className="mt-12">
              <div className="flex items-center gap-3 border-b border-rule pb-3">
                <span className="rounded-full border border-rule-strong px-2.5 py-0.5 text-[12px] font-semibold text-ink-2">Preview</span>
                <p className="text-[14px] text-ink-3">Example listings. Real listings appear after you sign in.</p>
              </div>
              <ul>
                {EXAMPLE_LISTINGS.map((s) => (
                  <li key={s.name} className="grid grid-cols-12 gap-x-6 gap-y-3 border-b border-rule py-6">
                    <div className="col-span-12 md:col-span-4">
                      <h3 className="text-[18px] font-semibold text-ink">{s.name}</h3>
                      <p className="mt-1 text-[15px] text-ink-3">
                        {s.stage} · {s.location}
                      </p>
                    </div>
                    <p className="col-span-12 text-[16px] leading-relaxed text-ink-2 md:col-span-4">{s.summary}</p>
                    <div className="col-span-12 md:col-span-4">
                      <p className="sr-only">Open roles:</p>
                      <ul className="flex flex-wrap gap-2 md:justify-end">
                        {s.roles.map((r) => (
                          <li key={r} className="rounded-md bg-sage px-2.5 py-1 text-[14px] font-medium text-forest-deep">
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div id="list-startup" className="mt-14 grid grid-cols-12 items-center gap-x-6 gap-y-6 rounded-xl bg-sage px-6 py-8 sm:px-10 sm:py-10">
              <div className="col-span-12 md:col-span-8">
                <h3 className="font-display text-[1.875rem] font-[450] leading-tight tracking-[-0.02em] text-forest-deep">
                  List your startup. It's free.
                </h3>
                <p className="mt-2 max-w-[44ch] text-[16px] leading-relaxed text-ink-2">
                  Your first startup profile is free forever. Add what you're building and the roles you need, and we'll introduce
                  people who fit.
                </p>
              </div>
              <div className="col-span-12 md:col-span-4 md:justify-self-end">
                <Link to="/auth/register" className="bf-btn bf-btn-primary h-12 px-6">
                  List Your Startup
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section aria-labelledby="cta-title" className="bg-forest-deep text-paper">
          <div className="bf-container grid grid-cols-12 items-end gap-x-6 gap-y-8 py-20 lg:py-24">
            <div className="col-span-12 lg:col-span-8">
              <h2 id="cta-title" className="font-display text-[2.5rem] font-[430] leading-[1.05] tracking-[-0.025em] sm:text-[3.5rem]">
                Ready to find your people?
              </h2>
              <p className="mt-4 max-w-[40ch] text-[17px] leading-relaxed text-[#C9D6CC]">
                Make a profile, say what you're looking for, and see who fits.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:justify-self-end">
              <Link to="/auth/register" className="bf-btn bf-btn-inverse h-12 px-6 text-[16px]">
                Get Started
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
