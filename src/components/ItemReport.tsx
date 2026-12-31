import React from 'react';
import Link from 'next/link';
import { pageNames } from '@/data/facts';
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { Artifact, ArtifactGroup, ArtifactReflection } from '@/types';
import { hasRealUrl } from '@/data/artifacts';
import { MediaGallery } from './MediaGallery';

interface ItemReportProps {
  artifact: Artifact;
  group: ArtifactGroup;
  reflection?: ArtifactReflection;
  prev?: Artifact | null;
  next?: Artifact | null;
}

const reflectionSections = [
  { title: 'What I created & its purpose', key: 'contributionAndPurpose' },
  { title: 'Concepts & tools applied', key: 'learningAndApplication' },
  { title: 'Challenge & engineering decision', key: 'challengeAndDecision' },
  { title: 'Data engineering & CLO connection', key: 'dataEngineeringConnection' },
] as const;

export const ItemReport: React.FC<ItemReportProps> = ({
  artifact,
  group,
  reflection,
  prev,
  next,
}) => {
  const galleryItems = artifact.media ?? [];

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
          href={`/${group.slug}/`}
          className="hover:text-accent underline decoration-line-strong underline-offset-4"
        >
          {group.shortTitle}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-ink-950">{artifact.itemLabel}</span>
      </nav>

      <header className="pb-8 border-b border-line space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-[0.8125rem]">
          <div className="flex items-center gap-2">
            <span className="font-medium text-accent">
              {group.title} · {artifact.itemLabel}
            </span>
            {artifact.status === 'in-progress' && (
              <span className="text-ink-500">· Final submission in progress</span>
            )}
          </div>
          <span className="font-mono text-ink-500">{artifact.date}</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-[clamp(1.875rem,3vw,2.5rem)] font-semibold text-ink-950 leading-[1.12] tracking-[-0.03em]">
            {artifact.title}
          </h1>
          <p className="text-[1.0625rem] text-ink-600 leading-relaxed prose-text">
            {artifact.summary}
          </p>
        </div>

        {(artifact.host || artifact.venue) && (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-line text-[0.8125rem]">
            {artifact.host && (
              <div>
                <dt className="text-ink-500">Speaker / organization</dt>
                <dd className="text-ink-950 font-medium mt-0.5">{artifact.host}</dd>
              </div>
            )}
            {artifact.venue && (
              <div>
                <dt className="text-ink-500">Venue</dt>
                <dd className="text-ink-950 font-medium mt-0.5">{artifact.venue}</dd>
              </div>
            )}
          </dl>
        )}

        {artifact.deliverables.length > 0 && (
          <div className="flex flex-wrap gap-2.5 pt-2">
            {artifact.deliverables.map((d, idx) => {
              const live = hasRealUrl(d.url);
              const isExternal = live && d.url?.startsWith('http');
              if (live) {
                return (
                  <a
                    key={d.label}
                    href={d.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={
                      idx === 0
                        ? 'inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-sm text-sm font-medium bg-ink-950 text-white hover:bg-accent transition-colors duration-150'
                        : 'inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-sm text-sm font-medium bg-surface border border-line-strong text-ink-950 hover:border-accent hover:text-accent transition-colors duration-150'
                    }
                  >
                    <span>{d.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.65} aria-hidden="true" />
                  </a>
                );
              }
              return (
                <span
                  key={d.label}
                  className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-sm text-sm bg-subtle border border-line text-ink-600"
                >
                  {d.label} ({d.format || 'Upcoming'})
                </span>
              );
            })}
          </div>
        )}

        {artifact.honestyNote && (
          <div className="flex items-start gap-2.5 p-4 rounded-sm bg-subtle border border-line text-[0.8125rem] text-ink-800">
            <Info className="w-4 h-4 text-accent shrink-0 mt-0.5" strokeWidth={1.65} aria-hidden="true" />
            <span>{artifact.honestyNote}</span>
          </div>
        )}
      </header>

      {galleryItems.length > 0 && (
        <MediaGallery items={galleryItems} heading="Visual evidence & diagrams" eagerFirst />
      )}

      <section className="pt-8 border-t border-line space-y-3">
        <h2 className="text-[1.375rem] font-semibold text-ink-950">Overview & objective</h2>
        <p className="text-ink-800 prose-text">{artifact.problemStatement}</p>
      </section>

      <section className="pt-8 border-t border-line space-y-3">
        <h2 className="text-[1.375rem] font-semibold text-ink-950">Approach & implementation</h2>
        <p className="text-ink-800 prose-text">{artifact.solutionOverview}</p>
      </section>

      <section className="pt-8 border-t border-line space-y-3">
        <h2 className="text-[1.375rem] font-semibold text-ink-950">My role & contribution</h2>
        <p className="text-ink-800 prose-text">{artifact.myContribution}</p>
      </section>

      <section className="pt-8 border-t border-line space-y-3">
        <h2 className="text-[1.375rem] font-semibold text-ink-950">Key takeaways</h2>
        <ul className="space-y-2 text-ink-800 prose-text list-disc pl-5 marker:text-accent">
          {artifact.keyLessons.map((lesson) => (
            <li key={lesson}>{lesson}</li>
          ))}
        </ul>
      </section>

      <section className="pt-8 border-t border-line space-y-2">
        <h2 className="text-[1.375rem] font-semibold text-ink-950">Tools & methods</h2>
        <p className="font-mono text-[0.8125rem] text-ink-600 leading-relaxed">
          {artifact.technologiesUsed.join(' · ')}
        </p>
      </section>

      {reflection && (
        <section
          aria-labelledby="h-reflection"
          className="pt-8 border-t border-line space-y-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="h-reflection" className="text-[1.375rem] font-semibold text-ink-950">
              Analytical reflection
            </h2>
            <Link
              href="/reflection/"
              className="inline-flex items-center gap-1 text-[0.8125rem] font-medium text-accent hover:text-accent-hover underline decoration-line-strong underline-offset-4 transition-colors duration-150"
            >
              <span>All reflections</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.65} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reflectionSections.map((sec) => (
              <div key={sec.key} className="pt-3 border-t border-line space-y-1.5">
                <h3 className="text-sm font-semibold text-ink-950">{sec.title}</h3>
                <p className="text-sm text-ink-800 leading-relaxed">{reflection[sec.key]}</p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-sm bg-subtle border border-line space-y-1">
            <h3 className="text-sm font-semibold text-ink-950">What I would improve next</h3>
            <p className="text-sm text-ink-800 prose-text">{reflection.nextImprovement}</p>
          </div>
        </section>
      )}

      {(prev || next) && (
        <nav
          aria-label="Adjacent entries"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-line"
        >
          {prev ? (
            <Link
              href={`/${group.slug}/${prev.slug}/`}
              className="group p-4 rounded-sm bg-surface border border-line hover:border-line-strong flex items-center gap-3 transition-colors duration-150"
            >
              <ArrowLeft className="w-4 h-4 text-accent shrink-0" strokeWidth={1.65} aria-hidden="true" />
              <div>
                <div className="text-[0.8125rem] text-ink-500">Previous · {prev.itemLabel}</div>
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
              href={`/${group.slug}/${next.slug}/`}
              className="group p-4 rounded-sm bg-surface border border-line hover:border-line-strong flex items-center justify-end gap-3 text-right transition-colors duration-150"
            >
              <div>
                <div className="text-[0.8125rem] text-ink-500">Next · {next.itemLabel}</div>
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
