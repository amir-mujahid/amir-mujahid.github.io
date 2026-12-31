import { describe, expect, it } from 'vitest';
import { normalizePathname, resolveSecondarySidebarState } from '@/lib/navigation';

describe('UT-13 Double-Sidebar Navigation Logic', () => {
  it('normalizes trailing slashes consistently', () => {
    expect(normalizePathname('/')).toBe('/');
    expect(normalizePathname('/journey/')).toBe('/journey');
    expect(normalizePathname('/selected-projects/jomkerja/')).toBe('/selected-projects/jomkerja');
  });

  it('hides secondary sidebar on single-pane routes', () => {
    for (const route of ['/', '/journey/', '/lifecycle-video/', '/reflection/', '/summary/', '/sources/']) {
      expect(resolveSecondarySidebarState(route).mode).toBe('none');
    }
  });

  it('opens isolated projects secondary sidebar inside /selected-projects/*', () => {
    expect(resolveSecondarySidebarState('/selected-projects/').mode).toBe('projects');
    expect(resolveSecondarySidebarState('/selected-projects/jomkerja/').mode).toBe('projects');
  });

  it('opens isolated coursework secondary sidebar inside multi-item SCST1133 groups', () => {
    const talkState = resolveSecondarySidebarState('/industry-talk/creative-thinking/');
    expect(talkState.mode).toBe('coursework');
    expect(talkState.activeGroup?.slug).toBe('industry-talk');

    const dtState = resolveSecondarySidebarState('/design-thinking/jomkerja/');
    expect(dtState.mode).toBe('coursework');
    expect(dtState.activeGroup?.slug).toBe('design-thinking');
  });
});
