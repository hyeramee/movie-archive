import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { validatePublicEnv } from './src/app/env.ts';

export default defineConfig(({ mode }) => {
  validatePublicEnv(loadEnv(mode, process.cwd(), 'VITE_'));

  return {
    devtools: mode === 'test' ? false : { apply: 'serve' },
    plugins: [react(), tailwindcss()],
  };
});
