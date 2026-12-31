'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronRight, ExternalLink } from 'lucide-react';
import { profileData } from '@/data/profile';
import { artifactGroups, getArtifactsByGroup } from '@/data/artifacts';
import { externalProjectsData } from '@/data/externalProjects';
import { pageNames } from '@/data/facts';
import { normalizePathname, resolveSecondarySidebarState } from '@/lib/navigation';

interface SecondaryEntry {
  href: string;
  label: string;
  meta: string;
}

const sectionHeadingClass =
  'pt-3.5 mb-1 border-t border-line font-display text-[13px] font-semibold text-ink-950 cursor-default';
const rowClass =
  '-mx-5 pr-5 leading-snug transition-colors duration-150 focus-visible:outline-offset-[-2px]';
const currentRowClass = 'border-l-[3px] border-accent bg-accent-tint text-ink-950 font-medium';
const idleRowClass = 'text-ink-600 hover:bg-subtle hover:text-ink-950';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const current = normalizePathname(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const secondary = resolveSecondarySidebarState(current);
  const isProjectsActive = secondary.mode === 'projects';
  const activeGroup = secondary.activeGroup;

  const secondaryEntries: SecondaryEntry[] = isProjectsActive
    ? externalProjectsData.map((p) => ({
        href: `/selected-projects/${p.slug}/`,
        label: p.shortName,
        meta: p.area,
      }))
    : activeGroup
      ? getArtifactsByGroup(activeGroup.slug).map((a) => ({
          href: `/${activeGroup.slug}/${a.slug}/`,
          label: a.title,
          meta: `${a.itemLabel} · ${a.date}`,
        }))
      : [];

  const secondaryHeading = isProjectsActive
    ? pageNames['/selected-projects/']
    : activeGroup?.title ?? '';

  const secondaryOverviewHref = isProjectsActive
    ? '/selected-projects/'
    : activeGroup
      ? `/${activeGroup.slug}/`
      : '';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (mobileOpen && !dialog.open) dialog.showModal();
    if (!mobileOpen && dialog.open) dialog.close();
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!inside) closeMobile();
  };

  const primaryLinkClass = (isExact: boolean, isParent = false) => {
    const stateClass = isExact
      ? `pl-[17px] ${currentRowClass}`
      : `pl-5 ${isParent ? 'text-ink-950 font-medium hover:bg-subtle' : idleRowClass}`;
    return `${rowClass} ${stateClass} flex items-center justify-between gap-2 min-h-[44px] lg:min-h-[32px] py-1 text-sm`;
  };

  const isSecondaryOverview = current === normalizePathname(secondaryOverviewHref);

  const secondaryRowClass = (isExact: boolean) =>
    `${rowClass} ${
      isExact ? `pl-[17px] ${currentRowClass}` : 'pl-5 font-medium text-ink-950 hover:bg-subtle'
    } block py-2 text-sm`;

  const renderNestedEntries = (nestedClassName: string) =>
    secondaryEntries.length > 0 ? (
      <ul className={nestedClassName}>
        {secondaryEntries.map((entry) => {
          const exact = current === normalizePathname(entry.href);
          return (
            <li key={entry.href}>
              <Link
                href={entry.href}
                onClick={closeMobile}
                aria-current={exact ? 'page' : undefined}
                className={`${rowClass} ${
                  exact ? `pl-[29px] ${currentRowClass}` : `pl-8 ${idleRowClass}`
                } flex items-center min-h-[44px] lg:min-h-[32px] py-1.5 text-[13px]`}
              >
                {entry.label}
              </Link>
            </li>
          );
        })}
      </ul>
    ) : null;

  const renderPrimaryNav = (isDrawer: boolean) => {
    const nestedVisibility = isDrawer ? '' : 'xl:hidden';
    const isProfile = current === '/';
    const isJourney = current === '/journey';
    const isProjectsExact = current === '/selected-projects';
    const isReflection = current === '/reflection';
    const isSummary = current === '/summary';
    const isSources = current === '/sources';

    return (
      <div className="flex flex-col h-full justify-between">
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-2">
            <Link href="/" onClick={closeMobile} className="block min-h-[44px] group">
              <div className="font-display text-base font-semibold text-ink-950 group-hover:text-accent transition-colors duration-150">
                {profileData.name}
              </div>
              <div className="text-xs text-ink-500 mt-0.5">Data Engineering · UTM</div>
            </Link>
            {isDrawer && (
              <button
                type="button"
                onClick={closeMobile}
                aria-label="Close navigation menu"
                className="min-w-[44px] min-h-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-sm text-ink-600 hover:bg-subtle hover:text-ink-950"
              >
                <X className="w-5 h-5" strokeWidth={1.65} aria-hidden="true" />
              </button>
            )}
          </div>

          <nav aria-label={isDrawer ? 'Mobile portfolio navigation' : 'Primary navigation'} className="space-y-3.5">
            <div>
              <div className={sectionHeadingClass}>Overview</div>
              <Link
                href="/"
                onClick={closeMobile}
                aria-current={isProfile ? 'page' : undefined}
                className={primaryLinkClass(isProfile)}
              >
                <span>{pageNames['/']}</span>
              </Link>
              <Link
                href="/journey/"
                onClick={closeMobile}
                aria-current={isJourney ? 'page' : undefined}
                className={primaryLinkClass(isJourney)}
              >
                <span>{pageNames['/journey/']}</span>
              </Link>
            </div>

            <div>
              <div className={sectionHeadingClass}>Featured work</div>
              <div>
                <Link
                  href="/selected-projects/"
                  onClick={closeMobile}
                  aria-current={isProjectsExact ? 'page' : undefined}
                  className={primaryLinkClass(isProjectsExact, isProjectsActive && !isProjectsExact)}
                >
                  <span>{pageNames['/selected-projects/']}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-ink-500 shrink-0" strokeWidth={1.65} aria-hidden="true" />
                </Link>
                {isProjectsActive && renderNestedEntries(nestedVisibility)}
              </div>
            </div>

            <div>
              <div className={sectionHeadingClass}>Coursework (SCST1133)</div>
              {artifactGroups.map((group) => {
                const href = `/${group.slug}/`;
                const isExact = current === `/${group.slug}`;
                const isParent = !group.single && current.startsWith(`/${group.slug}/`);
                return (
                  <div key={group.slug}>
                    <Link
                      href={href}
                      onClick={closeMobile}
                      aria-current={isExact ? 'page' : undefined}
                      className={primaryLinkClass(isExact, isParent)}
                    >
                      <span>{group.shortTitle}</span>
                      {!group.single && (
                        <ChevronRight
                          className="w-3.5 h-3.5 text-ink-500 shrink-0"
                          strokeWidth={1.65}
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                    {!group.single && activeGroup?.slug === group.slug && renderNestedEntries(nestedVisibility)}
                  </div>
                );
              })}
            </div>

            <div>
              <div className={sectionHeadingClass}>Reflections & notes</div>
              <Link
                href="/reflection/"
                onClick={closeMobile}
                aria-current={isReflection ? 'page' : undefined}
                className={primaryLinkClass(isReflection)}
              >
                <span>{pageNames['/reflection/']}</span>
              </Link>
              <Link
                href="/summary/"
                onClick={closeMobile}
                aria-current={isSummary ? 'page' : undefined}
                className={primaryLinkClass(isSummary)}
              >
                <span>{pageNames['/summary/']}</span>
              </Link>
              <Link
                href="/sources/"
                onClick={closeMobile}
                aria-current={isSources ? 'page' : undefined}
                className={primaryLinkClass(isSources)}
              >
                <span>{pageNames['/sources/']}</span>
              </Link>
            </div>
          </nav>
        </div>

        <div className="pt-2 lg:pt-4 mt-6 border-t border-line flex items-center gap-4 text-xs">
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 min-h-[44px] lg:min-h-0 text-ink-600 hover:text-accent underline decoration-line-strong underline-offset-4 transition-colors duration-150"
          >
            <span>GitHub</span>
            <ExternalLink className="w-3 h-3" strokeWidth={1.65} aria-hidden="true" />
          </a>
          {profileData.linkedinUrl && (
            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] lg:min-h-0 text-ink-600 hover:text-accent underline decoration-line-strong underline-offset-4 transition-colors duration-150"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3" strokeWidth={1.65} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <header className="lg:hidden sticky top-0 z-40 bg-surface border-b border-line px-4 h-14 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-ink-800 hover:bg-subtle rounded-sm"
        >
          <Menu className="w-5 h-5" strokeWidth={1.65} aria-hidden="true" />
        </button>
        <Link href="/" className="font-display text-sm font-semibold text-ink-950">
          {profileData.name}
        </Link>
        <span className="text-xs text-ink-500">Portfolio</span>
      </header>

      <dialog
        id="mobile-nav-drawer"
        ref={dialogRef}
        onClose={closeMobile}
        onClick={handleBackdropClick}
        aria-label="Portfolio navigation"
        className="fixed inset-y-0 left-0 m-0 p-5 w-[min(20rem,84vw)] h-[100svh] max-h-none bg-surface border-r border-line shadow-2xl backdrop:bg-ink-950/55 overflow-y-auto overscroll-contain z-50"
      >
        {renderPrimaryNav(true)}
      </dialog>

      <aside className="hidden lg:flex shrink-0 sticky top-0 h-screen">
        <div className="w-60 bg-surface border-r border-line p-5 overflow-y-auto">
          {renderPrimaryNav(false)}
        </div>

        {secondary.mode !== 'none' && (
          <nav
            data-secondary-rail="true"
            aria-label={`${secondaryHeading} entries`}
            className="hidden xl:flex flex-col w-56 bg-canvas border-r border-line p-5 overflow-y-auto"
          >
            <div className="pb-3 mb-3 border-b border-line-strong">
              <div className="mb-3 font-display text-base font-semibold leading-tight text-ink-950">
                {secondaryHeading}
              </div>
              <Link
                href={secondaryOverviewHref}
                aria-current={isSecondaryOverview ? 'page' : undefined}
                className={secondaryRowClass(isSecondaryOverview)}
              >
                Overview
              </Link>
            </div>
            <ul>
              {secondaryEntries.map((entry) => {
                const exact = current === normalizePathname(entry.href);
                return (
                  <li key={entry.href}>
                    <Link
                      href={entry.href}
                      aria-current={exact ? 'page' : undefined}
                      className={secondaryRowClass(exact)}
                    >
                      <div>{entry.label}</div>
                      <div className="mt-0.5 text-xs font-normal text-ink-600">{entry.meta}</div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </aside>
    </>
  );
};
