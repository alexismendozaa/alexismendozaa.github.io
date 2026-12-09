import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Relative base './' ensures assets resolve cleanly on both
// username.github.io and username.github.io/repo-name deployments.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
