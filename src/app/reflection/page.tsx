import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { reflectionsData } from '@/data/reflections';
import { getArtifact, getArtifactsByGroup, portfolioChecks } from '@/data/artifacts';
import { pageNames, survey, video } from '@/data/facts';
import type { ArtifactReflection } from '@/types';

export const metadata: Metadata = {
  title: `${pageNames['/reflection/']} | Amir Mujahid`,
  description:
    'What I made, learned, decided and would improve in six pieces of SCST1133 Data Engineering Ecosystem coursework.',
};

const gutter = 'px-5 sm:px-8 lg:px-12';

const responses = [
  { count: survey.students, label: 'survey answers', real: true },
  { count: survey.interviews, label: 'interviews', real: true },
  { count: survey.simulatedAnswers, label: 'test responses, simulated', real: false },
];
const startOf = (chapter: string) => video.chapters.find((entry) => entry.name === chapter)?.time ?? video.length;
const toSeconds = (time: string) => {
  const [minutes, seconds] = time.split(':').map(Number);
  return minutes * 60 + seconds;
};
const transformationStart = startOf('Transformation');
const servingStart = startOf('Serving');
const servingEnd = startOf('Security and orchestration');
const videoParts = [
  { name: 'Introduction and Generation', from: startOf('Introduction'), to: startOf('Ingestion'), mine: false },
  { name: 'Ingestion and Storage', from: startOf('Ingestion'), to: transformationStart, mine: false },
  { name: 'Transformation', from: transformationStart, to: servingStart, mine: true },
  { name: 'Serving', from: servingStart, to: servingEnd, mine: true },
  { name: 'Undercurrents and Conclusion', from: servingEnd, to: video.length, mine: false },
].map((part) => ({ ...part, seconds: toSeconds(part.to) - toSeconds(part.from) }));

function ResponsesVisual() {
  return (
    <dl className="space-y-5">
      {responses.map((group) => (
        <div key={group.label}>
          <dt className="text-sm text-white">
            <span className="font-display text-2xl font-semibold tracking-[-0.03em]">{group.count}</span> {group.label}
          </dt>
          <dd aria-hidden="true" className="mt-2 flex flex-wrap gap-1.5">
            {Array.from({ length: group.count }, (_, index) => (
              <span
                key={index}
                data-response={group.real ? 'real' : 'simulated'}
                className={`block w-5 h-5 border border-white ${group.real ? 'bg-white forced-colors:bg-[CanvasText]' : ''}`}
              />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function DiagramVisual() {
  const diagram = getArtifactsByGroup('industry-talk')
    .find((artifact) => artifact.slug === 'creative-thinking')
    ?.media?.find((image) => image.src.includes('hots-bloom-taxonomy'));
  if (!diagram) return null;
  return (
    <figure>
      <img
        src={diagram.src}
        alt={diagram.alt}
        width={diagram.width}
        height={diagram.height}
        loading="lazy"
        decoding="async"
        className="w-full h-auto border border-line-strong"
      />
      <figcaption className="mt-3 text-sm text-ink-600">One of the two diagrams I made for the report.</figcaption>
    </figure>
  );
}

function BranchesVisual() {
  return (
    <figure>
      <p className="text-sm">10 branches, each sending its own weekly Excel file</p>
      <ul className="mt-2 grid grid-cols-5 gap-1.5">
        {Array.from({ length: 10 }, (_, index) => (
          <li
            key={index}
            className="flex items-center justify-center h-11 border border-ink-950 bg-surface font-mono text-sm text-ink-950"
          >
            {index + 1}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm">One agreed format, before any dashboard</p>
      <p className="mt-2 flex items-center justify-center h-14 border border-ink-950 bg-ink-950 font-display text-lg font-semibold text-white">
        Shared data format
      </p>
    </figure>
  );
}

function VideoVisual() {
  return (
    <figure>
      <p className="font-display font-semibold text-ink-950">My part of the five-minute video</p>
      <ol className="mt-3 flex gap-0.5">
        {videoParts.map((part) => (
          <li
            key={part.name}
            data-seconds={part.seconds}
            style={{ flexGrow: part.seconds, flexBasis: 0 }}
            className={`h-16 border ${part.mine ? 'border-accent bg-accent forced-colors:bg-[CanvasText]' : 'border-line-strong bg-subtle'}`}
          >
            <span className="sr-only">
              {part.name}
              {part.mine ? ', presented by me' : ''}
            </span>
          </li>
        ))}
      </ol>
      <p aria-hidden="true" className="mt-1.5 flex justify-between font-mono text-sm text-ink-600">
        <span>{startOf('Introduction')}</span>
        <span>{video.length}</span>
      </p>
      <dl className="mt-3 text-sm">
        <div className="flex gap-3">
          <dt className="font-mono text-ink-950">{transformationStart}</dt>
          <dd>Transformation</dd>
        </div>
        <div className="mt-1 flex gap-3">
          <dt className="font-mono text-ink-950">{servingStart}</dt>
          <dd>Serving, until {servingEnd}</dd>
        </div>
      </dl>
    </figure>
  );
}

function WeeksVisual() {
  return (
    <figure>
      <p className="font-display text-[clamp(2.5rem,7cqw,4.5rem)] font-semibold leading-none tracking-[-0.05em] text-ink-950">
        100 of 108
      </p>
      <p className="mt-2 text-sm">weeks where Google Flu Trends guessed too high</p>
      <svg
        aria-hidden="true"
        viewBox="0 0 323 64"
        preserveAspectRatio="none"
        className="mt-5 block w-full h-16 fill-current text-ink-950"
      >
        {Array.from({ length: 108 }, (_, index) => {
          const height = index < 100 ? 64 : 20;
          return <rect key={index} x={index * 3} y={64 - height} width={2} height={height} />;
        })}
      </svg>
      <figcaption className="mt-3 text-sm text-ink-600">
        One line per week, grouped by result. Tall lines are too high.
      </figcaption>
    </figure>
  );
}

function ChecksVisual() {
  return (
    <div>
      <p className="text-sm">My automated tests check</p>
      <ul className="mt-2 border-t-2 border-ink-950">
        {portfolioChecks.map((check) => (
          <li
            key={check.name}
            data-check
            className="py-2.5 border-b border-line-strong font-display text-[clamp(1.375rem,3cqw,2rem)] font-semibold leading-tight tracking-[-0.03em] text-ink-950"
          >
            {check.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

const presentation: Record<string, { Visual: () => React.ReactNode; surface: string }> = {
  jomkerja: { Visual: ResponsesVisual, surface: 'bg-accent' },
  'creative-thinking': { Visual: DiagramVisual, surface: 'bg-canvas' },
  'ortech-retail360': { Visual: BranchesVisual, surface: 'bg-accent-tint' },
  'formula-1': { Visual: VideoVisual, surface: 'bg-surface' },
  'google-flu-trends': { Visual: WeeksVisual, surface: 'bg-subtle' },
  'eportfolio-architecture': { Visual: ChecksVisual, surface: 'bg-canvas' },
};

const details = [
  { label: 'What I made', key: 'contributionAndPurpose' },
  { label: 'What I learned and used', key: 'learningAndApplication' },
  { label: 'How it connects to the course', key: 'dataEngineeringConnection' },
] as const;

const shortNameOf = (reflection: ArtifactReflection) =>
  getArtifact(reflection.artifactGroup, reflection.artifactSlug)?.shortName;

const workHref = (reflection: ArtifactReflection) =>
  reflection.artifactGroup === 'lifecycle-video'
    ? '/lifecycle-video/'
    : `/${reflection.artifactGroup}/${reflection.artifactSlug}/`;

export default function ReflectionPage() {
  return (
    <div className="mx-[calc(50%-50cqw)] -mt-8 sm:-mt-12 -mb-24 sm:-mb-28">
      <header className={`bg-subtle ${gutter} pt-10 lg:pt-14 pb-8`}>
        <h1 className="text-[clamp(2.75rem,9cqw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          {pageNames['/reflection/']}
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-ink-800">
          Six pieces of coursework and the main lesson I took from each.
        </p>
        <nav aria-label="Lessons" className="mt-8">
          <ol className="border-t-2 border-ink-950">
            {reflectionsData.map((item) => (
              <li key={item.artifactSlug} className="border-b border-line-strong">
                <a
                  href={`#${item.artifactSlug}`}
                  className="group grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-baseline gap-x-6 py-3"
                >
                  <span className="text-sm text-ink-600">{shortNameOf(item)}</span>
                  <span className="font-display text-lg lg:text-xl font-semibold leading-snug tracking-[-0.02em] text-ink-950 group-hover:text-accent">
                    {item.lesson}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      {reflectionsData.map((reflection) => {
        const { artifactSlug: slug } = reflection;
        const shortName = shortNameOf(reflection);
        const { Visual, surface } = presentation[slug];
        const inverted = surface === 'bg-accent';
        return (
          <section key={slug} id={slug} aria-labelledby={`${slug}-heading`} className="scroll-mt-14 lg:scroll-mt-0">
            <div className={`${surface} ${gutter} pt-12 lg:pt-16 ${inverted ? 'pb-12 lg:pb-16 text-white' : ''}`}>
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 lg:items-center">
                <div className="lg:col-span-7">
                  <h2 id={`${slug}-heading`} className={inverted ? 'text-white' : ''}>
                    <span className={`block font-sans text-base font-medium tracking-normal ${inverted ? 'text-white' : 'text-ink-600'}`}>
                      {shortName}
                    </span>{' '}
                    <span className="mt-2 block text-[clamp(2rem,5cqw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance">
                      {reflection.lesson}
                    </span>
                  </h2>
                  <h3 className={`mt-6 text-base font-semibold ${inverted ? 'text-white' : ''}`}>
                    The challenge and my decision
                  </h3>
                  <p className={`mt-1 text-[1.0625rem] leading-relaxed ${inverted ? 'text-white' : 'text-ink-800'}`}>
                    {reflection.challengeAndDecision}
                  </p>
                  <Link
                    href={workHref(reflection)}
                    className={`mt-3 inline-flex items-center min-h-[44px] text-sm font-medium underline underline-offset-4 ${
                      inverted ? 'text-white focus-visible:outline-white' : 'text-accent hover:text-accent-hover'
                    }`}
                  >
                    See the work<span className="sr-only">: {shortName}</span>
                  </Link>
                </div>
                <div className="lg:col-span-5">
                  <Visual />
                </div>
              </div>
            </div>

            <div className={`${inverted ? 'bg-surface' : surface} ${gutter} pt-10 pb-12 lg:pb-16`}>
              <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
                {details.map((detail) => (
                  <div key={detail.key} className="border-t border-line-strong pt-4">
                    <h3 className="text-base font-semibold">{detail.label}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-800">{reflection[detail.key]}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 border-t-2 border-ink-950 pt-4 grid md:grid-cols-3 gap-x-6 gap-y-2 lg:gap-x-10">
                <h3 className="text-base font-semibold">What I would improve next</h3>
                <p className="md:col-span-2 text-lg leading-snug text-ink-950">{reflection.nextImprovement}</p>
              </div>
            </div>
          </section>
        );
      })}

      <section aria-labelledby="next-heading" className={`bg-surface ${gutter} py-12 lg:py-14`}>
        <h2 id="next-heading" className="text-[clamp(1.75rem,3.6cqw,2.25rem)] font-semibold tracking-[-0.03em]">
          Next, what the whole course taught me
        </h2>
        <Link
          href="/summary/"
          className="mt-6 inline-flex items-center min-h-[44px] px-5 rounded-sm border border-ink-950 bg-ink-950 text-sm font-medium text-white hover:border-accent hover:bg-accent transition-colors duration-150"
        >
          Read my learning summary
        </Link>
      </section>
    </div>
  );
}
