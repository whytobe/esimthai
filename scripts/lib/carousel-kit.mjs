/**
 * SimPaiNai Reusable Carousel Rendering Kit
 * Brand Tokens:
 *   - Aviation Navy:  #0e2a3a
 *   - Signal Emerald: #0fa47a (highlight #4ef2be)
 *   - Boarding Amber: #e8a13d (highlight #ffd166)
 *   - Ticket Paper:   #f4f6f5
 *
 * Real-Device Mobile Safe Zones (Verified iPhone 15 Pro Max, 2026-11-27):
 *   - Feed 4:5 (1080x1350 — REQUIRED for FB/IG Feed, Carousels & Feed Ads):
 *       All critical text, prices, coupons, URLs inside y = 60..1160, x = 54..1026
 *       Bottom 190px (y = 1160..1350) reserved for clean scenery only
 *   - Vertical 9:16 (1080x1920 — Reels/Stories/TikTok Video ONLY):
 *       All critical text inside y = 320..1440 (Meta Reels Ads: y = 269..1248, x = 65..1015)
 */
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);

export const PROJECT_ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const CANONICAL_DOMAIN = 'simpainai.isamare.app';
export const CANONICAL_URL = 'https://simpainai.isamare.app';
export const BRAND_DISPLAY = 'ซิมไปไหน · SimPaiNai';

export const DEFAULT_PLAYWRIGHT_PATH =
  process.env.PLAYWRIGHT_PATH ||
  '/data/OpenBot/Agents/agent-f41c352d-c127-480c-a26a-4c85b5a903f1/render-kit/node_modules/playwright';

export const FONTS_LINK = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anuphan:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600;700&family=JetBrains+Mono:wght@600;700;800&family=Kanit:ital,wght@0,600;0,700;0,800;0,900;1,700&display=swap" rel="stylesheet">`;

/**
 * Primary Brand Typography (Locked v2.1): LINE Seed Sans TH (offline woff2) + IBM Plex Mono.
 * Falls back cleanly to Google Fonts IBM Plex Sans Thai if offline fonts are absent.
 */
export function buildLineSeedFontsHead() {
  const fontDir = join(PROJECT_ROOT, 'assets/brand/fonts/line-seed-sans-th');
  const weights = [
    { file: 'LINESeedSansTH_W_Rg.woff2', weight: 400 },
    { file: 'LINESeedSansTH_W_Bd.woff2', weight: 700 },
    { file: 'LINESeedSansTH_W_XBd.woff2', weight: 800 },
    { file: 'LINESeedSansTH_W_He.woff2', weight: 900 },
  ];

  const faces = [];
  for (const { file, weight } of weights) {
    const full = join(fontDir, file);
    if (existsSync(full)) {
      const dataUri = `data:font/woff2;base64,${readFileSync(full).toString('base64')}`;
      faces.push(`@font-face {
        font-family: "LINE Seed Sans TH";
        src: url("${dataUri}") format("woff2");
        font-weight: ${weight};
        font-style: normal;
        font-display: block;
      }`);
    }
  }

  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans+Thai:wght@400;600;700&display=swap" rel="stylesheet">
${faces.length ? `<style>\n${faces.join('\n')}\n</style>` : ''}`;
}

export const BASE_RESET = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    font-family: "Anuphan", "Kanit", sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }
`;

export function toDataUri(filePath) {
  if (!existsSync(filePath)) {
    throw new Error(`Missing asset file: ${filePath}`);
  }
  const ext = extname(filePath).toLowerCase();
  const mime =
    ext === '.jpg' || ext === '.jpeg'
      ? 'image/jpeg'
      : ext === '.webp'
        ? 'image/webp'
        : 'image/png';
  const buf = readFileSync(filePath);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

export function getBrandAvatar() {
  return toDataUri(join(PROJECT_ROOT, 'assets/brand/simpainai-profile.png'));
}

/**
 * Render an array of `{ file, html, maxSafeY? }` slide jobs into `outDir`.
 * Also measures bounding boxes of elements marked with `[data-safe-check]`
 * so we programmatically verify safe-zone Y bounds during every render.
 */
export async function renderSlides({ outDir, jobs, defaultMaxSafeY = 1480 }) {
  mkdirSync(outDir, { recursive: true });
  const { chromium } = require(DEFAULT_PLAYWRIGHT_PATH);
  const browser = await chromium.launch({ headless: true });

  const reports = [];
  try {
    const context = await browser.newContext({
      viewport: { width: 1080, height: 1920 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    for (const job of jobs) {
      await page.setContent(job.html, { waitUntil: 'networkidle' });
      const audit = await page.evaluate(async () => {
        await document.fonts.ready;
        const loadedFonts = [...document.fonts]
          .filter((f) => f.status === 'loaded')
          .map((f) => `${f.family}:${f.weight}`);

        const checked = [...document.querySelectorAll('[data-safe-check]')].map((el) => {
          const r = el.getBoundingClientRect();
          return {
            name: el.getAttribute('data-safe-check'),
            top: Math.round(r.top),
            bottom: Math.round(r.bottom),
            left: Math.round(r.left),
            right: Math.round(r.right),
          };
        });

        const maxBottom = checked.reduce((acc, item) => Math.max(acc, item.bottom), 0);
        return {
          fonts: [...new Set(loadedFonts)],
          checked,
          maxBottom,
        };
      });

      const limitY = job.maxSafeY ?? defaultMaxSafeY;
      const dest = join(outDir, job.file);
      await page.screenshot({ path: dest, type: 'png', fullPage: false });

      const status = audit.maxBottom <= limitY ? 'PASS' : `OVER(+${audit.maxBottom - limitY}px)`;
      console.log(
        `Rendered ${job.file} | maxSafeY=${audit.maxBottom}px (limit ${limitY}px: ${status}) | fonts=${audit.fonts.length}`
      );
      for (const c of audit.checked) {
        console.log(`   - ${c.name}: y=${c.top}..${c.bottom} x=${c.left}..${c.right}`);
      }
      reports.push({ file: dest, maxBottom: audit.maxBottom, limitY, status, checked: audit.checked });
    }
  } finally {
    await browser.close();
  }
  return reports;
}
