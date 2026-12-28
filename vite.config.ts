import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub project Pages serves this repository at /G-Solutions-Website/.
export default defineConfig({
  plugins: [react()],
  base: '/G-Solutions-Website/',
});
