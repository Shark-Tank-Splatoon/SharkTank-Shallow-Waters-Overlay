import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';
import NodeCGPlugin from 'vite-plugin-nodecg';

const dashboardDir = resolve(process.cwd(), 'dashboard');

export default defineConfig({
    root: dashboardDir,
    base: './',
    plugins: [
        vue(),
        NodeCGPlugin({
            inputs: { 'dashboard/*.js': './src/dashboard/template.html' }
        })
    ],
    build: {
        outDir: resolve(dashboardDir, 'dist'),
        emptyOutDir: true,
        rollupOptions: {
            input: resolve(dashboardDir, '.html')
        }
    }
});