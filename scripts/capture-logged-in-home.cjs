'use strict';

/**
 * Log in with a verified account (see backend `ensure-screenshot-user.js`),
 * then screenshot the home layout at desktop / tablet / mobile viewports.
 * Requires `yarn dev` on the storefront (see BASE_URL).
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

// Prefer localhost hostname so Nest CORS (see backend `main.ts`) allows the storefront origin.
const BASE = process.env.BASE_URL ?? 'http://localhost:3000';
const EMAIL =
    process.env.SHOT_EMAIL ?? 'screenshots.local@example.com';
const PASSWORD =
    process.env.SHOT_PASSWORD ?? 'Screenshots-verify-Local-42!';
const DISPLAY_NAME = process.env.SHOT_NAME ?? 'Screenshot User';

const hideScrollbarsCss = `
  html, body { overflow: hidden !important; }
  * { scrollbar-width: none !important; -ms-overflow-style: none !important; }
  *::-webkit-scrollbar { display: none !important; }
`;

const viewports = [
    { suffix: 'desktop', width: 1440, height: 900 },
    { suffix: 'tablet', width: 834, height: 1112 },
    { suffix: 'mobile', width: 390, height: 844 },
];

const outDir = path.join(__dirname, '..', 'public', 'screenshots');

async function main() {
    fs.mkdirSync(outDir, { recursive: true });
    const ch = process.env.PLAYWRIGHT_CHANNEL;
    /** @type {import('playwright').LaunchOptions} */
    const launchOptions = {
        headless: process.env.PW_HEADFUL !== '1',
        args: ['--hide-scrollbars'],
    };
    if (ch === '') {
        // use Playwright-bundled Chromium (run `npx playwright install chromium`)
    } else {
        launchOptions.channel = ch ?? 'chrome';
    }
    const browser = await chromium.launch(launchOptions);

    try {
        const context = await browser.newContext({
            viewport: viewports[0],
            ignoreHTTPSErrors: true,
        });
        const page = await context.newPage();

        await page.goto(`${BASE}/login`, {
            waitUntil: 'domcontentloaded',
            timeout: 90000,
        });



        await page.getByPlaceholder('your@email.com').fill(EMAIL);
        await page.getByPlaceholder('Password').fill(PASSWORD);
        const [resp] = await Promise.all([
            page.waitForResponse(
                (r) =>
                    r.request().method() === 'POST' &&
                    r.url().includes('/auth/login') &&
                    r.status() === 200,
                { timeout: 45000 },
            ),
            page.getByRole('button', { name: /^Login$/ }).click(),
        ]);

        if (!resp.ok()) {
            throw new Error(
                `/auth/login failed HTTP ${resp.status()} ${resp.statusText()}`,
            );
        }

        await page.waitForURL(
            (url) =>
                url.pathname === '/' ||
                url.pathname === '' ||
                url.pathname === '/index',
            { timeout: 45000 },
        );

        // Guest header exposes /login until /users/me succeeds with the Bearer token from login.
        await page
            .locator('header a[href="/login"]')
            .waitFor({ state: 'detached', timeout: 45000 })
            .catch(async () => {
                await page.screenshot({
                    path: path.join(outDir, '_logged-in-timeout.png'),
                    fullPage: false,
                });
                throw new Error(
                    `Still seeing guest header — check storefront API URL (${BASE}), backend CORS, and /auth/login response.`,
                );
            });

        await page
            .locator(`header`)
            .getByRole('button')
            .filter({ hasText: DISPLAY_NAME })
            .waitFor({ state: 'visible', timeout: 15000 });

        await page.waitForTimeout(800);

        await page.addStyleTag({ content: hideScrollbarsCss });

        for (const { suffix, width, height } of viewports) {
            await page.setViewportSize({ width, height });
            await page.waitForTimeout(500);
            const filePath = path.join(outDir, `home-logged-in-${suffix}.png`);
            await page.screenshot({
                path: filePath,
                fullPage: false,
            });
            console.log('[capture-logged-in-home] Wrote', filePath);
        }
    } finally {
        await browser.close();
    }
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});
