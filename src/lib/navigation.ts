import { artifactGroups, artifactsData } from '@/data/artifacts';
import { externalProjectsData } from '@/data/externalProjects';
import { pageNames } from '@/data/facts';
import { ArtifactGroup } from '@/types';

export function normalizePathname(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

export interface SecondarySidebarState {
  mode: 'none' | 'projects' | 'coursework';
  activeGroup?: ArtifactGroup;
}

export function resolveSecondarySidebarState(pathname: string): SecondarySidebarState {
  const current = normalizePathname(pathname);

  if (current === '/selected-projects' || current.startsWith('/selected-projects/')) {
    return { mode: 'projects' };
  }

  const activeGroup = artifactGroups.find(
    (group) => current === `/${group.slug}` || current.startsWith(`/${group.slug}/`)
  );

  if (activeGroup && !activeGroup.single) {
    return { mode: 'coursework', activeGroup };
  }

  return { mode: 'none', activeGroup };
}

export function linkName(href: string): string {
  const [path] = href.split('#');
  const name =
    pageNames[path] ??
    artifactGroups.find((group) => path === `/${group.slug}/`)?.shortTitle ??
    externalProjectsData.find((project) => path === `/selected-projects/${project.slug}/`)?.creditName ??
    artifactsData.find((artifact) => path === `/${artifact.group}/${artifact.slug}/`)?.shortName;
  if (!name) throw new Error(`No page at ${href}`);
  return name;
}
