import { fileURLToPath, URL } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./resources/js', import.meta.url)),
        },
    },
    test: {
        environment: 'jsdom',
        include: ['tests/frontend/unit/**/*.spec.ts'],
        coverage: {
            provider: 'v8',
            reportsDirectory: 'coverage/frontend',
            reporter: ['text', 'html', 'lcov'],
            include: ['resources/js/**/*.{ts,vue}'],
            exclude: ['resources/js/main.ts', 'resources/js/router/**'],
        },
    },
});
