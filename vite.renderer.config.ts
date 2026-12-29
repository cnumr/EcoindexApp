import { readFileSync } from 'fs'
import path from 'path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

import { extractLatestChangelog } from './src/shared/changelog'

// https://vitejs.dev/config
export default defineConfig({
    plugins: [react()],
    define: {
        // Only the latest versions are inlined, not the whole CHANGELOG.md
        __APP_CHANGELOG__: JSON.stringify(
            extractLatestChangelog(
                readFileSync(path.resolve(__dirname, 'CHANGELOG.md'), 'utf8'),
                3
            )
        ),
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
})
