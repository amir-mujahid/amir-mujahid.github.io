import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { flu, survey } from '@/data/facts';
import { courseSummaryData } from '@/data/summary';

export const metadata: Metadata = {
  title: `${courseSummaryData.title} | Amir Mujahid`,
  description:
    'Semester synthesis of SCST1133 Data Engineering Ecosystem takeaways, perspective shift and next technical goals.',
};

const gutter = 'px-5 sm:px-8 lg:px-12';
const sectionHeading = 'text-[clamp(2rem,4.6cqw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance';

const realAnswers = survey.students + survey.interviews;

function ThinkingVisual() {
  return (
    <div className="h-full flex flex-col justify-between">
      {[40, 52, 64, 76, 88, 100].map((width, index) => (
        <span
          key={width}
          style={{ width: `${width}%` }}
          className={`mx-auto h-3.5 border border-ink-950 ${index < 3 ? 'bg-ink-950 forced-colors:bg-[CanvasText]' : ''}`}
        />
      ))}
    </div>
  );
}

function FluVisual() {
  return (
    <div className="h-full flex flex-col justify-between">
      {[flu.googlePercent, flu.officialPercent].map((percent) => (
        <span key={percent} className="flex items-center gap-3">
          <span
            style={{ width: `calc((100% - 5rem) * ${percent / flu.googlePercent})` }}
            className="h-12 bg-ink-950 forced-colors:bg-[CanvasText]"
          />
          <span data-flu={percent} className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink-950">
            {percent}%
          </span>
        </span>
      ))}
    </div>
  );
}

function FormatVisual() {
  return (
    <div className="h-full flex flex-col justify-between">
      {Array.from({ length: 4 }, (_, row) => (
        <span key={row} className="grid grid-cols-4 gap-1 h-6">
          {Array.from({ length: 4 }, (_, column) => (
            <span
              key={column}
              className={`border border-ink-950 ${column === 1 ? 'bg-ink-950 forced-colors:bg-[CanvasText]' : 'bg-surface'}`}
            />
          ))}
        </span>
      ))}
    </div>
  );
}

function AnswersVisual() {
  return (
    <div className="h-full grid grid-cols-[repeat(13,minmax(0,1fr))] grid-rows-4 gap-1">
      {Array.from({ length: realAnswers + survey.simulatedAnswers }, (_, index) => (
        <span
          key={index}
          data-real={index < realAnswers}
          className={`border border-ink-950 ${index < realAnswers ? 'bg-ink-950 forced-colors:bg-[CanvasText]' : ''}`}
        />
      ))}
    </div>
  );
}

const lessonVisuals = [ThinkingVisual, FluVisual, FormatVisual, AnswersVisual];

export default function SummaryPage() {
  const { title, overview, change, stages, views, lessons, goals } = courseSummaryData;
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

      <section aria-labelledby="change-heading" className={`bg-accent text-white ${gutter} py-12 lg:py-16`}>
        <h2 id="change-heading" className={`${sectionHeading} text-white`}>
          {change}
        </h2>
        <div className="mt-10 space-y-10">
          {views.map((view) => (
            <div key={view.name}>
              <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">{view.name}</h3>
              <p className="mt-1 max-w-2xl text-[1.0625rem] leading-relaxed">{view.text}</p>
              <ol className="mt-4 grid sm:grid-cols-5 gap-1.5">
                {stages.map((stage) => {
                  const covered = view.covered.includes(stage);
                  return (
                    <li
                      key={stage}
                      data-covered={covered}
                      className={`flex items-center sm:justify-center h-11 sm:h-20 px-4 sm:px-1 border border-white font-display font-semibold sm:text-sm lg:text-base ${
                        covered ? 'bg-white text-accent forced-colors:border-4' : 'border-dashed text-white'
                      }`}
                    >
                      {stage}
                      {!covered && <span className="sr-only">, not part of my thinking yet</span>}
                    </li>
                  );
                })}
              </ol>
              {view.covered.length === stages.length && (
                <p className="mt-1.5 flex items-center sm:justify-center min-h-14 px-4 py-2 border border-white font-medium">
                  Clear formats, quality checks, privacy and a record of changes at every stage
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="lessons-heading" className={`bg-canvas ${gutter} py-12 lg:py-16`}>
        <h2 id="lessons-heading" className={sectionHeading}>
          Four lessons I am keeping
        </h2>
        <ul className="mt-9 grid md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-12">
          {lessons.map((lesson, index) => {
            const Visual = lessonVisuals[index];
            return (
              <li key={lesson.title} className="border-t-2 border-ink-950 pt-5">
                <figure>
                  <div aria-hidden="true" className="h-28">
                    <Visual />
                  </div>
                  <figcaption className="mt-2.5 text-sm text-ink-600">{lesson.caption}</figcaption>
                </figure>
                <h3 className="mt-6 text-[clamp(1.5rem,3.2cqw,1.875rem)] font-semibold leading-tight tracking-[-0.03em]">
                  {lesson.title}
                </h3>
                <p className="mt-2 leading-relaxed text-ink-800">{lesson.text}</p>
                <Link
                  href={lesson.href}
                  className="mt-1 inline-flex items-center min-h-[44px] text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4"
                >
                  {lesson.linkLabel}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="goals-heading" className={`bg-surface ${gutter} py-12 lg:py-16`}>
        <h2 id="goals-heading" className={sectionHeading}>
          What I want to learn next
        </h2>
        <div aria-hidden="true" className="mt-9 hidden sm:grid grid-cols-12 gap-x-10 pb-2 text-sm font-semibold">
          <span className="col-span-5 text-ink-950">So far</span>
          <span className="col-span-7 text-accent">Next</span>
        </div>
        <ul className="mt-9 sm:mt-0 border-t-2 border-ink-950">
          {goals.map((goal) => (
            <li key={goal.tools} className="grid sm:grid-cols-12 gap-x-10 gap-y-3 py-5 border-b border-line-strong">
              <p className="sm:col-span-5 text-ink-600">
                <span className="block text-sm font-semibold text-ink-950 sm:sr-only">So far</span>
                {goal.done}
              </p>
              <p className="sm:col-span-7">
                <span className="block text-sm font-semibold text-accent sm:sr-only">Next</span>
                <span className="block font-display text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink-950">
                  {goal.tools}
                </span>
                <span className="mt-1 block">{goal.next}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="next-heading" className={`bg-subtle ${gutter} py-12 lg:py-14`}>
        <h2 id="next-heading" className="text-[clamp(1.75rem,3.6cqw,2.25rem)] font-semibold tracking-[-0.03em]">
          Last, the people and tools behind this work
        </h2>
        <Link
          href="/sources/"
          className="mt-6 inline-flex items-center min-h-[44px] px-5 rounded-sm border border-ink-950 bg-ink-950 text-sm font-medium text-white hover:border-accent hover:bg-accent transition-colors duration-150"
        >
          See my sources and credits
        </Link>
      </section>
    </div>
  );
}
