import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import NodeCGPlugin from 'vite-plugin-nodecg';

export default defineConfig({
    plugins: [
        vue(),
        NodeCGPlugin({
            inputs: { 'dashboard/*/main.js': './src/dashboard/template.html' }
        })
    ]
});
