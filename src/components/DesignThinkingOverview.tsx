import React from 'react';
import Link from 'next/link';
import type { ArtifactGroup } from '@/types';
import { getArtifact } from '@/data/artifacts';
import { jomkerjaDesign, survey } from '@/data/facts';

const gutter = 'px-5 sm:px-8 lg:px-12';
const prototypeUrl = getArtifact('design-thinking', 'jomkerja')?.deliverables[0].url;

const steps = [
  { id: 'empathize', name: 'Empathize', result: `Asked ${survey.students} students and interviewed ${survey.interviews} people` },
  { id: 'define', name: 'Define', result: 'Found three problems to solve first' },
  { id: 'ideate', name: 'Ideate', result: 'Scored five ideas and kept one' },
  { id: 'prototype', name: 'Prototype', result: `Drew 4 wireframes, then built ${jomkerjaDesign.screens} screens`, mine: true },
  { id: 'test', name: 'Test', result: 'Checked with simulated answers only' },
];

const workloadAnswers = [
  { label: 'Often', count: 9, tone: 'bg-ink-950 forced-colors:bg-[CanvasText]' },
  { label: 'Sometimes', count: 19, tone: 'bg-ink-600 forced-colors:bg-[CanvasText]' },
  { label: 'Rarely', count: 6, tone: '' },
  { label: 'Never', count: 3, tone: '' },
];
const problems = [
  { label: 'Poor communication', count: 23 },
  { label: 'Unclear responsibilities', count: 16 },
  { label: 'Progress is hard to track', count: 16 },
];
const ideas = [
  { label: 'One shared workspace', score: 4.8, chosen: true },
  { label: 'Peer rating forms in e-Learning', score: 2.7 },
  { label: 'GitHub commit dashboard', score: 2.65 },
  { label: 'WhatsApp check-in bot', score: 2.5 },
  { label: 'Shared Excel tracker', score: 2.4 },
];
const rows = [
  { label: 'clean rows kept', count: 284, tone: 'bg-ink-950 forced-colors:bg-[CanvasText]' },
  { label: 'duplicates removed', count: 19, tone: 'bg-surface' },
  { label: 'rows flagged with errors', count: 9, tone: 'bg-surface' },
];

function StepHeading({
  step,
  name,
  children,
  inverted = false,
}: {
  step: number;
  name: string;
  children: React.ReactNode;
  inverted?: boolean;
}) {
  return (
    <h2 id={`${steps[step - 1].id}-heading`} className={inverted ? 'text-white' : ''}>
      <span className={`block font-sans text-base font-medium tracking-normal ${inverted ? 'text-white' : 'text-ink-600'}`}>
        Step {step}, {name}
      </span>{' '}
      <span className="mt-2 block text-[clamp(2rem,5.4cqw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance">
        {children}
      </span>
    </h2>
  );
}

const sectionClass = `scroll-mt-14 lg:scroll-mt-0 ${gutter} py-12 lg:py-16`;

export function DesignThinkingOverview({ group }: { group: ArtifactGroup }) {
  return (
    <div className="mx-[calc(50%-50cqw)] -mt-8 sm:-mt-12 -mb-24 sm:-mb-28">
      <header className={`bg-subtle ${gutter} pt-10 lg:pt-14 pb-8`}>
        <h1 className="text-[clamp(2.75rem,8.4cqw,5rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-balance">
          {group.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-ink-800">
          Group work is often unfair. My team of four asked students about it, then designed JomKerja, a workspace that
          shows who did what.
        </p>
        <a
          href={prototypeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center min-h-[44px] px-5 rounded-sm border border-ink-950 bg-ink-950 text-sm font-medium text-white hover:border-accent hover:bg-accent transition-colors duration-150"
        >
          Try the Figma prototype
        </a>
        <nav aria-label="Design steps" className="mt-9">
          <ol className="border-t-2 border-ink-950">
            {steps.map((step, index) => (
              <li key={step.id} className="border-b border-line-strong">
                <a href={`#${step.id}`} className="group grid grid-cols-[1.5rem_minmax(0,1fr)] sm:grid-cols-[1.5rem_8.5rem_minmax(0,1fr)_auto] sm:items-baseline gap-x-3 py-3">
                  <span className="font-mono text-sm text-ink-600">{index + 1}</span>
                  <span className="font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-ink-950 group-hover:text-accent">
                    {step.name}
                  </span>
                  <span className="col-start-2 sm:col-start-auto text-ink-800">{step.result}</span>
                  {step.mine && (
                    <span className="col-start-2 sm:col-start-auto text-sm font-semibold text-accent">My work</span>
                  )}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <section id="empathize" aria-labelledby="empathize-heading" className={`bg-canvas ${sectionClass}`}>
        <StepHeading step={1} name="Empathize">
          {survey.unequalWorkload} of {survey.students} students had faced unequal workloads.
        </StepHeading>
        <figure className="mt-9">
          <div aria-hidden="true" className="flex gap-[3px] sm:gap-1.5">
            {workloadAnswers.flatMap((answer) =>
              Array.from({ length: answer.count }, (_, index) => (
                <span
                  key={`${answer.label}-${index}`}
                  data-answer={answer.label}
                  className={`h-24 sm:h-32 flex-1 border border-ink-950 ${answer.tone}`}
                />
              ))
            )}
          </div>
          <dl className="mt-3 flex gap-[3px] sm:gap-1.5">
            {workloadAnswers.map((answer) => (
              <div key={answer.label} style={{ flexGrow: answer.count, flexBasis: 0 }} className="min-w-0 last:flex last:flex-col last:items-end sm:last:block">
                <dt className="text-sm text-ink-600">{answer.label}</dt>
                <dd className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink-950">{answer.count}</dd>
              </div>
            ))}
          </dl>
          <figcaption className="mt-4 text-sm text-ink-600">
            One bar per student. Real survey of UTM students, December 2026.
          </figcaption>
        </figure>
        <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-800">
          We also interviewed two students and one lecturer. A teammate ran the survey and the interviews.
        </p>
      </section>

      <section id="define" aria-labelledby="define-heading" className={`bg-surface border-y border-line ${sectionClass}`}>
        <div className="grid lg:grid-cols-12 gap-9 lg:gap-12">
          <div className="lg:col-span-6">
            <StepHeading step={2} name="Define">
              Chat does not show who did what.
            </StepHeading>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-800">
              22 of the {survey.students} students followed progress through group chat. Without a clear record of the work, deadlines slip
              and peer grading becomes a matter of opinion.
            </p>
          </div>
          <figure className="lg:col-span-6">
            <p className="font-display font-semibold text-ink-950">The three most common problems</p>
            <dl className="mt-4 space-y-4">
              {problems.map((problem) => (
                <div key={problem.label}>
                  <dt className="text-sm">{problem.label}</dt>
                  <dd className="mt-1 flex items-center gap-3">
                    <span className="grow h-9 border-b border-line-strong">
                      <span
                        data-count={problem.count}
                        className="block h-full border border-ink-950 bg-ink-950 forced-colors:bg-[CanvasText]"
                        style={{ width: `${(problem.count / survey.students) * 100}%` }}
                      />
                    </span>
                    <span className="w-8 text-right font-display text-xl font-semibold text-ink-950">{problem.count}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <figcaption className="mt-4 text-sm text-ink-600">
              Out of {survey.students} students. Each could choose more than one.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="ideate" aria-labelledby="ideate-heading" className={`bg-accent-tint ${sectionClass}`}>
        <StepHeading step={3} name="Ideate">
          Five ideas, one clear winner.
        </StepHeading>
        <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-800">
          The other four each relied on one tool or on typing by hand. A teammate led the scoring.
        </p>
        <ol className="mt-8 border-t-2 border-ink-950">
          {ideas.map((idea) => (
            <li key={idea.label} className="border-b border-line-strong py-3 grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_3.5rem] items-center gap-x-5 gap-y-2">
              <span className={idea.chosen ? 'font-display text-[clamp(1.375rem,3cqw,1.875rem)] font-semibold leading-tight tracking-[-0.03em] text-ink-950' : 'text-ink-800'}>
                {idea.label}
                {idea.chosen && <span className="block font-sans text-sm font-normal tracking-normal text-ink-600">Chosen, became JomKerja</span>}
              </span>
              <span aria-hidden="true" className="order-last sm:order-none col-span-2 sm:col-span-1">
                <span
                  data-score={idea.score}
                  className={`block border border-ink-950 ${idea.chosen ? 'h-10 bg-ink-950 forced-colors:bg-[CanvasText]' : 'h-3'}`}
                  style={{ width: `${(idea.score / 5) * 100}%` }}
                />
              </span>
              <span className={`text-right font-display font-semibold text-ink-950 ${idea.chosen ? 'text-2xl' : 'text-lg'}`}>{idea.score.toFixed(2)}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-ink-600">Our own scores, out of 5.</p>
      </section>

      <section id="prototype" aria-labelledby="prototype-heading" className="scroll-mt-14 lg:scroll-mt-0">
        <div className={`bg-accent text-white ${gutter} py-12 lg:py-16`}>
          <StepHeading inverted step={4} name="Prototype. My work">
            I drew it in grey first, then made it real.
          </StepHeading>
          <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed">
            Grey wireframes let us question the layout before I spent time on detail. I drew four, then built a
            prototype with 10 clickable screens.
          </p>
          <div className="mt-9 grid lg:grid-cols-12 gap-7 lg:gap-0">
            <figure className="min-w-0 lg:col-span-7 lg:row-start-1 lg:col-start-1">
              <figcaption className="mb-2 text-sm">First, the wireframe</figcaption>
              <div className="overflow-hidden border border-white">
              <img
                src="/images/scst1133/dt-fairness-wireframe.webp"
                alt="Grey wireframe of the Team Fairness screen, listing four demo teammates with a bar for each share of the work"
                width={1400}
                height={709}
                loading="lazy"
                decoding="async"
                className="block h-auto max-w-none w-[620px] sm:w-full"
              />
              </div>
            </figure>
            <figure className="min-w-0 lg:col-span-9 lg:col-start-4 lg:-mt-6 relative">
              <div className="overflow-hidden border border-white">
              <img
                src="/images/scst1133/dt-fairness-finished.webp"
                alt="Finished Team Fairness screen in Figma with the same layout, now with colour, status labels and work evidence"
                width={1400}
                height={866}
                loading="lazy"
                decoding="async"
                className="block h-auto max-w-none w-[620px] sm:w-full"
              />
              </div>
              <figcaption className="mt-2 text-sm">Then, the finished screen. Names and numbers are demo data.</figcaption>
            </figure>
          </div>
          <a
            href={prototypeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center min-h-[44px] text-sm font-medium text-white underline underline-offset-4 focus-visible:outline-white"
          >
            Try the Figma prototype
          </a>
        </div>
        <div className={`bg-canvas ${gutter} py-12 lg:py-14`}>
          <h3 className="text-[clamp(1.5rem,3.4cqw,2rem)] font-semibold leading-tight tracking-[-0.03em]">
            I also built the data behind it
          </h3>
          <p className="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed text-ink-800">
            A Python and SQL pipeline cleans work records from three faculties and hides student IDs. I drew the data flow
            diagrams too.
          </p>
          <figure className="mt-7">
            <div aria-hidden="true" className="flex h-16">
              {rows.map((row) => (
                <span
                  key={row.label}
                  data-rows={row.count}
                  style={{ flexGrow: row.count, flexBasis: 0 }}
                  className={`border border-ink-950 -ml-px first:ml-0 ${row.tone}`}
                />
              ))}
            </div>
            <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
              {rows.map((row) => (
                <div key={row.label} className="flex items-baseline gap-2">
                  <dt className="order-last text-sm">{row.label}</dt>
                  <dd className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink-950">{row.count}</dd>
                </div>
              ))}
            </dl>
            <figcaption className="mt-3 text-sm text-ink-600">
              {jomkerjaDesign.simulatedRows} simulated rows, drawn to scale. We made them up to test the pipeline.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="test" aria-labelledby="test-heading" className={`bg-subtle ${sectionClass}`}>
        <div className="grid lg:grid-cols-12 gap-9 lg:gap-12 lg:items-center">
          <div className="lg:col-span-7">
            <StepHeading step={5} name="Test">
              Real students have not tested it yet.
            </StepHeading>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-800">
              The {survey.simulatedAnswers} test responses are simulated. They do not show that the design works. My next step is live
              testing with student groups from all three faculties.
            </p>
          </div>
          <figure className="lg:col-span-5">
            <div aria-hidden="true" className="grid grid-cols-6 gap-2">
              {Array.from({ length: survey.simulatedAnswers }, (_, index) => (
                <span key={index} data-response="simulated" className="block aspect-square border-2 border-dashed border-ink-950" />
              ))}
            </div>
            <figcaption className="mt-3 text-sm text-ink-600">12 empty places, waiting for real answers</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="next-heading" className={`bg-surface ${gutter} py-12 lg:py-14`}>
        <h2 id="next-heading" className="text-[clamp(1.75rem,3.6cqw,2.25rem)] font-semibold tracking-[-0.03em]">
          See the full project
        </h2>
        <p className="mt-3 max-w-2xl">
          Diagrams, my role and what I learned. Our final report, video and slides are still in progress.
        </p>
        <Link
          href="/design-thinking/jomkerja/"
          className="mt-6 inline-flex items-center min-h-[44px] px-5 rounded-sm border border-ink-950 bg-ink-950 text-sm font-medium text-white hover:border-accent hover:bg-accent transition-colors duration-150"
        >
          Read the JomKerja project
        </Link>
      </section>
    </div>
  );
}
