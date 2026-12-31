import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { pageNames } from '@/data/facts';
import { sourcesData } from '@/data/sources';
import { linkName } from '@/lib/navigation';

export const metadata: Metadata = {
  title: `${pageNames['/sources/']} | Amir Mujahid`,
  description:
    'Authorship, collaboration credits, references, tools and AI disclosure for Amir Mujahid’s portfolio.',
};

const gutter = 'px-5 sm:px-8 lg:px-12';
const sectionHeading = 'text-[clamp(2rem,5.4cqw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance';
const textLink =
  'inline-flex items-center min-h-[44px] text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4';

const typefaces = [
  { name: 'Space Grotesk', use: 'Headings', style: 'font-display font-semibold tracking-[-0.04em]' },
  { name: 'DM Sans', use: 'Text', style: 'font-sans font-medium tracking-[-0.03em]' },
  { name: 'JetBrains Mono', use: 'Dates and counts', style: 'font-mono font-medium tracking-[-0.06em]' },
];

export default function SourcesPage() {
  const { title, overview, makers, teamNote, aiHelp, sourceGroups, tools } = sourcesData;

  return (
    <div className="mx-[calc(50%-50cqw)] -mt-8 sm:-mt-12 -mb-24 sm:-mb-28">
      <header className={`bg-subtle ${gutter} pt-10 lg:pt-14 pb-12`}>
        <h1 className="text-[clamp(2.75rem,9cqw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-ink-800 text-pretty">
          {overview}
        </p>
      </header>

      <section aria-labelledby="makers-heading" className={`bg-accent text-white ${gutter} py-12 lg:py-16`}>
        <h2 id="makers-heading" className={`${sectionHeading} text-white`}>
          Authorship &amp; collaboration
        </h2>
        <div className="mt-10 grid md:grid-cols-3 gap-x-10 gap-y-12">
          {makers.map((maker) => (
            <div key={maker.name}>
              <figure>
                <div aria-hidden="true" className="grid grid-cols-4 gap-1.5 h-16 sm:h-20">
                  {Array.from({ length: maker.people }, (_, index) => (
                    <span
                      key={index}
                      data-me={index === 0}
                      className={`border border-white ${index === 0 ? 'bg-white forced-colors:bg-[CanvasText]' : ''}`}
                    />
                  ))}
                </div>
                <figcaption className="mt-2.5 text-sm">{maker.caption}</figcaption>
              </figure>
              <h3 className="mt-6 text-[clamp(1.5rem,3cqw,1.875rem)] font-semibold leading-tight tracking-[-0.03em] text-white">
                {maker.name}
              </h3>
              {maker.partner && (
                <p className="mt-1 text-sm">
                  Built with{' '}
                  <a
                    href={maker.partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] font-medium text-white underline underline-offset-4 focus-visible:outline-white"
                  >
                    {maker.partner.name}
                  </a>
                </p>
              )}
              <ul className={`${maker.partner ? 'mt-2' : 'mt-3'} border-t border-white`}>
                {maker.work.map((item) => (
                  <li key={item} className="py-2.5 border-b border-white/40 text-[1.0625rem]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-9 max-w-3xl text-[1.0625rem] leading-relaxed">{teamNote}</p>
      </section>

      <section aria-labelledby="ai-heading" className={`bg-canvas ${gutter} py-12 lg:py-16`}>
        <h2 id="ai-heading" className={sectionHeading}>
          AI &amp; digital tool disclosure
        </h2>
        <dl className="mt-9 border-t-2 border-ink-950">
          {aiHelp.map((item) => (
            <div key={item.work} className="grid sm:grid-cols-12 gap-x-10 gap-y-2 py-6 border-b border-line-strong">
              <dt className="sm:col-span-5 font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink-950">
                {item.work}
              </dt>
              <dd className="sm:col-span-7 text-[1.0625rem] leading-relaxed text-ink-800">{item.help}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="sources-heading" className={`bg-surface ${gutter} py-12 lg:py-16`}>
        <h2 id="sources-heading" className={sectionHeading}>
          References &amp; credits
        </h2>
        <div className="mt-9 border-t-2 border-ink-950">
          {sourceGroups.map((group) => (
            <div key={group.name} className="grid sm:grid-cols-12 gap-x-10 gap-y-2 py-6 border-b border-line-strong">
              <div className="sm:col-span-5">
                <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.03em]">{group.name}</h3>
                <p className="text-sm text-ink-600">
                  Used in{' '}
                  <Link href={group.href} className={textLink}>
                    {linkName(group.href)}
                  </Link>
                </p>
              </div>
              <ul className="sm:col-span-7 sm:-mt-1.5 space-y-3">
                {group.sources.map((source) => (
                  <li key={source.title}>
                    {source.link ? (
                      <a
                        href={source.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center min-h-[44px] font-medium leading-snug text-accent hover:text-accent-hover underline underline-offset-4"
                      >
                        {source.title}
                      </a>
                    ) : (
                      <span className="flex items-center min-h-[44px] font-medium leading-snug text-ink-950">
                        {source.title}
                      </span>
                    )}
                    <span className="block text-sm text-ink-600">{source.by}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="tools-heading" className={`bg-canvas ${gutter} py-12 lg:py-16`}>
        <h2 id="tools-heading" className={sectionHeading}>
          Typography &amp; stack
        </h2>
        <ul className="mt-9 grid md:grid-cols-3 gap-x-10 gap-y-6">
          {typefaces.map((typeface) => (
            <li key={typeface.name} className="border-t-2 border-ink-950 pt-4">
              <span
                data-typeface
                className={`block text-3xl md:text-[clamp(1.25rem,3cqw,2.25rem)] leading-tight text-ink-950 whitespace-nowrap ${typeface.style}`}
              >
                {typeface.name}
              </span>
              <span className="mt-1 block text-sm text-ink-600">{typeface.use}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-6">
          {tools.map((tool) => (
            <div key={tool.job}>
              <dt className="text-sm text-ink-600">{tool.job}</dt>
              <dd className="font-medium text-ink-950">{tool.names}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-sm text-ink-600">
          Typefaces: SIL Open Font License · Icons: Lucide (ISC License).
        </p>
      </section>

      <section aria-labelledby="next-heading" className={`bg-subtle ${gutter} py-12 lg:py-14`}>
        <h2 id="next-heading" className="text-[clamp(1.75rem,3.6cqw,2.25rem)] font-semibold tracking-[-0.03em]">
          Explore the work
        </h2>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href="/selected-projects/"
            className="inline-flex items-center min-h-[44px] px-5 rounded-sm border border-ink-950 bg-ink-950 text-sm font-medium text-white hover:border-accent hover:bg-accent transition-colors duration-150"
          >
            View Selected Projects
          </Link>
          <Link href="/" className={textLink}>
            Back to Profile
          </Link>
        </div>
      </section>
    </div>
  );
}
