import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import type { ExternalProject, MediaItem } from '@/types';
import { profileData } from '@/data/profile';
import { externalProjectsData } from '@/data/externalProjects';
import { PipelineFigure } from '@/components/PipelineFigure';
import { ctf, payments } from '@/data/facts';

export const metadata: Metadata = {
  title: `${profileData.name} | Data Engineering & Software Engineering Portfolio`,
  description: `${profileData.fullName} — ${profileData.programme} at ${profileData.university}. Production web platforms, ${payments.millions}M-row data pipelines, enterprise cloud systems, native Android and SCST1133 coursework.`,
};

const [jomkerja, paymentPipeline, enterprise, cmStudyGuide, growbot, cyberx] = externalProjectsData;

const enterpriseFlow = ['Reference workbook', 'Versioned snapshot', 'Decision engine', 'Audit log'];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const educationHeights = ['lg:min-h-[250px] border-accent', 'lg:min-h-[205px] border-ink-950', 'lg:min-h-[160px] border-ink-950'];
const growbotOffsets = ['mt-12', 'mt-6', 'mt-0'];

const gutter = 'px-5 sm:px-8 lg:px-12';
const sectionClass = `${gutter} py-12 lg:py-14`;
const sectionTitleClass = 'text-[clamp(1.75rem,3cqw,2.25rem)] font-semibold tracking-[-0.03em]';
const panelTitleClass = 'text-[1.75rem] font-semibold tracking-[-0.03em]';
const buttonClass =
  'inline-flex items-center min-h-[44px] px-5 rounded-sm border text-sm font-medium transition-colors duration-150';
const panelLinkClass =
  'inline-block self-start text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4 after:absolute after:inset-0';

function CaseStudyLink({ project }: { project: ExternalProject }) {
  return (
    <Link href={`/selected-projects/${project.slug}/`} className={panelLinkClass}>
      Read the {project.shortName} case study
    </Link>
  );
}

function ProjectPanel({
  project,
  className,
  children,
}: {
  project: ExternalProject;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <article className={`relative overflow-hidden flex flex-col pt-10 lg:pt-12 ${gutter} ${className}`}>
      <h3 className={panelTitleClass}>{project.shortName}</h3>
      <p className="mt-3 mb-4 max-w-md">{project.blurb}</p>
      <CaseStudyLink project={project} />
      {children}
    </article>
  );
}

function ScreenImage({ media, className }: { media: MediaItem; className: string }) {
  return (
    <img
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}

export default function HomePage() {
  const [aboutLead, ...aboutDetails] = profileData.aboutParagraphs;
  const [certification] = profileData.certifications;

  return (
    <div className="mx-[calc(50%-50cqw)] -mt-8 sm:-mt-12 -mb-24 sm:-mb-28">
      <header
        aria-labelledby="profile-heading"
        className={`bg-subtle ${gutter} pt-8 grid lg:grid-cols-[1fr_auto] gap-x-8`}
      >
        <div className="pb-8 lg:pb-12">
          <img
            src={profileData.facultyLogoUrl}
            alt="Universiti Teknologi Malaysia Faculty of Computing official emblem"
            width={746}
            height={246}
            loading="eager"
            decoding="async"
            className="h-14 w-auto -ml-2.5 mix-blend-darken"
          />
          <h1
            id="profile-heading"
            className="mt-8 lg:mt-12 text-[clamp(2.5rem,7cqw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
          >
            {profileData.fullName}
          </h1>
          <p className="mt-6 text-lg font-medium text-accent">{profileData.role}</p>
          <p className="mt-1.5 text-sm text-ink-600">
            {profileData.programme}
            <br />
            {profileData.location}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonClass} border-ink-950 bg-ink-950 text-white hover:border-accent hover:bg-accent`}
            >
              GitHub
            </a>
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonClass} border-ink-950 text-ink-950 hover:border-accent hover:text-accent`}
            >
              LinkedIn
            </a>
            <Link
              href="/journey/"
              className="inline-flex items-center min-h-[44px] sm:px-2 text-sm font-medium text-ink-950 hover:text-accent underline underline-offset-4 transition-colors duration-150"
            >
              View SCST1133 coursework
            </Link>
          </div>
        </div>
        <img
          src={profileData.avatarUrl}
          alt={`Portrait of ${profileData.fullName}`}
          width={320}
          height={320}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="self-end justify-self-center w-[240px] sm:w-[280px] xl:w-[320px] h-auto mix-blend-darken"
        />
      </header>

      <section aria-labelledby="projects-heading">
        <div className={`bg-accent text-white ${gutter} py-10 lg:py-12`}>
          <h2 id="projects-heading" className="mb-6 text-xl font-semibold text-white">
            Selected projects
          </h2>
          <PipelineFigure project={paymentPipeline} />
        </div>

        <div className="grid lg:grid-cols-12 gap-px bg-line border-b border-line">
          <article className="relative overflow-hidden lg:col-span-12 bg-canvas grid lg:grid-cols-12">
            <div className="lg:col-span-4 self-center py-10 lg:py-12 pl-5 sm:pl-8 lg:pl-12 pr-5 sm:pr-8 lg:pr-6">
              <h3 className="text-[clamp(2.5rem,4.4cqw,3.25rem)] font-semibold tracking-[-0.045em]">
                {jomkerja.shortName}
              </h3>
              <p className="mt-3 mb-5">{jomkerja.blurb}</p>
              <CaseStudyLink project={jomkerja} />
            </div>
            <ScreenImage
              media={jomkerja.media[0]}
              className="lg:col-span-8 lg:mt-12 w-full h-[230px] sm:h-[440px] object-cover object-left-top border-t lg:border-l border-line-strong"
            />
          </article>

          <ProjectPanel project={enterprise} className="lg:col-span-6 bg-surface pb-10 lg:pb-12">
            <ol className="mt-8 grow flex flex-col justify-between max-h-[340px]">
              {enterpriseFlow.map((step, index) => (
                <li key={step} className="flex items-stretch gap-4 grow last:grow-0">
                  <span aria-hidden="true" className="w-3 flex flex-col items-center">
                    <span className="w-3 h-3 mt-[1.1rem] shrink-0 border-[6px] border-ink-950" />
                    {index < enterpriseFlow.length - 1 && (
                      <span className="grow -mb-[1.1rem] border-l border-line-strong" />
                    )}
                  </span>
                  <span className="py-2.5 font-display text-lg font-semibold text-ink-950">{step}</span>
                </li>
              ))}
            </ol>
          </ProjectPanel>

          <ProjectPanel project={cmStudyGuide} className="lg:col-span-6 bg-accent-tint">
            <div className="mt-8 h-[260px] sm:h-[340px] flex gap-5 justify-center overflow-hidden">
              {cmStudyGuide.media.slice(2, 4).map((media, index) => (
                <ScreenImage
                  key={media.src}
                  media={media}
                  className={`w-[42%] max-w-[190px] h-auto self-start rounded-t-[22px] ${index === 1 ? 'mt-12' : ''}`}
                />
              ))}
            </div>
          </ProjectPanel>

          <ProjectPanel project={growbot} className="lg:col-span-7 bg-subtle">
            <div className="mt-8 h-[230px] sm:h-[360px] flex gap-3 sm:gap-5 justify-center overflow-hidden">
              {growbot.media.slice(0, 3).map((media, index) => (
                <ScreenImage
                  key={media.src}
                  media={media}
                  className={`w-[30%] h-auto self-start ${growbotOffsets[index]}`}
                />
              ))}
            </div>
          </ProjectPanel>

          <ProjectPanel project={cyberx} className="lg:col-span-5 bg-canvas pb-10 lg:pb-12">
            <p className="mt-auto pt-10">
              <span className="block -ml-2 font-display text-[clamp(9rem,20cqw,14.5rem)] font-semibold leading-[0.8] tracking-[-0.07em] text-accent">
                1st
              </span>
              <span className="block mt-6">place, with {ctf.points} points</span>
            </p>
          </ProjectPanel>
        </div>
      </section>

      <section aria-labelledby="about-heading" className={sectionClass}>
        <h2 id="about-heading" className={sectionTitleClass}>
          About
        </h2>
        <div className="mt-7 grid lg:grid-cols-12 gap-8 lg:gap-12">
          <p className="lg:col-span-7 text-[clamp(1.25rem,2.1cqw,1.625rem)] leading-[1.45] text-ink-950 text-pretty">
            {aboutLead}
          </p>
          <div className="lg:col-span-5 space-y-4">
            {aboutDetails.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="experience-heading"
        className={`bg-surface border-y border-line ${sectionClass}`}
      >
        <h2 id="experience-heading" className={sectionTitleClass}>
          Experience
        </h2>
        <figure className="mt-8">
          <div aria-hidden="true" className="grid grid-cols-12 gap-y-2">
            {months.map((month, index) => (
              <span
                key={month}
                className="row-start-1 row-end-5 border-l border-line pl-1 sm:pl-2 text-xs sm:text-sm text-ink-600"
                style={{ gridColumn: index + 1 }}
              >
                <span className="sm:hidden">{month[0]}</span>
                <span className="hidden sm:inline">{month}</span>
              </span>
            ))}
            <span className="row-start-1 h-6" />
            {profileData.experiences.map((experience, index) => (
              <span
                key={experience.organization}
                className={`h-14 flex items-center px-3 sm:px-4 border font-display font-semibold text-white ${
                  index === 0 ? 'border-accent bg-accent' : 'border-ink-950 bg-ink-950'
                }`}
                style={{ gridColumn: `${experience.startMonth} / ${experience.endMonth + 1}`, gridRow: index + 2 }}
              >
                {experience.organization}
              </span>
            ))}
            <span className="row-start-4 h-1" />
          </div>
          <figcaption className="mt-3 text-sm text-ink-600">
            2026, by month. I held both roles from June to October.
          </figcaption>
        </figure>
        <div className="mt-10 grid lg:grid-cols-2 gap-10 lg:gap-12">
          {profileData.experiences.map((experience) => (
            <article key={experience.organization}>
              <h3 className="text-xl font-semibold">{experience.role}</h3>
              <p className="mt-1 text-sm text-ink-600">
                <span className="font-medium text-ink-950">{experience.organization}</span>, {experience.period}
              </p>
              {experience.subtitle && <p className="text-sm text-ink-600">{experience.subtitle}</p>}
              <ul className="mt-4 space-y-3 list-disc pl-5 marker:text-ink-500">
                {experience.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="education-heading" className={sectionClass}>
        <h2 id="education-heading" className={sectionTitleClass}>
          Education
        </h2>
        <ol className="mt-8 grid lg:grid-cols-3 gap-8 lg:gap-0 lg:items-end">
          {profileData.education.map((step, index) => (
            <li key={step.institution} className={`border-t-4 pt-5 lg:pr-8 ${educationHeights[index]}`}>
              <p className="font-display text-[clamp(1.75rem,3cqw,2.25rem)] font-semibold leading-none tracking-[-0.03em] text-ink-950">
                {step.highlight}
              </p>
              <h3 className="mt-4 text-[1.0625rem] font-semibold">{step.institution}</h3>
              <p className="mt-1 text-sm text-ink-600">{step.qualification}</p>
              {step.notes && <p className="mt-1 text-sm text-ink-600">{step.notes}</p>}
              <p className="mt-1 text-sm text-ink-600">{step.period}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="skills-heading"
        className={`bg-surface border-y border-line ${sectionClass}`}
      >
        <h2 id="skills-heading" className={sectionTitleClass}>
          Skills and where I used them
        </h2>
        <table aria-labelledby="skills-heading" className="mt-8 w-full table-fixed border-collapse text-sm">
          <thead>
            <tr>
              <th scope="col" className="w-[42%] sm:w-[28%] pb-3 text-left align-bottom font-medium text-ink-600">
                Skill
              </th>
              {externalProjectsData.map((project) => (
                <th key={project.slug} scope="col" className="pb-3 px-1 align-bottom font-medium text-ink-950">
                  <span className="inline-block max-sm:[writing-mode:vertical-rl] max-sm:rotate-180">
                    {project.shortName}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          {profileData.skillGroups.map((group) => (
            <tbody key={group.label}>
              <tr>
                <th
                  scope="rowgroup"
                  colSpan={externalProjectsData.length + 1}
                  className="pt-4 pb-1.5 border-b border-line-strong text-left font-display font-semibold text-ink-950"
                >
                  {group.label}
                </th>
              </tr>
              {group.skills.map((skill) => (
                <tr key={skill.name} className="border-b border-line hover:bg-subtle">
                  <th scope="row" className="py-1.5 text-left font-normal">
                    {skill.name}
                  </th>
                  {externalProjectsData.map((project) => (
                    <td key={project.slug} className="p-0.5">
                      {skill.usedIn.includes(project.slug) && (
                        <span className="block border-t-[12px] border-ink-950">
                          <span className="sr-only">Used</span>
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
        <p className="mt-5 text-sm text-ink-600 prose-text">{profileData.skillsNote}</p>
      </section>

      <section aria-labelledby="awards-heading" className={sectionClass}>
        <h2 id="awards-heading" className={sectionTitleClass}>
          Awards and certification
        </h2>
        <ul className="mt-8 border-t border-line-strong">
          {profileData.awards.map((award) => (
            <li
              key={award.event}
              className="grid grid-cols-[6rem_1fr] sm:grid-cols-[11rem_1fr_auto] items-start sm:items-center gap-x-4 py-3 border-b border-line"
            >
              <span className="row-span-2 sm:row-span-1 font-display text-[1.75rem] sm:text-[2.5rem] font-semibold leading-none tracking-[-0.04em] text-ink-950">
                {award.result}
              </span>
              <span>
                <span className="block font-medium text-ink-950">{award.event}</span>
                <span className="block text-sm text-ink-600">{award.detail}</span>
              </span>
              <span className="text-sm text-ink-600">{award.date}</span>
            </li>
          ))}
          <li className="grid sm:grid-cols-[11rem_1fr_auto] items-baseline gap-x-4 gap-y-1 pt-5 pb-2 border-b border-line">
            <span className="font-display font-semibold text-ink-950">Certification</span>
            <span>
              <span className="block font-medium text-ink-950">{certification.name}</span>
              <span className="block text-sm text-ink-600">
                {certification.issuer}, ID {certification.credentialId}
              </span>
              <a
                href={certification.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4"
              >
                Verify credential
                <ExternalLink className="w-3 h-3" strokeWidth={1.65} aria-hidden="true" />
              </a>
            </span>
            <span className="text-sm text-ink-600">{certification.issuedDate}</span>
          </li>
        </ul>
      </section>

      <section aria-labelledby="next-heading" className={`bg-accent text-white ${sectionClass}`}>
        <h2
          id="next-heading"
          className="text-[clamp(2.125rem,5cqw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white"
        >
          Read the code,
          <br />
          or see the coursework.
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} border-white bg-white text-accent hover:bg-accent-tint focus-visible:outline-white`}
          >
            GitHub
          </a>
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} border-white text-white hover:bg-accent-hover focus-visible:outline-white`}
          >
            LinkedIn
          </a>
          <Link
            href="/journey/"
            className={`${buttonClass} border-white text-white hover:bg-accent-hover focus-visible:outline-white`}
          >
            SCST1133 coursework
          </Link>
        </div>
      </section>
    </div>
  );
}
