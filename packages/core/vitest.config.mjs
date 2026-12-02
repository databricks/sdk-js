import {defineConfig} from 'vitest/config';

import {failOnViteWarnings} from '../../vitest.shared.mjs';

export default defineConfig({
  plugins: [failOnViteWarnings()],
  test: {
    include: ['tests/**/*.test.ts'],
    // tests/http/http.node.test.ts forces garbage collection with global.gc().
    poolOptions: {forks: {execArgv: ['--expose-gc']}},
  },
});
