// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import { existsSync } from 'node:fs';
import { defaultLocale, languages } from './src/i18n/config.mjs';

if (existsSync('.env')) process.loadEnvFile('.env');
const origin = process.env.SITE_URL?.trim();
const site = origin ? new URL(origin) : undefined;
if (site && (!['https:', 'http:'].includes(site.protocol) || site.href !== site.origin + '/')) {
    throw new Error('SITE_URL must be the public origin, including https:// and no path.');
}

export default defineConfig({
    site: site?.origin,
    i18n: {
        defaultLocale,
        locales: Object.keys(languages),
        routing: { prefixDefaultLocale: false }
    },
    vite: {
        plugins: [
            tailwindcss(),
            {
                name: 'legacy-spanish-url',
                configureServer(server) {
                    server.middlewares.use((req, res, next) => {
                        if (!/^\/es\/?(?:\?|$)/.test(req.url ?? '')) return next();
                        res.writeHead(302, { Location: '/' });
                        res.end();
                    });
                },
            },
        ]
    }
});


