import React from 'react';
import Link from 'next/link';
import type { ExternalProject } from '@/types';
import { payments } from '@/data/facts';

const storageStages = [
  { label: `Raw CSV, ${payments.millions},000,000 rows`, widthPercent: 100, size: `${payments.rawGb} GB` },
  { label: 'ZSTD Parquet', widthPercent: (payments.parquetGb / payments.rawGb) * 100, size: `${payments.parquetGb} GB` },
  { label: 'Feature Parquet, 62 columns', widthPercent: (payments.featureGb / payments.rawGb) * 100, size: `${payments.featureGb} GB` },
];

export const PipelineFigure: React.FC<{ project: ExternalProject }> = ({ project }) => (
  <article className="relative">
    <h3 className="text-[clamp(2.125rem,5cqw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">
      {payments.millions} million payments,
      <br />
      {payments.smallerPercent}% smaller on disk.
    </h3>
    <p className="mt-4 max-w-xl text-white/90">{project.blurb}</p>
    <figure className="mt-8 space-y-2">
      {storageStages.map((stage, index) => (
        <div key={stage.label} className="flex items-center gap-3 sm:gap-4">
          <div
            data-storage-bar
            className="h-12 sm:h-14 shrink-0 flex items-center gap-3 px-2.5 sm:px-4 border border-white bg-white text-accent whitespace-nowrap"
            style={{ width: `${stage.widthPercent}%` }}
          >
            <span className="font-display text-base sm:text-xl font-semibold">{stage.size}</span>
            {index === 0 && <span className="text-sm">{stage.label}</span>}
          </div>
          {index > 0 && <span className="text-sm">{stage.label}</span>}
        </div>
      ))}
      <figcaption className="pt-3 text-sm text-white/90">
        Bars are drawn to scale. Rows split into {payments.trainMillions}M for training and {payments.holdoutMillions}M for holdout checks.
      </figcaption>
    </figure>
    <div className="mt-4 flex flex-wrap gap-x-6">
      <Link
        href={`/selected-projects/${project.slug}/`}
        className="inline-flex items-center min-h-[44px] text-sm font-medium text-white underline underline-offset-4 after:absolute after:inset-0 focus-visible:outline-white"
      >
        Read the {project.shortName} case study
      </Link>
      {project.collaborator && (
        <a
          href={project.collaborator.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 inline-flex items-center min-h-[44px] text-sm font-medium text-white/90 hover:text-white underline underline-offset-4 focus-visible:outline-white"
        >
          {project.collaborator.name} on LinkedIn
        </a>
      )}
    </div>
  </article>
);
