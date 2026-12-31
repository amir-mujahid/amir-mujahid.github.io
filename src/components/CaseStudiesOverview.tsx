import React from 'react';
import Link from 'next/link';
import type { ArtifactGroup } from '@/types';
import { portfolioChecks } from '@/data/artifacts';
import { aiHelp, flu } from '@/data/facts';
import { reflectionsData } from '@/data/reflections';

const gutter = 'px-5 sm:px-8 lg:px-12';
const anchorClass = 'scroll-mt-14 lg:scroll-mt-0';

const studies = [
  { slug: 'google-flu-trends', name: 'Google Flu Trends', detail: 'Group case study, 19 November 2026' },
  { slug: 'eportfolio-architecture', name: 'This portfolio', detail: 'Individual coursework, December 2026' },
].map((study) => ({
  ...study,
  lesson: reflectionsData.find((reflection) => reflection.artifactSlug === study.slug)?.lesson,
}));

const fluPeaks = [
  { label: 'Google’s guess, from searches', percent: flu.googlePercent },
  { label: 'Official US figure, from doctors', percent: flu.officialPercent },
];

const layers = [
  { name: 'AI' },
  { name: 'Learn' },
  { name: 'Aggregate' },
  { name: 'Explore and transform', problem: 'Google changed its search 86 times in two months, which changed what people searched for.' },
  { name: 'Move and store' },
  { name: 'Collect', problem: 'It counted people searching about flu, not people confirmed to have it.' },
];

function StudyHeading({ study, inverted = false }: { study: (typeof studies)[number]; inverted?: boolean }) {
  return (
    <h2 id={`${study.slug}-heading`} className={inverted ? 'text-white' : ''}>
      <span
        className={`block font-sans text-base font-medium tracking-normal ${inverted ? 'text-white' : 'text-ink-600'}`}
      >
        {study.name}
      </span>{' '}
      <span className="mt-2 block text-[clamp(2rem,5.4cqw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance">
        {study.lesson}
      </span>
    </h2>
  );
}

function PeaksVisual() {
  return (
    <figure className="mt-9">
      <dl className="space-y-5">
        {fluPeaks.map((peak) => (
          <div key={peak.label}>
            <dt>{peak.label}</dt>
            <dd className="mt-1.5 flex items-center gap-4">
              <span
                aria-hidden="true"
                data-percent={peak.percent}
                style={{ width: `calc((100% - 6rem) * ${peak.percent / flu.googlePercent})` }}
                className="block h-14 bg-ink-950 forced-colors:bg-[CanvasText]"
              />
              <span className="font-display text-[2.5rem] font-semibold leading-none tracking-[-0.05em] text-ink-950">
                {peak.percent}%
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-4 text-sm text-ink-600">
        Share of doctor visits for flu-like illness at the peak, drawn to scale. Figures from our group’s slides.
      </figcaption>
    </figure>
  );
}

function LayersVisual() {
  return (
    <figure className="mt-12">
      <h3 className="text-[clamp(1.5rem,3.2cqw,2.125rem)] font-semibold leading-tight tracking-[-0.03em]">
        The weak parts were underneath
      </h3>
      <p className="mt-2 max-w-2xl">Each layer rests on the ones below it. Two of the lower ones had problems.</p>
      <ol className="mt-5 space-y-1.5">
        {layers.map((layer) => (
          <li key={layer.name} className="grid sm:grid-cols-2 gap-x-8 gap-y-2 items-center">
            <span
              data-layer={layer.problem ? 'weak' : 'sound'}
              className={`flex items-center px-4 font-display font-semibold ${
                layer.problem
                  ? 'h-16 border-2 border-dashed border-ink-950 text-lg text-ink-950'
                  : 'h-11 border border-ink-950 bg-ink-950 text-white'
              }`}
            >
              {layer.name}
            </span>
            {layer.problem && <span className="pb-3 sm:pb-0">{layer.problem}</span>}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-sm text-ink-600">Dashed blocks are the weak layers.</figcaption>
    </figure>
  );
}

function ChecksVisual() {
  return (
    <figure className="mt-9">
      <ul className="space-y-4 sm:space-y-1.5">
        {portfolioChecks.map((check) => (
          <li key={check.name} className="grid sm:grid-cols-[15rem_minmax(0,1fr)] items-center gap-x-5 gap-y-1.5">
            <span className="font-medium">{check.problem}</span>
            <span className="flex items-center h-12">
              <span aria-hidden="true" className="w-[12%] border-t-2 border-white" />
              <span data-check className="flex items-center justify-center w-56 h-full bg-white font-display font-semibold text-accent forced-colors:border-4">
                {check.name}
              </span>
            </span>
          </li>
        ))}
        <li className="grid sm:grid-cols-[15rem_minmax(0,1fr)] items-center gap-x-5 gap-y-1.5">
          <span className="font-medium">A page that passes them all</span>
          <span className="flex items-center h-12">
            <span aria-hidden="true" className="flex-1 border-t-2 border-white" />
            <span className="pl-4 font-display text-lg font-semibold">Ready to publish</span>
          </span>
        </li>
      </ul>
      <figcaption className="mt-5 text-sm">
        Four things my tests check before the site is published.
      </figcaption>
    </figure>
  );
}

export function CaseStudiesOverview({ group }: { group: ArtifactGroup }) {
  const [flu, portfolio] = studies;
  return (
    <div className="mx-[calc(50%-50cqw)] -mt-8 sm:-mt-12 -mb-24 sm:-mb-28">
      <header className={`bg-subtle ${gutter} pt-10 lg:pt-14 pb-10`}>
        <h1 className="text-[clamp(2.75rem,9cqw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          {group.shortTitle}
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-ink-800 text-pretty">
          Two pieces of coursework with the same habit: check it before you trust it.
        </p>
        <nav aria-label="Case studies" className="mt-9">
          <ul className="grid sm:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-6">
            {studies.map((study) => (
              <li key={study.slug} className="border-t-2 border-ink-950">
                <a href={`#${study.slug}`} className="group block pt-4 pb-2">
                  <span className="block font-display text-[clamp(1.75rem,4.4cqw,2.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink-950 group-hover:text-accent">
                    {study.name}
                  </span>
                  <span className="mt-3 block text-sm text-ink-600">{study.detail}</span>
                  <span className="mt-3 block font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-ink-950 group-hover:text-accent">
                    {study.lesson}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section
        id={flu.slug}
        aria-labelledby={`${flu.slug}-heading`}
        className={`${anchorClass} bg-canvas ${gutter} py-12 lg:py-16`}
      >
        <StudyHeading study={flu} />
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-800">
          In 2008, Google began guessing flu levels from what people searched for. It had a huge amount of data, but it
          still guessed almost twice the real level.
        </p>
        <PeaksVisual />
        <LayersVisual />
        <div className="mt-9 border-t border-line-strong pt-4 grid lg:grid-cols-12 gap-x-12 gap-y-1">
          <h3 className="lg:col-span-3 text-base font-semibold">Who did it</h3>
          <div className="lg:col-span-9">
            <p>My group of four, S03-G7, made the eight slides together.</p>
            <Link
              href="/case-studies/google-flu-trends/"
              className="mt-1 inline-flex items-center min-h-[44px] text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4"
            >
              See the Google Flu Trends work
            </Link>
          </div>
        </div>
      </section>

      <section
        id={portfolio.slug}
        aria-labelledby={`${portfolio.slug}-heading`}
        className={`${anchorClass} bg-accent text-white ${gutter} py-12 lg:py-16`}
      >
        <StudyHeading study={portfolio} inverted />
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed">
          A static site can break quietly after any edit. I keep project and coursework text in data files and use
          automated tests to check privacy, NDA rules, links, file sizes and layout.
        </p>
        <ChecksVisual />
        <div className="mt-8 border-t border-white pt-4 grid lg:grid-cols-12 gap-x-12 gap-y-1">
          <h3 className="lg:col-span-3 text-base font-semibold text-white">My part</h3>
          <div className="lg:col-span-9">
            <p>
              I planned this site and take responsibility for every fact and reflection. {aiHelp.thisSite}
            </p>
            <Link
              href="/case-studies/eportfolio-architecture/"
              className="mt-1 inline-flex items-center min-h-[44px] text-sm font-medium text-white underline underline-offset-4 focus-visible:outline-white"
            >
              See how this site is built
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="next-heading" className={`bg-surface ${gutter} py-12 lg:py-14`}>
        <h2 id="next-heading" className="text-[clamp(1.75rem,3.6cqw,2.25rem)] font-semibold tracking-[-0.03em]">
          Next, what I learned from all six pieces of work
        </h2>
        <Link
          href="/reflection/"
          className="mt-6 inline-flex items-center min-h-[44px] px-5 rounded-sm border border-ink-950 bg-ink-950 text-sm font-medium text-white hover:border-accent hover:bg-accent transition-colors duration-150"
        >
          Read my reflections
        </Link>
      </section>
    </div>
  );
}
