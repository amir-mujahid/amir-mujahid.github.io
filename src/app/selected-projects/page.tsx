import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ExternalProject } from '@/types';
import { externalProjectsData } from '@/data/externalProjects';
import { pageNames, payments } from '@/data/facts';

export const metadata: Metadata = {
  title: 'Selected Projects — Data Engineering, Cloud & Full-Stack | Amir Mujahid',
  description:
    `Six engineering projects across Next.js SaaS, ${payments.millions}M-row DuckDB payment pipelines, Microsoft Azure cloud systems, native Kotlin Android, ESP32 IoT and OSINT.`,
};

const [jomkerja, paymentPipeline, enterprise, cmStudyGuide, growbot, cyberx] = externalProjectsData;

const muleRates = [
  { label: 'Normal payments', percent: 0.1 },
  { label: 'Romance scam', percent: 52.8 },
  { label: 'CEO scam', percent: 59.1 },
  { label: 'Account replacement scam', percent: 67.3 },
];
const accessRules = [
  'Submitters cannot approve their own recommendations.',
  'Administrators cannot approve engineering recommendations.',
  'The app cannot edit or delete an audit record.',
];
const mistakeTypes = ['Concept', 'Formula', 'Stoichiometry', 'Calculation', 'Sign', 'Unit'];
const sensors = ['Temperature and humidity', 'Soil moisture', 'Light', 'Plant height', 'Water level'];
const controls = ['Water pump', 'Vent', 'Grow lights', 'LCD screen'];
const solvesByTier = [
  { tier: 'Easy', count: 9 },
  { tier: 'Medium', count: 9 },
  { tier: 'Hard', count: 2 },
  { tier: 'Expert', count: 2 },
];

const anchorClass = 'scroll-mt-14 lg:scroll-mt-0';
const gutter = 'px-5 sm:px-8 lg:px-12';
const linkClass = 'inline-flex items-center min-h-[44px] text-sm font-medium underline underline-offset-4';

function ProjectIntro({
  project,
  proofLabel,
  inverted = false,
}: {
  project: ExternalProject;
  proofLabel?: string;
  inverted?: boolean;
}) {
  const strong = inverted ? 'text-white' : 'text-ink-950';
  const quiet = inverted ? 'text-white/90' : 'text-ink-600';
  const link = inverted ? 'text-white focus-visible:outline-white' : 'text-accent hover:text-accent-hover';
  return (
    <>
      <h2 className={`text-[clamp(2rem,5cqw,3rem)] font-semibold leading-none tracking-[-0.04em] ${strong}`}>
        {project.shortName}
      </h2>
      <p className={`mt-4 text-[1.1875rem] leading-snug font-medium text-pretty ${strong}`}>{project.problemLine}</p>
      <p className={`mt-2 ${inverted ? 'text-white/90' : ''}`}>{project.answerLine}</p>
      <p className={`mt-4 text-sm ${quiet}`}>
        {project.role}
        {project.collaborator ? ` · Built with ${project.collaborator.name}` : ''}
        <br />
        {project.period}
      </p>
      <div className="mt-2 flex flex-wrap gap-x-6">
        <Link href={`/selected-projects/${project.slug}/`} className={`${linkClass} ${link}`}>
          Read the {project.shortName} case study
        </Link>
        {project.collaborator && (
          <a
            href={project.collaborator.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClass} ${link}`}
          >
            {project.collaborator.name} on LinkedIn
          </a>
        )}
        {proofLabel && (
          <a
            href={project.links[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClass} ${link}`}
          >
            {proofLabel}
          </a>
        )}
      </div>
    </>
  );
}

export default function SelectedProjectsPage() {
  const fairnessScreen = jomkerja.media[2];
  const examScreen = cmStudyGuide.media[3];

  return (
    <div className="mx-[calc(50%-50cqw)] -mt-8 sm:-mt-12 -mb-24 sm:-mb-28">
      <header className={`bg-subtle ${gutter} pt-10 lg:pt-14 pb-8`}>
        <h1 className="text-[clamp(2.75rem,9cqw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          {pageNames['/selected-projects/']}
        </h1>
        <p className="mt-5 text-lg text-ink-800">Six projects. Each one starts with a problem.</p>
        <nav aria-label="Jump to a project" className="mt-9">
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 sm:gap-x-8">
            {externalProjectsData.map((project) => (
              <li key={project.slug} className="border-t border-line-strong">
                <a href={`#${project.slug}`} className="group block py-3">
                  <span className="block font-display font-semibold text-ink-950 group-hover:text-accent">
                    {project.shortName}
                  </span>
                  <span className="block text-sm text-ink-600">{project.area}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section id={jomkerja.slug} className={`${anchorClass} bg-canvas pt-12 lg:pt-14`}>
        <div className={`${gutter} max-w-3xl`}>
          <ProjectIntro project={jomkerja} proofLabel="Open jomkerja.app" />
        </div>
        <div className="mt-8 ml-5 sm:ml-8 lg:ml-12 h-[300px] sm:h-[440px] overflow-hidden border-t border-l border-line-strong">
          <img
            src={fairnessScreen.src}
            alt={fairnessScreen.alt}
            width={fairnessScreen.width}
            height={fairnessScreen.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-auto max-w-none w-[760px] -ml-[150px] sm:w-full sm:ml-0"
          />
        </div>
      </section>

      <section id={paymentPipeline.slug} className={`${anchorClass} bg-accent text-white ${gutter} py-12 lg:py-14`}>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <ProjectIntro inverted project={paymentPipeline} />
          </div>
          <figure className="lg:col-span-7">
            <p className="font-display font-semibold">Payments sent to a known mule account</p>
            <dl className="mt-5 space-y-4">
              {muleRates.map((rate) => (
                <div key={rate.label}>
                  <dt className="text-sm">{rate.label}</dt>
                  <dd className="mt-1 flex items-center gap-3">
                    <span className="grow h-10 border-b border-white/50">
                      <span
                        data-rate={rate.percent}
                        className="block h-full border border-white bg-white"
                        style={{ width: `${rate.percent}%` }}
                      />
                    </span>
                    <span className="w-[4.5rem] text-right font-display text-xl font-semibold">{rate.percent}%</span>
                  </dd>
                </div>
              ))}
            </dl>
            <figcaption className="mt-5 text-sm text-white/90">
              Drawn on a 0 to 100% scale. Tested on {payments.holdoutMillions} million later payments, using mule accounts found in the first{' '}
              {payments.trainMillions} million.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id={enterprise.slug} className={`${anchorClass} bg-surface border-b border-line ${gutter} py-12 lg:py-14`}>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <ProjectIntro project={enterprise} />
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm text-ink-600">Three rules in the design</p>
            <ul className="mt-3">
              {accessRules.map((rule) => (
                <li
                  key={rule}
                  className="border-t-2 border-ink-950 pt-3 pb-7 last:pb-0 font-display text-[clamp(1.25rem,2.7cqw,1.625rem)] font-semibold leading-tight tracking-[-0.02em] text-ink-950 text-balance"
                >
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id={cmStudyGuide.slug} className={`${anchorClass} bg-accent-tint ${gutter} pt-12 lg:pt-14`}>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7 lg:pb-14">
            <ProjectIntro project={cmStudyGuide} proofLabel="Open the documentation" />
            <p className="mt-8 text-sm text-ink-600">Six mistakes it can name</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6">
              {mistakeTypes.map((mistake) => (
                <li
                  key={mistake}
                  className="border-t border-ink-950 py-2.5 font-display text-lg sm:text-xl font-semibold text-ink-950"
                >
                  {mistake}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 h-[380px] lg:h-auto lg:max-h-[590px] overflow-hidden flex justify-center">
            <img
              src={examScreen.src}
              alt={examScreen.alt}
              width={examScreen.width}
              height={examScreen.height}
              loading="lazy"
              decoding="async"
              className="w-[260px] lg:w-[290px] h-auto self-start rounded-t-[30px]"
            />
          </div>
        </div>
      </section>

      <section id={growbot.slug} className={`${anchorClass} bg-subtle ${gutter} py-12 lg:py-14`}>
        <div className="max-w-2xl">
          <ProjectIntro project={growbot} />
        </div>
        <div className="mt-10 grid grid-cols-[1fr_auto_1fr] sm:grid-cols-[1fr_11rem_1fr]">
          <div>
            <p className="pb-2 text-sm text-ink-600">Reads</p>
            <ul>
              {sensors.map((sensor) => (
                <li key={sensor} className="h-14 flex items-end pb-2 pr-2 border-b-2 border-ink-950 font-medium leading-tight text-ink-950 text-sm sm:text-base">
                  {sensor}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 px-3 flex flex-col items-center justify-center text-center border border-ink-950 bg-ink-950 text-white">
            <span className="font-display text-xl sm:text-3xl font-semibold tracking-[-0.03em]">ESP32</span>
            <span className="mt-1 text-xs sm:text-sm">every 5 seconds</span>
          </div>
          <div className="text-right">
            <p className="pb-2 text-sm text-ink-600">Controls</p>
            <ul>
              {controls.map((control) => (
                <li key={control} className="h-[4.375rem] flex items-end justify-end pb-2 pl-2 border-b-2 border-ink-950 font-medium leading-tight text-ink-950 text-sm sm:text-base">
                  {control}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-4 text-sm text-ink-600">MASCar ’25 Gold Medal and Best Sensor Invention.</p>
      </section>

      <section id={cyberx.slug} className={`${anchorClass} bg-canvas ${gutter} py-12 lg:py-14`}>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <ProjectIntro project={cyberx} proofLabel="Open the write-ups" />
          </div>
          <figure className="lg:col-span-7">
            <dl className="space-y-3">
              {solvesByTier.map(({ tier, count }) => (
                <div key={tier} className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
                  <dt className="text-sm text-ink-950">{tier}</dt>
                  <dd className="grid grid-cols-9 gap-1.5">
                    <span className="sr-only">{count} solved</span>
                    {Array.from({ length: count }, (_, index) => (
                      <span key={index} data-solve aria-hidden="true" className="aspect-square border border-ink-950 bg-ink-950" />
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <figcaption className="mt-5 text-sm text-ink-600">
              One block for each challenge solved. The hardest was worth 1,100 points.
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="next-heading" className={`bg-surface border-t border-line ${gutter} py-12 lg:py-14`}>
        <h2 id="next-heading" className="text-[clamp(1.75rem,3.6cqw,2.25rem)] font-semibold tracking-[-0.03em]">
          Next, the SCST1133 coursework
        </h2>
        <Link
          href="/journey/"
          className="mt-6 inline-flex items-center min-h-[44px] px-5 rounded-sm border border-ink-950 bg-ink-950 text-sm font-medium text-white hover:border-accent hover:bg-accent transition-colors duration-150"
        >
          Go to the Learning Journey
        </Link>
      </section>
    </div>
  );
}
