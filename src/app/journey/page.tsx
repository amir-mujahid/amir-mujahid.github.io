import { createHash } from 'node:crypto';
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { flu, pageNames } from '@/data/facts';
import { courseThemeGroups } from '@/data/journey';
import { linkName } from '@/lib/navigation';
import { getArtifactsByGroup } from '@/data/artifacts';
import type { CourseTopicItem } from '@/types';

export const metadata: Metadata = {
  title: `${pageNames['/journey/']} | Amir Mujahid`,
  description:
    'All 15 official SCST1133 Data Engineering Ecosystem topics organized across four connected themes and linked directly to real coursework.',
};

const gutter = 'px-5 sm:px-8 lg:px-12';
const surfaces = ['bg-canvas', 'bg-surface', 'bg-subtle', 'bg-accent-tint'];

const tools = [
  { name: 'GitHub', use: 'Version control and publishing' },
  { name: 'Figma', use: 'Clickable prototypes' },
  { name: 'Google Stitch', use: 'Interface ideas from prompts' },
  { name: 'Google Vids', use: 'Short video walkthroughs' },
];
const fluPeaks = [
  { source: 'Google Flu Trends', percent: flu.googlePercent, bar: 'border-accent bg-accent' },
  { source: 'CDC, from doctor reports', percent: flu.officialPercent, bar: 'border-ink-950 bg-ink-950' },
];

const exampleId = 'student-001';
const storedId = `USR-${createHash('sha256').update(exampleId).digest('hex').slice(0, 8).toUpperCase()}`;

const topicId = (topic: CourseTopicItem) => topic.number.toLowerCase().replace(' ', '-');
const topicNumber = (topic: CourseTopicItem) => topic.number.replace('Topic ', '');

function ToolsVisual() {
  return (
    <dl className="border-t-2 border-ink-950">
      {tools.map((tool) => (
        <div key={tool.name} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2.5 border-b border-line-strong">
          <dt className="font-display text-[clamp(1.375rem,3cqw,2rem)] font-semibold tracking-[-0.03em] text-ink-950">
            {tool.name}
          </dt>
          <dd className="text-sm">{tool.use}</dd>
        </div>
      ))}
    </dl>
  );
}

function FluVisual() {
  return (
    <figure>
      <p className="font-display font-semibold text-ink-950">Peak flu rate, two answers</p>
      <dl className="mt-4 space-y-4">
        {fluPeaks.map((peak) => (
          <div key={peak.source}>
            <dt className="text-sm">{peak.source}</dt>
            <dd className="mt-1 flex items-end gap-3">
              <span
                data-rate={peak.percent}
                className={`block h-14 border ${peak.bar}`}
                style={{ width: `${peak.percent * 7}%` }}
              />
              <span className="font-display text-3xl font-semibold leading-none tracking-[-0.03em] text-ink-950">
                {peak.percent}%
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-4 text-sm text-ink-600">
        More data did not mean better data. From our Topic 3 case study, drawn to scale.
      </figcaption>
    </figure>
  );
}

function LifecycleVisual() {
  const [thumbnail] = getArtifactsByGroup('lifecycle-video')[0].media ?? [];
  return (
    <figure>
      <img
        src={thumbnail.src}
        alt={thumbnail.alt}
        width={thumbnail.width}
        height={thumbnail.height}
        loading="lazy"
        decoding="async"
        className="w-full h-auto"
      />
      <figcaption className="mt-3 text-sm text-ink-600">
        Our five-minute lifecycle video. I presented Transformation and Serving.
      </figcaption>
    </figure>
  );
}

function PrivacyVisual() {
  return (
    <figure>
      <p className="text-sm text-ink-600">A student ID goes in</p>
      <p className="mt-1 font-mono text-[clamp(1.25rem,3cqw,1.75rem)] font-medium leading-none text-ink-950">{exampleId}</p>
      <p className="mt-6 text-sm text-ink-600">Only this is stored</p>
      <p className="mt-1 font-mono text-[clamp(2rem,6cqw,3.75rem)] font-medium leading-none tracking-[-0.04em] text-accent">
        {storedId}
      </p>
      <figcaption className="mt-5 text-sm text-ink-600">
        Our JomKerja data pipeline hides IDs with a SHA-256 hash. This ID is an example.
      </figcaption>
    </figure>
  );
}

const visuals = [ToolsVisual, FluVisual, LifecycleVisual, PrivacyVisual];

export default function JourneyPage() {
  const topics = courseThemeGroups.flatMap((theme) => theme.topics);
  const connected = topics.filter((topic) => topic.relatedWork?.length).length;

  return (
    <div className="mx-[calc(50%-50cqw)] -mt-8 sm:-mt-12 -mb-24 sm:-mb-28">
      <header className={`bg-subtle ${gutter} pt-10 lg:pt-14 pb-10`}>
        <h1 className="text-[clamp(2.75rem,8cqw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          {pageNames['/journey/']}
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-ink-800">
          What I studied in SCST1133 Data Engineering Ecosystem and the work it connects to.
        </p>
      </header>

      <nav aria-labelledby="map-heading" className={`bg-accent text-white ${gutter} py-10 lg:py-12`}>
        <h2
          id="map-heading"
          className="max-w-3xl text-[clamp(1.875rem,4.4cqw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white text-balance"
        >
          {connected} of {topics.length} topics connect to work on this site.
        </h2>
        <div className="mt-8 space-y-4">
          {courseThemeGroups.map((theme) => (
            <div key={theme.id}>
              <a
                href={`#${theme.id}`}
                className="inline-flex items-center min-h-[44px] lg:min-h-[28px] text-sm font-medium text-white underline decoration-white/50 hover:decoration-white underline-offset-4 focus-visible:outline-white"
              >
                {theme.name}
              </a>
              <ul className="mt-1 flex flex-wrap gap-1.5 sm:grid sm:grid-cols-[repeat(15,minmax(0,1fr))]">
                {theme.topics.map((topic) => (
                  <li key={topic.number} style={{ gridColumn: Number(topicNumber(topic)) }}>
                    <a
                      href={`#${topicId(topic)}`}
                      aria-label={`Topic ${Number(topicNumber(topic))}: ${topic.title}${topic.relatedWork?.length ? '' : ' (no linked work)'}`}
                      className={`flex items-center justify-center h-11 lg:h-12 w-11 sm:w-auto border border-white font-display font-semibold focus-visible:outline-white ${
                        topic.relatedWork?.length ? 'bg-white text-accent hover:bg-accent-tint forced-colors:forced-color-adjust-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]' : 'text-white hover:bg-accent-hover'
                      }`}
                    >
                      {Number(topicNumber(topic))}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/90">
          Topics in semester order. Filled topics link to work. Outlined topics have no linked work.
        </p>
      </nav>

      {courseThemeGroups.map((theme, index) => {
        const Visual = visuals[index];
        return (
          <section
            key={theme.id}
            id={theme.id}
            aria-labelledby={`${theme.id}-heading`}
            className={`scroll-mt-14 lg:scroll-mt-0 ${surfaces[index]} ${gutter} py-12 lg:py-16`}
          >
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-sm text-ink-600">Theme {index + 1}</p>
                <h2
                  id={`${theme.id}-heading`}
                  className="mt-1 text-[clamp(2rem,4.4cqw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance"
                >
                  {theme.name}
                </h2>
                <p className="mt-4 text-[1.0625rem]">{theme.description}</p>
              </div>
              <div className="lg:col-span-6">
                <Visual />
              </div>
            </div>

            <div className={`mt-10 lg:mt-14${index > 0 ? ' cv-auto' : ''}`}>
              {theme.topics.map((topic) => (
                <article
                  key={topic.number}
                  id={topicId(topic)}
                  className="scroll-mt-14 lg:scroll-mt-0 border-t border-line-strong py-6 grid lg:grid-cols-12 lg:gap-x-12"
                >
                  <p className="mb-1 lg:mb-0 lg:col-span-2 flex items-baseline gap-1.5 lg:block text-ink-950">
                    <span className="block text-sm text-ink-600">Topic </span>
                    <span className="block font-display text-2xl lg:text-[3rem] font-semibold leading-none tracking-[-0.05em]">
                      {topicNumber(topic)}
                    </span>
                  </p>
                  <div className="lg:col-span-5">
                    <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em]">{topic.title}</h3>
                    {topic.isUpcoming && <p className="mt-1 text-sm font-medium text-ink-950">Upcoming</p>}
                    <p className="mt-2 text-[0.9375rem]">{topic.summary}</p>
                    {topic.relatedWork && (
                      <ul className="mt-2">
                        {topic.relatedWork.map((href) => (
                          <li key={href}>
                            <Link
                              href={href}
                              className="inline-flex items-center min-h-[44px] lg:min-h-[32px] text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4"
                            >
                              {linkName(href)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {!topic.isBreak && topic.keyConcepts.length > 0 && (
                    <ul className="lg:col-span-5 mt-3 lg:mt-1 space-y-1.5 text-sm text-ink-600 list-disc pl-4 marker:text-ink-500">
                      {topic.keyConcepts.map((concept) => (
                        <li key={concept}>{concept}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </section>
        );
      })}

      <section aria-labelledby="next-heading" className={`bg-surface ${gutter} py-12 lg:py-14`}>
        <h2 id="next-heading" className="text-[clamp(1.75rem,3.6cqw,2.25rem)] font-semibold tracking-[-0.03em]">
          Next, what each piece of work taught me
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
