import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [tailwindcss()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
            dal: fileURLToPath(new URL('./src/dal', import.meta.url)),
            api: fileURLToPath(new URL('./src/api', import.meta.url)),
            utils: fileURLToPath(new URL('./src/utils', import.meta.url)),
            types: fileURLToPath(new URL('./src/types', import.meta.url)),
            components: fileURLToPath(
                new URL('./src/components', import.meta.url),
            ),
        },
    },
});
