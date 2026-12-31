import fs from 'fs';
import path from 'path';
import { defineConfig } from '@playwright/test';

function findCachedChromium(): string | undefined {
  const cacheRoot = path.join(process.env.LOCALAPPDATA || '', 'ms-playwright');
  if (!fs.existsSync(cacheRoot)) return undefined;
  const entries = fs
    .readdirSync(cacheRoot)
    .filter((d) => d.startsWith('chromium-'))
    .sort()
    .reverse();
  for (const dir of entries) {
    const candidates = [
      path.join(cacheRoot, dir, 'chrome-win64', 'chrome.exe'),
      path.join(cacheRoot, dir, 'chrome-win', 'chrome.exe'),
    ];
    for (const candidate of candidates) {
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return undefined;
}

const executablePath = findCachedChromium();

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  workers: 4,
  retries: 0,
  timeout: 30000,
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'off',
    contextOptions: { reducedMotion: 'reduce' },
    launchOptions: executablePath ? { executablePath } : undefined,
  },
  webServer: {
    command: 'node tests/e2e/staticServer.mjs',
    url: 'http://127.0.0.1:4173/',
    reuseExistingServer: false,
    timeout: 15000,
  },
});
