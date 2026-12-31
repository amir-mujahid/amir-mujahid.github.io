import React from 'react';
import Link from 'next/link';
import { pageNames } from '@/data/facts';
import { ArrowLeft, ArrowRight, ArrowUpRight, Shield } from 'lucide-react';
import { ExternalProject } from '@/types';
import { MediaGallery } from './MediaGallery';

interface ProjectCaseStudyProps {
  project: ExternalProject;
  prev?: ExternalProject | null;
  next?: ExternalProject | null;
}

export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = ({
  project,
  prev,
  next,
}) => {
  return (
    <article className="space-y-10 sm:space-y-12">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-[0.8125rem] text-ink-600"
      >
        <Link href="/" className="hover:text-accent underline decoration-line-strong underline-offset-4">
          {pageNames['/']}
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href="/selected-projects/"
          className="hover:text-accent underline decoration-line-strong underline-offset-4"
        >
          {pageNames['/selected-projects/']}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-ink-950">{project.title}</span>
      </nav>

      <header className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-[0.8125rem]">
          <span className="font-medium text-accent">{project.domain}</span>
          <span className="font-mono text-ink-500">{project.period}</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-[clamp(1.875rem,3vw,2.5rem)] font-semibold text-ink-950 leading-[1.12] tracking-[-0.03em]">
            {project.title}
          </h1>
          <p className="text-[1.0625rem] text-ink-600 leading-relaxed prose-text">
            {project.tagline}
          </p>
          <p className="text-[0.8125rem] text-ink-600">
            <span className="text-ink-500">Role: </span>
            <span className="font-medium text-ink-800">{project.role}</span>
            {project.collaborator && (
              <>
                <span className="text-ink-500"> · Built with </span>
                <a
                  href={project.collaborator.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:text-accent-hover underline decoration-line-strong underline-offset-4"
                >
                  {project.collaborator.name}
                </a>
              </>
            )}
          </p>
        </div>

        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-2.5">
            {project.links.map((link, idx) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  idx === 0
                    ? 'inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-sm text-sm font-medium bg-ink-950 text-white hover:bg-accent transition-colors duration-150'
                    : 'inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-sm text-sm font-medium bg-surface border border-line-strong text-ink-950 hover:border-accent hover:text-accent transition-colors duration-150'
                }
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.65} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

        {project.confidentialityNote && (
          <div className="flex items-start gap-2.5 p-4 rounded-sm bg-subtle border border-line text-[0.8125rem] text-ink-800">
            <Shield className="w-4 h-4 text-accent shrink-0 mt-0.5" strokeWidth={1.65} aria-hidden="true" />
            <span>{project.confidentialityNote}</span>
          </div>
        )}
      </header>

      {project.metrics && project.metrics.length > 0 && (
        <dl className="grid grid-cols-2 lg:grid-cols-4 border-y border-line gap-y-4 sm:gap-y-0 lg:divide-x divide-line py-4">
          {project.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`pr-4 ${idx > 0 ? 'lg:pl-5' : ''}`}
            >
              <dt className="text-[0.8125rem] text-ink-600">{metric.label}</dt>
              <dd className="font-display text-[1.25rem] font-semibold text-ink-950 mt-1 break-words leading-snug">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {project.media.length > 0 && (
        <MediaGallery items={project.media} eagerFirst />
      )}

      <section className="pt-8 border-t border-line space-y-3">
        <h2 className="text-[1.375rem] font-semibold text-ink-950">Problem & context</h2>
        <p className="text-ink-800 prose-text">{project.problem}</p>
        <p className="text-ink-800 prose-text">{project.summary}</p>
      </section>

      <section className="pt-8 border-t border-line space-y-4">
        <h2 className="text-[1.375rem] font-semibold text-ink-950">Architecture & implementation</h2>
        <ul className="divide-y divide-line">
          {project.architecture.map((point, idx) => (
            <li
              key={point}
              className={`text-ink-800 prose-text ${
                idx === 0 ? 'pb-4' : idx === project.architecture.length - 1 ? 'pt-4' : 'py-4'
              }`}
            >
              {point}
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-8 border-t border-line space-y-4">
        <h2 className="text-[1.375rem] font-semibold text-ink-950">Key outcomes</h2>
        <ul className="space-y-2.5 text-ink-800 prose-text list-disc pl-5 marker:text-accent">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="pt-8 border-t border-line space-y-2">
        <h2 className="text-[1.375rem] font-semibold text-ink-950">Technology stack</h2>
        <p className="font-mono text-[0.8125rem] text-ink-600 leading-relaxed">
          {project.techStack.join(' · ')}
        </p>
      </section>

      {(prev || next) && (
        <nav
          aria-label="Adjacent selected projects"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-line"
        >
          {prev ? (
            <Link
              href={`/selected-projects/${prev.slug}/`}
              className="group p-4 rounded-sm bg-surface border border-line hover:border-line-strong flex items-center gap-3 transition-colors duration-150"
            >
              <ArrowLeft className="w-4 h-4 text-accent shrink-0" strokeWidth={1.65} aria-hidden="true" />
              <div>
                <div className="text-[0.8125rem] text-ink-500">Previous project</div>
                <div className="text-sm font-semibold text-ink-950 group-hover:text-accent transition-colors duration-150">
                  {prev.title}
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link
              href={`/selected-projects/${next.slug}/`}
              className="group p-4 rounded-sm bg-surface border border-line hover:border-line-strong flex items-center justify-end gap-3 text-right transition-colors duration-150"
            >
              <div>
                <div className="text-[0.8125rem] text-ink-500">Next project</div>
                <div className="text-sm font-semibold text-ink-950 group-hover:text-accent transition-colors duration-150">
                  {next.title}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-accent shrink-0" strokeWidth={1.65} aria-hidden="true" />
            </Link>
          )}
        </nav>
      )}
    </article>
  );
};
