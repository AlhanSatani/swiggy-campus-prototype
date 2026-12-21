import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173';
export default defineConfig({
  testDir: 'tests/browser',
  outputDir: 'test-results',
  use: {
    baseURL,
    browserName: 'chromium',
    channel: 'chrome',
    launchOptions: {
      chromiumSandbox: true,
      ignoreDefaultArgs: ['--unsafely-disable-devtools-self-xss-warnings', '--enable-unsafe-swiftshader'],
    },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  },
  projects: [360, 390, 430].map(width => ({
    name: `mobile-${width}`,
    use: { viewport: { width, height: 820 } },
  })),
  webServer: { command: 'npm run dev -- --port 4173 --strictPort', url: baseURL },
});
