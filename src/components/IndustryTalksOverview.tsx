import React from 'react';
import Link from 'next/link';
import type { ArtifactGroup } from '@/types';
import { reflectionsData } from '@/data/reflections';

const gutter = 'px-5 sm:px-8 lg:px-12';
const anchorClass = 'scroll-mt-14 lg:scroll-mt-0';

const talks = [
  {
    slug: 'creative-thinking',
    date: '3 Nov',
    speaker: 'Dr. Zahari Othman',
    role: 'Director, Centre for Teaching Thinking & Innovation',
  },
  {
    slug: 'ortech-retail360',
    date: '24 Nov',
    speaker: 'Muhammad Haziq',
    role: 'Manager, Analytics Engineering, ORTECH',
  },
].map((talk) => ({
  ...talk,
  lesson: reflectionsData.find((reflection) => reflection.artifactSlug === talk.slug)?.lesson,
}));

const thinkingLevels = [
  { name: 'Creating', width: 40, use: 'Build a real pipeline, such as one that catches payment fraud.' },
  { name: 'Evaluating', width: 52, use: 'Check that it is correct. Weigh speed against storage.' },
  { name: 'Analyzing', width: 64, use: 'Break a big task into small parts and look for patterns.' },
  { name: 'Applying', width: 76 },
  { name: 'Understanding', width: 88 },
  { name: 'Remembering', width: 100 },
];

const mixedFiles = [
  [3, 2, 4, 3],
  [5, 1, 3, 3],
  [2, 4, 2, 4],
  [4, 2, 5, 1],
  [1, 3, 4, 4],
  [6, 2, 2, 2],
  [2, 2, 3, 5],
  [4, 3, 1, 4],
  [1, 5, 2, 4],
  [3, 4, 3, 2],
];
const mixedPositions = [2, 0, 1, 3, 1, 2, 0, 3, 1, 2];

function BranchFiles({ files, keyPositions }: { files: number[][]; keyPositions: number[] }) {
  return (
    <div aria-hidden="true" className="space-y-1.5">
      {files.map((columns, file) => (
        <div key={file} data-file className="flex gap-0.5 h-5">
          {columns.map((size, column) => (
            <span
              key={column}
              style={{ flexGrow: size, flexBasis: 0 }}
              className={`border border-ink-950 ${
                column === keyPositions[file] ? 'bg-ink-950 forced-colors:bg-[CanvasText]' : 'bg-surface'
              }`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function TalkHeading({ talk, inverted = false }: { talk: (typeof talks)[number]; inverted?: boolean }) {
  return (
    <h2 id={`${talk.slug}-heading`} className={inverted ? 'text-white' : ''}>
      <span
        className={`block font-sans text-base font-medium tracking-normal ${inverted ? 'text-white' : 'text-ink-600'}`}
      >
        {talk.speaker}, {talk.date}
      </span>{' '}
      <span className="mt-2 block text-[clamp(2rem,5.4cqw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance">
        {talk.lesson}
      </span>
    </h2>
  );
}

export function IndustryTalksOverview({ group }: { group: ArtifactGroup }) {
  const [creativeThinking, ortech] = talks;
  return (
    <div className="mx-[calc(50%-50cqw)] -mt-8 sm:-mt-12 -mb-24 sm:-mb-28">
      <header className={`bg-subtle ${gutter} pt-10 lg:pt-14 pb-10`}>
        <h1 className="text-[clamp(2.75rem,9cqw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          {group.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-ink-800">
          Two guest speakers in November 2026 and the main lesson I took from each.
        </p>
        <nav aria-label="Talks" className="mt-9">
          <ul className="grid sm:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-6">
            {talks.map((talk) => (
              <li key={talk.slug} className="border-t-2 border-ink-950">
                <a href={`#${talk.slug}`} className="group block pt-4 pb-2">
                  <span className="block font-display text-[clamp(2.25rem,6cqw,3.5rem)] font-semibold leading-none tracking-[-0.05em] text-ink-950 group-hover:text-accent">
                    {talk.date}
                  </span>
                  <span className="mt-4 block font-semibold text-ink-950">{talk.speaker}</span>
                  <span className="block text-sm text-ink-600">{talk.role}</span>
                  <span className="mt-3 block font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-ink-950 group-hover:text-accent">
                    {talk.lesson}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section
        id={creativeThinking.slug}
        aria-labelledby={`${creativeThinking.slug}-heading`}
        className={`${anchorClass} bg-accent text-white ${gutter} py-12 lg:py-16`}
      >
        <TalkHeading talk={creativeThinking} inverted />
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed">
          The workshop covered critical, creative, mathematical and scientific thinking. It pushed me to check my
          assumptions first. I then worked out what the top three levels of thinking mean in data engineering.
        </p>
        <figure className="mt-9">
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
            <ol className="space-y-1.5">
              {thinkingLevels.map((level) => (
                <li
                  key={level.name}
                  data-level={level.use ? 'higher' : 'lower'}
                  style={{ width: `${level.width}%` }}
                  className={`mx-auto flex items-center justify-center border border-white font-display font-semibold ${
                    level.use ? 'h-14 bg-white text-lg text-accent forced-colors:border-4' : 'h-9 text-white'
                  }`}
                >
                  {level.name}
                </li>
              ))}
            </ol>
            <dl className="space-y-3 sm:space-y-1.5 text-[1.0625rem] leading-snug">
              {thinkingLevels
                .filter((level) => level.use)
                .map((level) => (
                  <div key={level.name} className="sm:h-14 sm:flex sm:items-center">
                    <dt className="font-semibold sm:sr-only">{level.name}</dt>
                    <dd>{level.use}</dd>
                  </div>
                ))}
            </dl>
          </div>
          <figcaption className="mt-5 text-sm">
            Redrawn from the two diagrams I made for our report, based on Anderson and Krathwohl (2001) and Wing (2006).
          </figcaption>
        </figure>
        <div className="mt-8 border-t border-white pt-4 grid lg:grid-cols-12 gap-x-12 gap-y-1">
          <h3 className="lg:col-span-3 text-base font-semibold text-white">My part</h3>
          <div className="lg:col-span-9">
            <p>I led the group, wrote two sections of the three-page report and made both diagrams.</p>
            <Link
              href="/industry-talk/creative-thinking/"
              className="mt-1 inline-flex items-center min-h-[44px] text-sm font-medium text-white underline underline-offset-4 focus-visible:outline-white"
            >
              See the Creative Thinking work
            </Link>
          </div>
        </div>
      </section>

      <section
        id={ortech.slug}
        aria-labelledby={`${ortech.slug}-heading`}
        className={`${anchorClass} bg-canvas ${gutter} py-12 lg:py-16`}
      >
        <TalkHeading talk={ortech} />
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-800">
          Our practice case was Retail360, a made-up chain of 10 stores. Each store sends a weekly Excel file and
          headquarters joins them by hand. Small differences between the files break the report.
        </p>
        <div className="mt-9 grid sm:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-8">
          <figure>
            <figcaption className="mb-3">
              <span className="block font-display text-xl font-semibold tracking-[-0.02em] text-ink-950">Before</span>
              <span className="text-sm">10 stores, 10 different layouts</span>
            </figcaption>
            <BranchFiles files={mixedFiles} keyPositions={mixedPositions} />
          </figure>
          <figure>
            <figcaption className="mb-3">
              <span className="block font-display text-xl font-semibold tracking-[-0.02em] text-ink-950">After</span>
              <span className="text-sm">10 stores, one agreed layout</span>
            </figcaption>
            <BranchFiles files={mixedFiles.map(() => [3, 3, 3, 3])} keyPositions={mixedFiles.map(() => 1)} />
          </figure>
        </div>
        <p className="mt-5 text-sm text-ink-600">
          An illustration, not real data. Each row is one store’s file. The dark block is the same information in every
          file.
        </p>
        <div className="mt-9 border-t border-line-strong pt-4 grid lg:grid-cols-12 gap-x-12 gap-y-1">
          <h3 className="lg:col-span-3 text-base font-semibold">My part</h3>
          <div className="lg:col-span-9">
            <p>I wrote the project management section of our group report, using two published studies.</p>
            <Link
              href="/industry-talk/ortech-retail360/"
              className="mt-1 inline-flex items-center min-h-[44px] text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4"
            >
              See the ORTECH work
            </Link>
          </div>
        </div>
        <div className="mt-5 border-t border-line-strong pt-4 grid lg:grid-cols-12 gap-x-12 gap-y-1">
          <h3 className="lg:col-span-3 text-base font-semibold">Where I used it</h3>
          <div className="lg:col-span-9">
            <p>
              In JomKerja, our design project, records from three faculties share one layout and carry a faculty code.
            </p>
            <Link
              href="/design-thinking/"
              className="mt-1 inline-flex items-center min-h-[44px] text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4"
            >
              See the JomKerja design
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="next-heading" className={`bg-surface border-t border-line ${gutter} py-12 lg:py-14`}>
        <h2 id="next-heading" className="text-[clamp(1.75rem,3.6cqw,2.25rem)] font-semibold tracking-[-0.03em]">
          Next, data engineering at a Formula 1 race
        </h2>
        <Link
          href="/lifecycle-video/"
          className="mt-6 inline-flex items-center min-h-[44px] px-5 rounded-sm border border-ink-950 bg-ink-950 text-sm font-medium text-white hover:border-accent hover:bg-accent transition-colors duration-150"
        >
          See the lifecycle video
        </Link>
      </section>
    </div>
  );
}
