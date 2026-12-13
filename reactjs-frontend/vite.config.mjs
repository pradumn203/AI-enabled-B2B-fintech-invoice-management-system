import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // The Tomcat CorsFilter in java-servlet-backend/WebContent/WEB-INF/web.xml
    // only allows http://localhost:3000, so the dev server must not move to another port.
    port: 3000,
    strictPort: true,
    open: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
  },
  build: {
    // Same output folder Create React App used.
    outDir: 'build',
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
});
