import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export interface LegalSection {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface LegalLayoutProps {
  title: string;
  pageTitle: string;
  summary: string;
  lastUpdated: string;
  contactEmail: string;
  siblingLink: { label: string; to: string };
  sections: LegalSection[];
}

export const LegalLayout: React.FC<LegalLayoutProps> = ({
  title,
  pageTitle,
  summary,
  lastUpdated,
  contactEmail,
  siblingLink,
  sections,
}) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = pageTitle;
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    return () => {
      document.title = previousTitle;
    };
  }, [pathname, hash, pageTitle]);

  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-forest focus:px-4 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />

      <main id="main" className="flex-1 pt-16">
        <header className="border-b border-rule">
          <div className="bf-container pb-12 pt-10 sm:pb-16 sm:pt-14">
            <Link
              to="/"
              className="inline-flex min-h-11 items-center gap-2 text-[14px] font-medium text-ink-2 transition-colors duration-150 hover:text-ink"
            >
              <span aria-hidden="true">←</span>
              Back to BambiFound
            </Link>

            <div className="mt-6 grid grid-cols-12 gap-x-6 gap-y-6">
              <div className="col-span-12 lg:col-span-8">
                <p className="bf-kicker">Legal</p>
                <h1 className="mt-2 font-display text-[2.5rem] font-[430] leading-[1.06] tracking-[-0.025em] text-forest-deep sm:text-[3.5rem]">
                  {title}
                </h1>
                <p className="mt-4 max-w-[58ch] text-[17px] leading-[1.65] text-ink-2">
                  {summary}
                </p>
              </div>
              <div className="col-span-12 flex flex-col justify-end gap-2 lg:col-span-4 lg:items-end lg:text-right">
                <p className="text-[14px] text-ink-3">Last updated {lastUpdated}</p>
                <Link
                  to={siblingLink.to}
                  className="inline-flex min-h-11 items-center text-[15px] font-semibold text-forest underline decoration-rule-strong underline-offset-[5px] transition-colors duration-150 hover:decoration-forest sm:min-h-0"
                >
                  {siblingLink.label}
                </Link>
              </div>
            </div>
          </div>
        </header>

        <div className="bf-container grid grid-cols-12 gap-x-8 gap-y-12 py-12 sm:py-16 lg:py-20">
          <aside className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <nav aria-label="On this page" className="border-t border-rule pt-5">
                <h2 className="text-[13px] font-semibold text-ink">Contents</h2>
                <ol className="mt-3 space-y-0.5">
                  {sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex min-h-11 items-baseline gap-3 rounded-md py-2 text-[14px] text-ink-2 transition-colors duration-150 hover:text-ink sm:min-h-9 sm:py-1.5"
                      >
                        <span className="font-display text-[14px] text-terracotta tabular-nums" aria-hidden="true">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="mt-8 rounded-lg border border-rule bg-paper-raised p-5">
                <p className="text-[14px] font-semibold text-ink">Questions?</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">
                  Reach out anytime and a human will reply.
                </p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="mt-2 inline-flex min-h-11 items-center text-[14px] font-semibold text-forest underline decoration-rule-strong underline-offset-4 transition-colors duration-150 hover:decoration-forest sm:min-h-0"
                >
                  {contactEmail}
                </a>
              </div>
            </div>
          </aside>

          <article className="col-span-12 lg:col-span-8">
            <div className="max-w-[65ch] divide-y divide-rule border-t border-rule">
              {sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="scroll-mt-24 py-8 first:pt-7"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-[1.25rem] leading-none text-terracotta tabular-nums" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2
                      id={`${section.id}-heading`}
                      className="font-display text-[1.625rem] font-[450] leading-snug tracking-[-0.015em] text-forest-deep"
                    >
                      {section.title}
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4 text-[16px] leading-[1.7] text-ink-2">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
};
