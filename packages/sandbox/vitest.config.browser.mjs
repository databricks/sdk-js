import {defineConfig} from 'vitest/config';

import {failOnViteWarnings} from '../../vitest.shared.mjs';

export default defineConfig({
  plugins: [failOnViteWarnings()],
  test: {
    browser: {
      enabled: true,
      name: 'chromium',
      provider: 'playwright',
      headless: true,
    },
    include: ['tests/**/*.test.ts'],
    exclude: [
      'tests/v1/command-stream.test.ts',
      'tests/v1/stream-admission.test.ts',
    ],
  },
});
