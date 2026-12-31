import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ArtifactGroup } from '@/types';
import { getArtifact } from '@/data/artifacts';
import { reflectionsData } from '@/data/reflections';
import { YouTubeFacade } from './YouTubeFacade';
import { video } from '@/data/facts';

const gutter = 'px-5 sm:px-8 lg:px-12';

const myPart = video.chapters.filter((chapter) => chapter.mine);
const myPartEnd = video.chapters[video.chapters.indexOf(myPart[myPart.length - 1]) + 1];

const stages = [
  { name: 'Generation', job: 'Sensors on the car create the data.' },
  { name: 'Ingestion', job: 'The data moves from the car to the team’s systems.' },
  { name: 'Storage', job: 'Live and past race data is kept.' },
  { name: 'Transformation', job: 'Raw data is cleaned and combined.', mine: true },
  { name: 'Serving', job: 'Results reach the people who need them.', mine: true },
];
const undercurrents = [
  { name: 'Security', job: 'protects the data at every stage' },
  { name: 'Orchestration', job: 'keeps every step in the right order' },
];

const deliveries = [
  { label: 'Car data to the Mercedes factory in the UK, from races in Europe', time: '10 ms', milliseconds: 10 },
  { label: 'Pit stop prediction to live TV', time: 'Under 500 ms', milliseconds: 500 },
];

function StagesDiagram() {
  return (
    <figure className="mt-9">
      <ol className="grid xl:grid-cols-5 gap-1.5">
        {stages.map((stage, index) => (
          <li
            key={stage.name}
            data-stage={stage.mine ? 'mine' : 'team'}
            className={`p-4 xl:min-h-[10.5rem] border border-ink-950 ${
              stage.mine ? 'bg-ink-950 text-white forced-colors:border-4' : 'bg-surface text-ink-950'
            }`}
          >
            <span className="font-mono text-sm">{index + 1}</span>
            <span className="mt-1 xl:mt-3 block font-display text-[1.1875rem] font-semibold leading-tight tracking-[-0.03em]">
              {stage.name}
            </span>
            <span className="mt-1.5 block text-sm">{stage.job}</span>
            {stage.mine && <span className="sr-only">Presented by me.</span>}
          </li>
        ))}
      </ol>
      <ul className="mt-1.5 space-y-1.5">
        {undercurrents.map((undercurrent) => (
          <li key={undercurrent.name} className="border border-ink-950 bg-accent-tint px-4 py-3">
            <span className="font-display font-semibold text-ink-950">{undercurrent.name}</span> {undercurrent.job}
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-sm text-ink-600">I presented Transformation and Serving.</figcaption>
    </figure>
  );
}

function SensorsVisual() {
  return (
    <figure>
      <p className="font-display text-[clamp(1.5rem,3.2cqw,2.125rem)] font-semibold leading-tight tracking-[-0.03em]">
        About 300 sensors on the car
      </p>
      <svg
        aria-hidden="true"
        viewBox="0 0 900 100"
        preserveAspectRatio="none"
        className="mt-4 block w-full h-24 fill-current text-white forced-colors:text-[CanvasText]"
      >
        {Array.from({ length: 300 }, (_, index) => {
          const height = 25 + ((index * 47) % 76);
          return <rect key={index} x={index * 3} y={100 - height} width={1.5} height={height} />;
        })}
      </svg>
      <p className="mt-9 font-display text-[clamp(1.5rem,3.2cqw,2.125rem)] font-semibold leading-tight tracking-[-0.03em]">
        One tyre bar on TV
      </p>
      <div aria-hidden="true" className="mt-4 h-14 border border-white flex">
        <span className="block w-3/5 bg-white forced-colors:bg-[CanvasText]" />
      </div>
      <p aria-hidden="true" className="mt-1.5 flex justify-between text-sm">
        <span>0% tyre life</span>
        <span>100%</span>
      </p>
      <figcaption className="mt-4 text-sm">
        One line per sensor. The heights and the tyre reading are examples. The TV bar uses live speed, cornering and
        weather data.
      </figcaption>
    </figure>
  );
}

export function LifecycleVideoOverview({ group }: { group: ArtifactGroup }) {
  const artifact = getArtifact(group.slug, 'formula-1');
  const reflection = reflectionsData.find((entry) => entry.artifactSlug === 'formula-1');
  if (!reflection || !artifact?.embedVideoId || !artifact.media) notFound();
  const [poster] = artifact.media;
  const [recording, slides] = artifact.deliverables;
  return (
    <div className="mx-[calc(50%-50cqw)] -mt-8 sm:-mt-12 -mb-24 sm:-mb-28">
      <header className={`bg-subtle ${gutter} pt-10 lg:pt-14 pb-12`}>
        <h1 className="text-[clamp(2.75rem,9cqw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          {group.shortTitle}
        </h1>
        <p className="mt-5 mb-8 max-w-3xl text-lg text-ink-800 text-pretty">
          My team explains data engineering in five minutes, by following the data from a Formula 1 car.
        </p>
        <YouTubeFacade
          videoId={artifact.embedVideoId}
          title={artifact.title}
          posterSrc={poster.src}
          posterWidth={poster.width}
          posterHeight={poster.height}
          chapters={video.chapters}
        />
        <div className="mt-3 flex flex-wrap items-center gap-x-6">
          {[
            { label: 'Watch on YouTube', url: recording.url },
            { label: 'Open the slides', url: slides.url },
          ].map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4"
            >
              {link.label}
            </a>
          ))}
          <p className="text-sm text-ink-600">Group S03-G7, case study 27, published 30 November 2026</p>
        </div>
      </header>

      <section aria-labelledby="stages-heading" className={`bg-canvas ${gutter} py-12 lg:py-16`}>
        <h2
          id="stages-heading"
          className="text-[clamp(2rem,4.6cqw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance"
        >
          Five stages and two jobs that never stop.
        </h2>
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-800">
          Formula 1 cars send more than {video.millionReadings} million sensor readings every second. Each stage depends on the one before
          it.
        </p>
        <StagesDiagram />
      </section>

      <section aria-labelledby="part-heading" className={`bg-accent text-white ${gutter} py-12 lg:py-16`}>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id="part-heading" className="text-white">
              <span className="block font-sans text-base font-medium tracking-normal">My part, {myPart[0].time} to {myPartEnd.time}</span>{' '}
              <span className="mt-2 block text-[clamp(2rem,4.6cqw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance">
                Turn raw signals into clear answers.
              </span>
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-relaxed">
              I wrote and presented Transformation and Serving. I also put together the references.
            </p>
            <p className="mt-4 text-[1.0625rem] leading-relaxed">
              Before anyone can use the data, it has to be lined up, gaps in the radio signal fixed and crash laps
              removed. It is then joined with more than 70 years of race history.
            </p>
          </div>
          <div className="lg:col-span-7">
            <SensorsVisual />
          </div>
        </div>
      </section>

      <section aria-labelledby="speed-heading" className={`bg-surface ${gutter} py-12 lg:py-16`}>
        <h2
          id="speed-heading"
          className="text-[clamp(2rem,4.6cqw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance"
        >
          An answer only helps if it arrives in time.
        </h2>
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-800">
          Engineers watch live dashboards. Strategists time pit stops. Fans see graphics on TV.
        </p>
        <figure className="mt-9">
          <dl className="space-y-6">
            {deliveries.map((delivery) => (
              <div key={delivery.label}>
                <dt>{delivery.label}</dt>
                <dd className="mt-2">
                  <span aria-hidden="true" className="block h-12 border-b border-line-strong">
                    <span
                      data-milliseconds={delivery.milliseconds}
                      className="block h-full bg-ink-950 forced-colors:bg-[CanvasText]"
                      style={{ width: `${(delivery.milliseconds / 500) * 100}%` }}
                    />
                  </span>
                  <span className="mt-2 block font-display text-2xl font-semibold tracking-[-0.03em] text-ink-950">
                    {delivery.time}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <figcaption className="mt-5 text-sm text-ink-600">
            Drawn to scale, with the second bar at its 500 ms limit. Figures published by Mercedes and AWS, with sources listed under the video on YouTube.
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="reflection-heading" className={`bg-subtle ${gutter} py-12 lg:py-16`}>
        <h2 id="reflection-heading">
          <span className="block font-sans text-base font-medium tracking-normal text-ink-600">What I learned</span>{' '}
          <span className="mt-2 block text-[clamp(2rem,4.6cqw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance">
            {reflection.lesson}
          </span>
        </h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6 lg:gap-12">
          <div className="border-t border-line-strong pt-4">
            <h3 className="text-base font-semibold">The challenge and my decision</h3>
            <p className="mt-2 leading-relaxed text-ink-800">{reflection.challengeAndDecision}</p>
          </div>
          <div className="border-t border-line-strong pt-4">
            <h3 className="text-base font-semibold">What I would improve next</h3>
            <p className="mt-2 leading-relaxed text-ink-800">{reflection.nextImprovement}</p>
          </div>
        </div>
        <Link
          href={`/reflection/#${artifact.slug}`}
          className="mt-4 inline-flex items-center min-h-[44px] text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4"
        >
          Read my full reflection on this video
        </Link>
      </section>

      <section aria-labelledby="next-heading" className={`bg-surface ${gutter} py-12 lg:py-14`}>
        <h2 id="next-heading" className="text-[clamp(1.75rem,3.6cqw,2.25rem)] font-semibold tracking-[-0.03em]">
          Next, what happens when the data is wrong
        </h2>
        <Link
          href="/case-studies/"
          className="mt-6 inline-flex items-center min-h-[44px] px-5 rounded-sm border border-ink-950 bg-ink-950 text-sm font-medium text-white hover:border-accent hover:bg-accent transition-colors duration-150"
        >
          See my case studies
        </Link>
      </section>
    </div>
  );
}
