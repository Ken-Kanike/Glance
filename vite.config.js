import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages serves the site from https://ken-kanike.github.io/Glance/
export default defineConfig({ base: '/Glance/', plugins: [react()] });
