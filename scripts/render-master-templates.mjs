#!/usr/bin/env node
/**
 * SimPaiNai Master Template Prototypes (v1.1 — Competitor Creative DNA Edition, Polished)
 *
 * 3 distinct, non-stiff 4:5 (1080x1350) Master Templates on the same Japan 7-day benchmark:
 *   1. master-1-hand-phone-pov.png      — DNA: Saily Meta (180d) x Lemon8 Proof (09/10)
 *   2. master-2-sim-tag-editorial.png   — DNA: Nomad Meta (1.3M reach) x Klook (06) x Lemon8 (08)
 *   3. master-3-native-travel-guide.png — DNA: Airalo Notes (179d) x Lemon8 144K Saves (10/09)
 *
 * Brand & Guardrails:
 *   - Canonical brand/domain: ซิมไปไหน · SimPaiNai | simpainai.isamare.app
 *   - Fonts: LINE Seed Sans TH (offline woff2) + IBM Plex Mono
 *   - Real verified Japan 7-day data (Airalo ~฿298, Vacay เริ่ม ฿69, ค่ายไทย ฿399)
 *   - Zero fake buttons, zero invented claims, affiliate disclosure included
 *   - Strict iPhone 4:5 Safe Zone: ALL critical text/prices/codes/URL inside y=60..1160, x=54..1026
 *     Bottom 190px (y=1160..1350) reserved for clean scenery only.
 */
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  PROJECT_ROOT,
  DEFAULT_PLAYWRIGHT_PATH,
  toDataUri,
  getBrandAvatar,
} from './lib/carousel-kit.mjs';

const require = createRequire(import.meta.url);
const OUT_DIR = join(PROJECT_ROOT, 'assets/brand/master-templates');
const SRC_DIR = join(OUT_DIR, '_src');

function fontWoff2Uri(filename) {
  const full = join(PROJECT_ROOT, 'assets/brand/fonts/line-seed-sans-th', filename);
  return `data:font/woff2;base64,${readFileSync(full).toString('base64')}`;
}

function buildFontsHead() {
  const lsRg = fontWoff2Uri('LINESeedSansTH_W_Rg.woff2');
  const lsBd = fontWoff2Uri('LINESeedSansTH_W_Bd.woff2');
  const lsXBd = fontWoff2Uri('LINESeedSansTH_W_XBd.woff2');
  const lsHe = fontWoff2Uri('LINESeedSansTH_W_He.woff2');

  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600;700&display=swap" rel="stylesheet">
<style>
  @font-face {
    font-family: "LINE Seed Sans TH";
    src: url("${lsRg}") format("woff2");
    font-weight: 400;
    font-style: normal;
    font-display: block;
  }
  @font-face {
    font-family: "LINE Seed Sans TH";
    src: url("${lsBd}") format("woff2");
    font-weight: 700;
    font-style: normal;
    font-display: block;
  }
  @font-face {
    font-family: "LINE Seed Sans TH";
    src: url("${lsXBd}") format("woff2");
    font-weight: 800;
    font-style: normal;
    font-display: block;
  }
  @font-face {
    font-family: "LINE Seed Sans TH";
    src: url("${lsHe}") format("woff2");
    font-weight: 900;
    font-style: normal;
    font-display: block;
  }
</style>`;
}

const FONTS_HEAD = buildFontsHead();

const BASE_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1080px;
    height: 1350px;
    overflow: hidden;
    font-family: "LINE Seed Sans TH", sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
    font-variant-numeric: tabular-nums;
  }
  .canvas {
    position: relative;
    width: 1080px;
    height: 1350px;
    overflow: hidden;
  }
  .mono {
    font-family: "IBM Plex Mono", monospace;
    font-variant-numeric: tabular-nums;
  }
`;

// Subtle SVG film grain overlay for tactile craft
const FILM_GRAIN_SVG = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160">
    <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/></filter>
    <rect width="100%" height="100%" filter="url(#n)" opacity="0.04"/>
  </svg>`
)}`;

// ============================================================================
// MASTER 1: HAND-HELD PHONE POV (DNA: Saily 180d x Lemon8 Proof 09/10)
// Real first-person hand holding iPhone over autumn Tokyo bokeh street.
// ============================================================================
function buildMaster1HandPhonePov({ bgUri, avatarUri }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${BASE_CSS}
  .canvas {
    background: #14191f;
  }
  .photo-layer {
    position: absolute;
    left: -88px;
    top: -158px;
    width: 1254.4px;
    height: 1680px;
    object-fit: fill;
    display: block;
    user-select: none;
  }
  .top-scrim {
    position: absolute;
    inset: 0 0 auto 0;
    height: 360px;
    background: linear-gradient(180deg, rgba(11, 20, 28, 0.54) 0%, rgba(11, 20, 28, 0.20) 65%, rgba(11, 20, 28, 0) 100%);
    pointer-events: none;
  }
  .brand-row {
    position: absolute;
    top: 66px;
    left: 64px;
    right: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 10;
  }
  .brand-id {
    display: inline-flex;
    align-items: center;
    gap: 11px;
    background: rgba(12, 24, 34, 0.72);
    backdrop-filter: blur(10px);
    padding: 7px 16px 7px 8px;
    border-radius: 999px;
    border: 1px solid rgba(255,255,255,0.16);
    color: #ffffff;
    font-size: 21px;
    font-weight: 700;
    letter-spacing: 0.01em;
  }
  .brand-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    object-fit: cover;
    border: 1.5px solid #4ef2be;
  }
  .route-tag {
    background: rgba(12, 24, 34, 0.68);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.16);
    color: #ffd166;
    padding: 8px 15px;
    border-radius: 999px;
    font-size: 19px;
    font-weight: 600;
    letter-spacing: 0.05em;
  }

  .hook-stack {
    position: absolute;
    top: 126px;
    left: 64px;
    right: 64px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    z-index: 12;
  }
  .hook-pill-1 {
    background: #ffffff;
    color: #0e2431;
    font-size: 54px;
    font-weight: 900;
    line-height: 1.12;
    padding: 10px 32px 12px;
    border-radius: 22px;
    box-shadow: 0 14px 32px rgba(8, 16, 24, 0.34);
    transform: rotate(-1deg);
    letter-spacing: -0.01em;
  }
  .hook-pill-2 {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    background: #ffd166;
    color: #0b2230;
    font-size: 50px;
    font-weight: 900;
    line-height: 1.14;
    padding: 10px 26px 12px 28px;
    border-radius: 22px;
    box-shadow: 0 14px 30px rgba(8, 16, 24, 0.34);
    transform: rotate(0.9deg);
    letter-spacing: -0.01em;
  }
  .hook-check {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #0b2230;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  /* Pixel-locked native iOS screen inside the photographed iPhone */
  .phone-screen {
    position: absolute;
    left: 363px;
    top: 317px;
    width: 350px;
    height: 769px;
    border-radius: 46px;
    background: #f5f8f7;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    padding: 14px 15px 15px;
    box-shadow: inset 0 0 0 1px rgba(14, 42, 58, 0.08), inset 0 0 16px rgba(0, 0, 0, 0.06);
    z-index: 8;
  }
  .phone-screen::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(128deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 34%, rgba(255,255,255,0) 48%);
    pointer-events: none;
    z-index: 20;
  }

  .ios-status {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 2px 10px 8px;
    height: 36px;
    position: relative;
  }
  .ios-time {
    font-size: 15px;
    font-weight: 700;
    color: #0e2431;
  }
  .ios-island {
    position: absolute;
    left: 50%;
    top: 3px;
    transform: translateX(-50%);
    width: 102px;
    height: 28px;
    border-radius: 999px;
    background: #0a0c0e;
  }
  .ios-signals {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 13px;
    font-weight: 700;
    color: #0e2431;
  }

  .screen-head {
    padding: 6px 4px 10px;
    border-bottom: 1.5px solid #e1e8e4;
    margin-bottom: 11px;
  }
  .screen-kicker {
    font-size: 13.5px;
    font-weight: 700;
    color: #0b8763;
    letter-spacing: 0.02em;
    margin-bottom: 2px;
  }
  .screen-title {
    font-size: 22.5px;
    font-weight: 800;
    color: #0e2431;
    line-height: 1.18;
  }

  .plan-list {
    display: flex;
    flex-direction: column;
    gap: 11px;
  }

  .plan-row {
    background: #ffffff;
    border: 1.5px solid #dfe6e3;
    border-radius: 18px;
    padding: 14px 13px 13px;
    display: flex;
    flex-direction: column;
    gap: 7px;
    box-shadow: 0 3px 10px rgba(14, 36, 49, 0.045);
  }
  .plan-row.featured {
    background: #ebfaf3;
    border: 2.4px solid #0fa47a;
    box-shadow: 0 8px 18px rgba(15, 164, 122, 0.14);
  }
  .plan-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 6px;
  }
  .plan-name-wrap {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .plan-badge {
    display: inline-block;
    width: fit-content;
    font-size: 12.5px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 6px;
    margin-bottom: 3px;
  }
  .badge-emerald { background: #0fa47a; color: #ffffff; }
  .badge-amber { background: #fff0c7; color: #8c5300; }
  .badge-slate { background: #e9eff2; color: #364f5e; }

  .plan-name {
    font-size: 21px;
    font-weight: 800;
    color: #0e2431;
    line-height: 1.15;
  }
  .plan-spec {
    font-size: 14px;
    font-weight: 600;
    color: #46606e;
  }
  .plan-price-col {
    text-align: right;
    flex-shrink: 0;
  }
  .price-old {
    font-size: 13.5px;
    color: #7d8f99;
    text-decoration: line-through;
    line-height: 1;
  }
  .price-now {
    font-size: 33px;
    font-weight: 700;
    color: #0a2433;
    line-height: 1.05;
    letter-spacing: -0.03em;
  }
  .plan-row.featured .price-now {
    color: #077857;
  }
  .price-sub-unit {
    font-size: 12.5px;
    font-weight: 700;
    color: #0b8763;
  }
  .plan-meta {
    font-size: 13.5px;
    line-height: 1.42;
    color: #324a58;
    border-top: 1px dashed #d5e0db;
    padding-top: 7px;
  }
  .code-chip {
    display: inline-block;
    background: #0e2431;
    color: #ffd166;
    font-size: 12.5px;
    font-weight: 600;
    padding: 1px 6px;
    border-radius: 5px;
    letter-spacing: 0.02em;
  }
  .code-chip-soft {
    display: inline-block;
    background: #f0f4f2;
    border: 1px solid #cbd7d2;
    color: #0e2431;
    font-size: 12px;
    font-weight: 600;
    padding: 0px 5px;
    border-radius: 5px;
  }

  /* Native bottom decision memo inside phone so zero dead whitespace */
  .screen-tip {
    margin-top: auto;
    background: #0e2431;
    color: #eaf4f1;
    border-radius: 14px;
    padding: 10px 12px;
    font-size: 13.5px;
    line-height: 1.42;
  }
  .screen-tip strong {
    color: #ffd166;
  }

  .screen-foot {
    padding-top: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }
  .screen-url {
    font-size: 13.5px;
    font-weight: 700;
    color: #0e2431;
  }
  .ios-home-bar {
    width: 112px;
    height: 4.5px;
    border-radius: 999px;
    background: #0e2431;
    opacity: 0.82;
  }

  /* Floating Lemon8-style contextual callout notes */
  .callout-left {
    position: absolute;
    left: 58px;
    top: 632px;
    width: 266px;
    background: rgba(255, 253, 246, 0.96);
    border: 2px solid #ffd166;
    border-radius: 18px;
    padding: 14px 16px;
    box-shadow: 0 14px 28px rgba(8, 16, 24, 0.34);
    transform: rotate(-2.2deg);
    z-index: 14;
  }
  .callout-kicker {
    font-size: 15px;
    font-weight: 800;
    color: #9e5c00;
    margin-bottom: 4px;
  }
  .callout-text {
    font-size: 20px;
    font-weight: 800;
    color: #0e2431;
    line-height: 1.28;
  }
  .callout-sub {
    font-size: 14.5px;
    color: #465f6d;
    margin-top: 4px;
    line-height: 1.3;
  }

  .callout-right {
    position: absolute;
    right: 58px;
    top: 374px;
    width: 262px;
    background: rgba(12, 34, 46, 0.93);
    border: 1.5px solid rgba(78, 242, 190, 0.6);
    border-radius: 18px;
    padding: 14px 16px;
    box-shadow: 0 14px 30px rgba(6, 14, 22, 0.38);
    transform: rotate(2deg);
    z-index: 14;
    color: #ffffff;
  }
  .callout-right .callout-kicker { color: #4ef2be; }
  .callout-right .callout-text { color: #ffffff; }
  .callout-right .callout-sub { color: #c8dce6; }

  .arrows-svg {
    position: absolute;
    inset: 0;
    width: 1080px;
    height: 1350px;
    pointer-events: none;
    z-index: 15;
  }

  .footer-bar {
    position: absolute;
    left: 64px;
    right: 64px;
    top: 1108px;
    height: 44px;
    background: rgba(11, 24, 34, 0.80);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 14px;
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #ffffff;
    z-index: 16;
  }
  .footer-domain {
    font-size: 19px;
    font-weight: 700;
    color: #4ef2be;
  }
  .footer-note {
    font-size: 16px;
    color: #dbe8ee;
    font-weight: 500;
  }
</style>
</head>
<body>
<div class="canvas">
  <img class="photo-layer" src="${bgUri}" alt="">
  <div class="top-scrim"></div>

  <header class="brand-row" data-safe-check="brand-row">
    <div class="brand-id">
      <img class="brand-avatar" src="${avatarUri}" alt="">
      <span>ซิมไปไหน · SimPaiNai</span>
    </div>
    <div class="route-tag mono">JAPAN · 7 DAYS</div>
  </header>

  <section class="hook-stack" data-safe-check="hook-stack">
    <div class="hook-pill-1">บินญี่ปุ่น 7 วัน</div>
    <div class="hook-pill-2">
      <span>ใช้เน็ตแบบไหนคุ้มสุด?</span>
      <span class="hook-check">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M5 12.5L9.8 17.2L19 7.8" stroke="#ffd166" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </div>
  </section>

  <!-- Native iOS Picker inside photographed hand-held iPhone -->
  <main class="phone-screen" data-safe-check="phone-screen">
    <div class="ios-status">
      <span class="ios-time mono">9:41</span>
      <div class="ios-island"></div>
      <div class="ios-signals">
        <span class="mono">5G</span>
        <svg width="22" height="12" viewBox="0 0 22 12" fill="none">
          <rect x="0.8" y="1" width="18" height="10" rx="2.6" stroke="#0e2431" stroke-width="1.3"/>
          <rect x="2.6" y="2.8" width="13.5" height="6.4" rx="1.4" fill="#0fa47a"/>
          <rect x="19.6" y="4" width="1.8" height="4" rx="0.8" fill="#0e2431"/>
        </svg>
      </div>
    </div>

    <div class="screen-head">
      <div class="screen-kicker">เทียบตัวเลือกยอดฮิต · ญี่ปุ่น 7 วัน</div>
      <div class="screen-title">เลือกตามวิธีจ่าย &amp; การใช้งาน</div>
    </div>

    <div class="plan-list">
      <!-- Option 1: Airalo -->
      <div class="plan-row featured">
        <div class="plan-top">
          <div class="plan-name-wrap">
            <span class="plan-badge badge-emerald">คุ้มลงตัว 5GB · 7 วัน</span>
            <div class="plan-name">Airalo eSIM</div>
            <div class="plan-spec mono">5GB / 7 วัน · จ่ายบัตร</div>
          </div>
          <div class="plan-price-col">
            <div class="price-old mono">฿350</div>
            <div class="price-now mono">~฿298</div>
            <div class="price-sub-unit">ลด 15% ลูกค้าใหม่</div>
          </div>
        </div>
        <div class="plan-meta">
          โค้ดใหม่ <span class="code-chip mono">NEWTOAIRALO15</span>
        </div>
      </div>

      <!-- Option 2: Vacay -->
      <div class="plan-row">
        <div class="plan-top">
          <div class="plan-name-wrap">
            <span class="plan-badge badge-amber">PromptPay · ไม่ใช้บัตร</span>
            <div class="plan-name">Vacay eSIM ญี่ปุ่น</div>
            <div class="plan-spec">สแกนโอนจบ · เลือกวัน/GB ได้</div>
          </div>
          <div class="plan-price-col">
            <div class="price-sub-unit" style="color:#9e5c00;">เริ่มต้น</div>
            <div class="price-now mono">฿69</div>
          </div>
        </div>
        <div class="plan-meta">
          1–31 ธ.ค. <span class="code-chip-soft mono">12DECAFF</span> -12% (ขั้นต่ำ ฿199) + <span class="code-chip-soft mono">THAF-TIWE</span> -5%
        </div>
      </div>

      <!-- Option 3: Thai Carrier -->
      <div class="plan-row">
        <div class="plan-top">
          <div class="plan-name-wrap">
            <span class="plan-badge badge-slate">กันเน็ตดับ · 8–10 วัน</span>
            <div class="plan-name">ซิมค่ายไทย</div>
            <div class="plan-spec">AIS SIM2Fly / True GO</div>
          </div>
          <div class="plan-price-col">
            <div class="price-now mono">฿399</div>
            <div class="price-sub-unit" style="color:#46606e;">6GB / 8–10 วัน</div>
          </div>
        </div>
        <div class="plan-meta">
          ใช้ครบโควตา ไหลช้าต่อได้ 128 Kbps
        </div>
      </div>
    </div>

    <div class="screen-tip">
      <strong>สรุปไว:</strong> โอน PromptPay → Vacay · 5GB คุ้มสุด → Airalo · กันเน็ตดับ → ค่ายไทย
    </div>

    <div class="screen-foot">
      <div class="screen-url mono">simpainai.isamare.app</div>
      <div class="ios-home-bar"></div>
    </div>
  </main>

  <aside class="callout-right" data-safe-check="callout-right">
    <div class="callout-kicker">★ แนะนำสายบัตร</div>
    <div class="callout-text">5GB พอดีทริป 7 วัน<br>ติดตั้งในแอปก่อนบิน</div>
    <div class="callout-sub">เก็บซิมไทยรับ OTP ได้</div>
  </aside>

  <aside class="callout-left" data-safe-check="callout-left">
    <div class="callout-kicker">⚡ ไม่มีบัตรเครดิต?</div>
    <div class="callout-text">Vacay โอนผ่าน<br>PromptPay ได้เลย</div>
    <div class="callout-sub">เมนูไทย · ใช้โค้ดซ้อนได้ถึง 31 ธ.ค.</div>
  </aside>

  <!-- Curved dashed arrows pointing cleanly to Airalo & Vacay rows -->
  <svg class="arrows-svg" viewBox="0 0 1080 1350" fill="none">
    <!-- Right arrow: curves gracefully above the thumb straight to Airalo card -->
    <path d="M812 522 C798 548, 766 558, 718 544" stroke="#4ef2be" stroke-width="4.2" stroke-linecap="round" stroke-dasharray="9 8"/>
    <path d="M733 534 L714 543 L727 556" stroke="#4ef2be" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- Left arrow: curves cleanly into Vacay card -->
    <path d="M326 694 C346 696, 358 704, 372 720" stroke="#ffd166" stroke-width="4.2" stroke-linecap="round" stroke-dasharray="9 8"/>
    <path d="M357 721 L374 722 L370 706" stroke="#ffd166" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>

  <footer class="footer-bar" data-safe-check="footer-bar">
    <span class="footer-domain mono">simpainai.isamare.app</span>
    <span class="footer-note">มีลิงก์ Affiliate · เช็กราคาล่าสุดก่อนซื้อ</span>
  </footer>
</div>
</body>
</html>`;
}

// ============================================================================
// MASTER 2: CHAMFERED SIM TAG x SUNLIT JAPAN EDITORIAL
// DNA: Nomad Meta (91d, 1.3M reach) x Klook Payday (06) x Lemon8 Rainy (08)
// Mount Fuji snow peak sits COMPLETELY UNOBSTRUCTED between headline and cards!
// True transparent ticket-notch mask on Vacay stub + chamfered SIM hero on right.
// ============================================================================
function buildMaster2SimTagEditorial({ bgUri, avatarUri }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${BASE_CSS}
  .canvas {
    background: #1a6bb8;
  }
  /* Shift photo upward (object-position 100% bottom) so Mt. Fuji rises cleanly above cards */
  .photo-bg {
    position: absolute;
    left: 0;
    top: -150px;
    width: 1080px;
    height: 1500px;
    object-fit: cover;
    object-position: center 55%;
    filter: contrast(1.05) saturate(1.1);
  }
  .grain {
    position: absolute;
    inset: 0;
    background-image: url("${FILM_GRAIN_SVG}");
    pointer-events: none;
    z-index: 30;
  }
  .sky-scrim {
    position: absolute;
    inset: 0 0 auto 0;
    height: 320px;
    background: linear-gradient(180deg, rgba(7, 28, 48, 0.52) 0%, rgba(10, 42, 76, 0.16) 68%, rgba(10, 42, 76, 0) 100%);
    pointer-events: none;
  }
  .street-scrim {
    position: absolute;
    inset: auto 0 0 0;
    height: 440px;
    background: linear-gradient(0deg, rgba(8, 18, 28, 0.44) 0%, rgba(8, 18, 28, 0.12) 55%, rgba(8, 18, 28, 0) 100%);
    pointer-events: none;
  }

  .top-bar {
    position: absolute;
    top: 62px;
    left: 62px;
    right: 62px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 12;
  }
  .brand-chip {
    display: inline-flex;
    align-items: center;
    gap: 11px;
    background: rgba(10, 32, 48, 0.72);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,0.22);
    padding: 7px 16px 7px 8px;
    border-radius: 999px;
    color: #ffffff;
    font-size: 21px;
    font-weight: 700;
  }
  .brand-chip img {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1.5px solid #4ef2be;
    object-fit: cover;
  }
  .trip-stamp {
    background: rgba(255, 255, 255, 0.92);
    color: #0b2638;
    padding: 7px 16px;
    border-radius: 999px;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 0.04em;
    box-shadow: 0 6px 18px rgba(8, 28, 48, 0.20);
  }

  /* Compact high-impact headline in top sky (y=120..286) leaving y=290..605 open for Mt. Fuji! */
  .hero-head {
    position: absolute;
    top: 120px;
    left: 62px;
    right: 62px;
    z-index: 12;
  }
  .h-line-1 {
    font-size: 78px;
    font-weight: 900;
    color: #ffffff;
    line-height: 1.05;
    letter-spacing: -0.02em;
    text-shadow: 0 6px 22px rgba(7, 24, 42, 0.44);
  }
  .h-ribbon-row {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 8px;
  }
  .h-ribbon {
    display: inline-block;
    background: #ffd166;
    color: #0b2434;
    font-size: 52px;
    font-weight: 900;
    line-height: 1.1;
    padding: 8px 24px 10px;
    border-radius: 16px;
    transform: rotate(-1.3deg);
    box-shadow: 0 12px 26px rgba(8, 24, 40, 0.30);
    letter-spacing: -0.015em;
  }
  .h-sub-pill {
    background: rgba(11, 36, 52, 0.78);
    backdrop-filter: blur(8px);
    border: 1.5px solid rgba(78, 242, 190, 0.55);
    color: #ffffff;
    padding: 8px 15px;
    border-radius: 14px;
    font-size: 19px;
    font-weight: 700;
    line-height: 1.25;
    transform: rotate(1.2deg);
  }

  /* HERO OBJECT: Nomad-DNA Chamfered SIM Card Tag positioned cleanly BELOW Fuji's snow peak */
  .sim-card-wrap {
    position: absolute;
    left: 484px;
    top: 612px;
    width: 524px;
    height: 454px;
    transform: rotate(-1.8deg);
    filter: drop-shadow(0 24px 36px rgba(6, 20, 32, 0.52));
    z-index: 14;
  }
  .sim-card-svg-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .sim-card-content {
    position: relative;
    z-index: 2;
    padding: 26px 30px 24px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    color: #ffffff;
  }
  .sim-top-meta {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding-right: 76px;
  }
  .sim-provider-wrap {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .sim-country {
    font-size: 27px;
    font-weight: 800;
    color: #ffffff;
    line-height: 1.1;
  }
  .sim-spec-tag {
    display: inline-block;
    width: fit-content;
    background: #17c593;
    color: #05261d;
    font-size: 21px;
    font-weight: 700;
    padding: 4px 13px;
    border-radius: 8px;
    letter-spacing: 0.02em;
  }
  .sim-price-block {
    margin: 2px 0;
  }
  .sim-price-row {
    display: flex;
    align-items: baseline;
    gap: 14px;
  }
  .sim-hero-price {
    font-size: 100px;
    font-weight: 700;
    line-height: 0.95;
    letter-spacing: -0.04em;
    color: #ffffff;
  }
  .sim-old-price {
    font-size: 30px;
    font-weight: 600;
    color: rgba(212, 240, 232, 0.72);
    text-decoration: line-through;
  }
  .sim-price-note {
    margin-top: 7px;
    font-size: 21px;
    font-weight: 700;
    color: #ffd166;
  }
  .sim-code-strip {
    background: rgba(6, 22, 32, 0.56);
    border: 1.5px dashed rgba(78, 242, 190, 0.55);
    border-radius: 14px;
    padding: 11px 16px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .sim-code-label {
    font-size: 15.5px;
    color: #bfe8da;
    font-weight: 600;
  }
  .sim-code-val {
    font-size: 23px;
    font-weight: 700;
    color: #ffffff;
    letter-spacing: 0.04em;
  }

  /* ASYMMETRIC LAYER 2: Vacay PromptPay Notched Ticket Stub with TRUE cutout mask! */
  .vacay-stub-shadow {
    position: absolute;
    left: 62px;
    top: 664px;
    width: 404px;
    transform: rotate(2deg);
    filter: drop-shadow(0 18px 28px rgba(7, 20, 32, 0.44));
    z-index: 16;
  }
  .vacay-stub {
    width: 100%;
    background: #fffdf7;
    border-radius: 22px;
    padding: 18px 22px 17px;
    border-top: 8px solid #f4a124;
    /* Real transparent ticket notches punched cleanly through left & right edges */
    -webkit-mask-image:
      radial-gradient(circle 12px at 0px 124px, transparent 12px, #000 12.5px),
      radial-gradient(circle 12px at 100% 124px, transparent 12px, #000 12.5px);
    -webkit-mask-composite: destination-in;
    mask-image:
      radial-gradient(circle 12px at 0px 124px, transparent 12px, #000 12.5px),
      radial-gradient(circle 12px at 100% 124px, transparent 12px, #000 12.5px);
    mask-composite: intersect;
  }
  .stub-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 6px;
  }
  .stub-tag {
    background: #fff1cc;
    color: #8f4f00;
    font-size: 16px;
    font-weight: 800;
    padding: 4px 10px;
    border-radius: 8px;
  }
  .stub-pay {
    font-size: 15px;
    font-weight: 700;
    color: #0b7a5c;
  }
  .stub-main {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    padding-bottom: 12px;
    border-bottom: 2px dashed #ded7c8;
  }
  .stub-brand {
    font-size: 27px;
    font-weight: 900;
    color: #0e2431;
    line-height: 1.15;
  }
  .stub-price {
    font-size: 46px;
    font-weight: 700;
    color: #0a7a5b;
    line-height: 1;
    white-space: nowrap;
  }
  .stub-price small {
    font-family: "LINE Seed Sans TH", sans-serif;
    font-size: 18px;
    font-weight: 800;
    color: #46606e;
    margin-right: 4px;
  }
  .stub-foot {
    padding-top: 10px;
    font-size: 15.5px;
    line-height: 1.44;
    color: #344c59;
    font-weight: 600;
  }
  .stub-code {
    display: inline-block;
    background: #0e2431;
    color: #ffd166;
    font-size: 14px;
    font-weight: 600;
    padding: 1px 7px;
    border-radius: 6px;
  }

  /* ASYMMETRIC LAYER 3: Clean 1-line Header Thai Carrier Luggage Tag */
  .carrier-tag {
    position: absolute;
    left: 70px;
    top: 944px;
    width: 398px;
    background: rgba(13, 33, 47, 0.95);
    border-left: 7px solid #4ef2be;
    border-radius: 16px;
    padding: 14px 18px;
    box-shadow: 0 14px 28px rgba(6, 16, 26, 0.44);
    transform: rotate(-1.3deg);
    z-index: 15;
    color: #ffffff;
  }
  .carrier-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
  }
  .carrier-name {
    font-size: 24px;
    font-weight: 800;
    color: #ffffff;
    white-space: nowrap;
  }
  .carrier-price {
    font-size: 36px;
    font-weight: 700;
    color: #ffd166;
    line-height: 1;
  }
  .carrier-sub {
    margin-top: 5px;
    font-size: 15.5px;
    color: #d0e2ec;
    line-height: 1.38;
  }

  .bottom-sign {
    position: absolute;
    left: 62px;
    right: 62px;
    top: 1104px;
    height: 46px;
    background: rgba(9, 24, 36, 0.84);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 14px;
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 20;
  }
  .sign-url {
    font-size: 19px;
    font-weight: 700;
    color: #4ef2be;
  }
  .sign-disc {
    font-size: 16px;
    color: #e2edf2;
    font-weight: 500;
  }
</style>
</head>
<body>
<div class="canvas">
  <img class="photo-bg" src="${bgUri}" alt="">
  <div class="sky-scrim"></div>
  <div class="street-scrim"></div>
  <div class="grain"></div>

  <header class="top-bar" data-safe-check="top-bar">
    <div class="brand-chip">
      <img src="${avatarUri}" alt="">
      <span>ซิมไปไหน · SimPaiNai</span>
    </div>
    <div class="trip-stamp mono">JAPAN · 7D COMPARE</div>
  </header>

  <section class="hero-head" data-safe-check="hero-head">
    <div class="h-line-1">บินญี่ปุ่น 7 วัน</div>
    <div class="h-ribbon-row">
      <div class="h-ribbon">ใช้เน็ตแบบไหนคุ้มสุด?</div>
      <div class="h-sub-pill">เทียบ 3 ตัวเลือกจริง<br>ครบจบในหน้าเดียว</div>
    </div>
  </section>

  <!-- Hero Chamfered SIM Card Tag (Nomad 1.3M DNA) — cleanly below Fuji snow peak -->
  <article class="sim-card-wrap" data-safe-check="hero-sim-card">
    <svg class="sim-card-svg-bg" viewBox="0 0 524 454" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="simGrad" x1="0" y1="0" x2="524" y2="454" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0f6a57"/>
          <stop offset="55%" stop-color="#0b4648"/>
          <stop offset="100%" stop-color="#092738"/>
        </linearGradient>
      </defs>
      <path d="M26 0 H426 C436 0 444 4 451 11 L513 73 C520 80 524 88 524 98 V428 C524 442.4 512.4 454 498 454 H26 C11.6 454 0 442.4 0 428 V26 C0 11.6 11.6 0 26 0 Z" fill="url(#simGrad)"/>
      <path d="M26 2 H425.5 C434.8 2 442.5 5.8 449.2 12.5 L511.5 74.8 C518.2 81.5 522 89.2 522 98.5 V428 C522 441.3 511.3 452 498 452 H26 C12.7 452 2 441.3 2 428 V26 C2 12.7 12.7 2 26 2 Z" stroke="rgba(78,242,190,0.48)" stroke-width="2.5"/>
      <g opacity="0.34" transform="translate(388, 118)">
        <rect x="0" y="0" width="80" height="58" rx="10" stroke="#ffd166" stroke-width="2"/>
        <line x1="27" y1="0" x2="27" y2="58" stroke="#ffd166" stroke-width="1.6"/>
        <line x1="53" y1="0" x2="53" y2="58" stroke="#ffd166" stroke-width="1.6"/>
        <line x1="0" y1="19" x2="27" y2="19" stroke="#ffd166" stroke-width="1.6"/>
        <line x1="0" y1="39" x2="27" y2="39" stroke="#ffd166" stroke-width="1.6"/>
        <line x1="53" y1="19" x2="80" y2="19" stroke="#ffd166" stroke-width="1.6"/>
        <line x1="53" y1="39" x2="80" y2="39" stroke="#ffd166" stroke-width="1.6"/>
      </g>
    </svg>

    <div class="sim-card-content">
      <div class="sim-top-meta">
        <div class="sim-provider-wrap">
          <div class="sim-country">Airalo · Japan eSIM</div>
          <div class="sim-spec-tag mono">5GB / 7 วัน</div>
        </div>
      </div>

      <div class="sim-price-block">
        <div class="sim-price-row">
          <div class="sim-hero-price mono">~฿298</div>
          <div class="sim-old-price mono">฿350</div>
        </div>
        <div class="sim-price-note">ลด 15% ลูกค้าใหม่ · จ่ายผ่านบัตร</div>
      </div>

      <div class="sim-code-strip">
        <div class="sim-code-label">โค้ดส่วนลดลูกค้าใหม่ Airalo</div>
        <div class="sim-code-val mono">NEWTOAIRALO15</div>
      </div>
    </div>
  </article>

  <!-- Asymmetric Layer 2: Vacay PromptPay True-Notched Ticket Stub -->
  <div class="vacay-stub-shadow" data-safe-check="vacay-stub">
    <article class="vacay-stub">
      <div class="stub-top">
        <span class="stub-tag">ไม่มีบัตร · จ่าย PromptPay</span>
        <span class="stub-pay">สแกนโอนจบ</span>
      </div>
      <div class="stub-main">
        <div class="stub-brand">Vacay eSIM<br>ญี่ปุ่น</div>
        <div class="stub-price mono"><small>เริ่ม</small>฿69</div>
      </div>
      <div class="stub-foot">
        1–31 ธ.ค. โค้ด <span class="stub-code mono">12DECAFF</span> ลด 12% (ขั้นต่ำ ฿199)<br>+ <span class="stub-code mono">THAF-TIWE</span> ลดเพิ่ม 5%
      </div>
    </article>
  </div>

  <!-- Asymmetric Layer 3: Thai Carrier Compact Tag -->
  <article class="carrier-tag" data-safe-check="carrier-tag">
    <div class="carrier-row">
      <div class="carrier-name">ซิมค่ายไทย</div>
      <div class="carrier-price mono">฿399</div>
    </div>
    <div class="carrier-sub">AIS SIM2Fly / True GO · 6GB / 8–10 วัน<br>ใช้ครบโควตา ไหลช้าต่อได้ 128 Kbps</div>
  </article>

  <footer class="bottom-sign" data-safe-check="bottom-sign">
    <span class="sign-url mono">simpainai.isamare.app</span>
    <span class="sign-disc">มีลิงก์ Affiliate · เช็กราคาล่าสุดก่อนซื้อ</span>
  </footer>
</div>
</body>
</html>`;
}

// ============================================================================
// MASTER 3: NATIVE SAVED TRAVEL GUIDE (DNA: Airalo Notes 179d x Lemon8 144K Saves)
// Fixes:
//   - Clean border-bottom underline BELOW Thai lower vowels (zero vowel clash!)
//   - Hand-drawn emerald marker oval strictly around ~฿298 (not crossing ฿350)
//   - Balanced 2-line Vacay copy with zero orphan "5%"
//   - Glass summary card overlaps bottom-right edge of Notes sheet for true depth!
// ============================================================================
function buildMaster3NativeTravelGuide({ bgUri, avatarUri }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${BASE_CSS}
  .canvas {
    background: #0d1d29;
  }
  .bokeh-bg {
    position: absolute;
    inset: 0;
    width: 1080px;
    height: 1350px;
    object-fit: cover;
    filter: brightness(0.86) saturate(1.12);
  }
  .grain {
    position: absolute;
    inset: 0;
    background-image: url("${FILM_GRAIN_SVG}");
    pointer-events: none;
    z-index: 30;
  }

  .top-strip {
    position: absolute;
    top: 64px;
    left: 64px;
    right: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 12;
  }
  .brand-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: rgba(10, 26, 38, 0.70);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.18);
    padding: 7px 16px 7px 8px;
    border-radius: 999px;
    color: #ffffff;
    font-size: 20px;
    font-weight: 700;
  }
  .brand-pill img {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 1.5px solid #4ef2be;
    object-fit: cover;
  }
  .save-kicker {
    background: rgba(255, 209, 102, 0.95);
    color: #0d2230;
    padding: 7px 16px;
    border-radius: 999px;
    font-size: 18px;
    font-weight: 800;
    box-shadow: 0 8px 20px rgba(0,0,0,0.28);
  }

  .tape-strip {
    position: absolute;
    top: 126px;
    left: 414px;
    width: 196px;
    height: 44px;
    background: rgba(255, 224, 140, 0.76);
    border-left: 2px dashed rgba(255,255,255,0.45);
    border-right: 2px dashed rgba(255,255,255,0.45);
    transform: rotate(-3deg);
    box-shadow: 0 4px 12px rgba(0,0,0,0.18);
    z-index: 18;
  }

  .notes-sheet {
    position: absolute;
    left: 68px;
    top: 146px;
    width: 892px;
    background: #fffdf6;
    border-radius: 28px;
    padding: 24px 36px 34px;
    box-shadow: 0 28px 60px rgba(4, 12, 22, 0.56), 0 0 0 1px rgba(255, 255, 255, 0.55);
    transform: rotate(-0.9deg);
    z-index: 14;
  }
  .notes-sheet::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 28px;
    background-image: radial-gradient(rgba(14, 42, 58, 0.045) 1px, transparent 1px);
    background-size: 24px 24px;
    pointer-events: none;
  }

  .notes-nav {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 14px;
    border-bottom: 1.5px solid #efe9da;
    margin-bottom: 20px;
  }
  .notes-back {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #d48900;
    font-size: 22px;
    font-weight: 700;
  }
  .notes-tools {
    color: #d48900;
    font-size: 18px;
    font-weight: 600;
  }

  /* Highlighted + Clean Below-Vowel Marker Underline (Zero Thai vowel clash!) */
  .notes-title-wrap {
    position: relative;
    margin-bottom: 24px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .hl-line {
    display: inline-block;
    font-size: 56px;
    font-weight: 900;
    color: #0e2230;
    line-height: 1.15;
    padding: 4px 18px 10px;
    border-radius: 10px;
    letter-spacing: -0.015em;
  }
  .hl-mint {
    background: #d2f3e6;
    box-shadow: inset 0 -5px 0 #0c8a66;
  }
  .hl-amber {
    background: #ffe69c;
    box-shadow: inset 0 -5px 0 #cc8000;
  }

  .note-items {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .note-row {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding-bottom: 18px;
    border-bottom: 1.5px dashed #e6dfd0;
  }
  .note-row:last-child {
    border-bottom: none;
    padding-bottom: 6px;
  }
  .note-check {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    flex-shrink: 0;
    margin-top: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .chk-amber { background: #e8a13d; }
  .chk-emerald { background: #0fa47a; }
  .chk-navy { background: #2c4c60; }

  .note-body {
    flex: 1;
    min-width: 0;
  }
  .note-head-line {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }
  .note-who {
    font-size: 27px;
    font-weight: 800;
    color: #0e2431;
    line-height: 1.25;
  }
  .note-who span.accent-tag {
    font-size: 18px;
    font-weight: 700;
    color: #0a7a5b;
    background: #e3f7ef;
    padding: 2px 9px;
    border-radius: 7px;
    margin-left: 6px;
    vertical-align: middle;
  }
  .note-price-wrap {
    display: inline-flex;
    align-items: baseline;
    gap: 10px;
    flex-shrink: 0;
  }
  .note-old {
    font-size: 21px;
    color: #82939d;
    text-decoration: line-through;
  }
  .price-circled {
    position: relative;
    display: inline-block;
    padding: 0 6px;
  }
  .note-price {
    font-size: 40px;
    font-weight: 700;
    color: #0e2431;
    line-height: 1;
  }
  .note-price.emerald { color: #097c5b; }
  .note-price.amber { color: #a85f00; }

  /* Hand-drawn SVG marker oval strictly framing ~฿298 only */
  .marker-oval {
    position: absolute;
    left: -14px;
    top: -12px;
    width: calc(100% + 28px);
    height: calc(100% + 24px);
    pointer-events: none;
  }

  .note-desc {
    margin-top: 7px;
    font-size: 20px;
    line-height: 1.48;
    color: #364e5c;
    font-weight: 500;
  }
  .note-code {
    display: inline-block;
    background: #102838;
    color: #ffd166;
    font-size: 17px;
    font-weight: 600;
    padding: 1px 8px;
    border-radius: 6px;
  }
  .note-code-light {
    display: inline-block;
    background: #f2ece0;
    border: 1px solid #d5cab6;
    color: #0e2431;
    font-size: 16.5px;
    font-weight: 600;
    padding: 1px 7px;
    border-radius: 6px;
  }

  .notes-bottom-bar {
    position: relative;
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1.5px solid #efe9da;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #b78529;
    font-size: 16px;
    font-weight: 600;
  }

  /* Overlapping Frosted-Glass Quick Decision Card overlapping bottom-right of Notes! */
  .glass-proof {
    position: absolute;
    right: 64px;
    top: 842px;
    width: 486px;
    background: rgba(10, 34, 48, 0.92);
    backdrop-filter: blur(16px);
    border: 2px solid rgba(78, 242, 190, 0.68);
    border-radius: 22px;
    padding: 20px 24px;
    box-shadow: 0 24px 48px rgba(3, 10, 18, 0.58);
    transform: rotate(1.7deg);
    z-index: 20;
    color: #ffffff;
  }
  .glass-title {
    font-size: 19px;
    font-weight: 800;
    color: #ffd166;
    margin-bottom: 9px;
    letter-spacing: 0.02em;
  }
  .glass-lines {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 20px;
    font-weight: 700;
    line-height: 1.34;
  }
  .glass-lines b {
    color: #4ef2be;
  }

  .guide-arrows {
    position: absolute;
    inset: 0;
    width: 1080px;
    height: 1350px;
    pointer-events: none;
    z-index: 22;
  }

  .guide-footer {
    position: absolute;
    left: 64px;
    right: 64px;
    top: 1104px;
    height: 46px;
    background: rgba(10, 26, 38, 0.80);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 14px;
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 22;
  }
  .gf-url {
    font-size: 19px;
    font-weight: 700;
    color: #4ef2be;
  }
  .gf-note {
    font-size: 16px;
    color: #dce9f0;
    font-weight: 500;
  }
</style>
</head>
<body>
<div class="canvas">
  <img class="bokeh-bg" src="${bgUri}" alt="">
  <div class="grain"></div>

  <header class="top-strip" data-safe-check="top-strip">
    <div class="brand-pill">
      <img src="${avatarUri}" alt="">
      <span>ซิมไปไหน · SimPaiNai</span>
    </div>
    <div class="save-kicker">📌 โพยเซฟก่อนบินญี่ปุ่น</div>
  </header>

  <div class="tape-strip"></div>

  <main class="notes-sheet" data-safe-check="notes-sheet">
    <div class="notes-nav">
      <div class="notes-back">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M15 5L8 12L15 19" stroke="#d48900" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>โน้ตทริปญี่ปุ่น</span>
      </div>
      <div class="notes-tools mono">JAPAN · 7 DAYS</div>
    </div>

    <div class="notes-title-wrap">
      <div class="hl-line hl-mint">บินญี่ปุ่น 7 วัน</div>
      <div class="hl-line hl-amber">ใช้เน็ตแบบไหนคุ้มสุด?</div>
    </div>

    <div class="note-items">
      <!-- Item 1: Vacay (balanced 2-line copy, zero orphan!) -->
      <div class="note-row">
        <div class="note-check chk-amber">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5L9.8 17.2L19 7.8" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="note-body">
          <div class="note-head-line">
            <div class="note-who">Vacay eSIM ญี่ปุ่น <span class="accent-tag" style="background:#fff1cc;color:#8c5300;">โอน PromptPay</span></div>
            <div class="note-price-wrap">
              <span style="font-size:18px;font-weight:800;color:#627580;">เริ่ม</span>
              <span class="note-price amber mono">฿69</span>
            </div>
          </div>
          <div class="note-desc">
            ไม่ต้องใช้บัตรเครดิต · โค้ด 1–31 ธ.ค. <span class="note-code-light mono">12DECAFF</span> ลด 12% (ขั้นต่ำ ฿199)<br>ใช้คู่โค้ด <span class="note-code-light mono">THAF-TIWE</span> ลดเพิ่มอีก 5%
          </div>
        </div>
      </div>

      <!-- Item 2: Airalo (hand-drawn oval cleanly around ~฿298 only!) -->
      <div class="note-row">
        <div class="note-check chk-emerald">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5L9.8 17.2L19 7.8" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="note-body">
          <div class="note-head-line">
            <div class="note-who">Airalo eSIM <span class="accent-tag">5GB / 7 วัน</span></div>
            <div class="note-price-wrap">
              <span class="note-old mono">฿350</span>
              <span class="price-circled">
                <span class="note-price emerald mono">~฿298</span>
                <svg class="marker-oval" viewBox="0 0 180 74" preserveAspectRatio="none" fill="none">
                  <path d="M16 42 C10 12, 162 6, 170 36 C178 65, 22 68, 10 44" stroke="#0fa47a" stroke-width="3.6" stroke-linecap="round"/>
                </svg>
              </span>
            </div>
          </div>
          <div class="note-desc">
            โค้ดลูกค้าใหม่ <span class="note-code mono">NEWTOAIRALO15</span> ลด 15% · จ่ายผ่านบัตร (5GB พอดีทริป 7 วัน)
          </div>
        </div>
      </div>

      <!-- Item 3: Thai Carrier -->
      <div class="note-row">
        <div class="note-check chk-navy">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5L9.8 17.2L19 7.8" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="note-body">
          <div class="note-head-line">
            <div class="note-who">ซิมค่ายไทย <span class="accent-tag" style="background:#e9eff2;color:#2c4c60;">6GB / 8–10 วัน</span></div>
            <div class="note-price-wrap">
              <span class="note-price mono">฿399</span>
            </div>
          </div>
          <div class="note-desc">
            AIS SIM2Fly / True GO · ใช้ครบโควตาแล้วยังไหลช้าต่อได้ 128 Kbps
          </div>
        </div>
      </div>
    </div>

    <div class="notes-bottom-bar">
      <span>เช็กราคาล่าสุดก่อนบิน · simpainai.isamare.app</span>
    </div>
  </main>

  <!-- Overlapping Frosted-Glass Summary Card breaking out of bottom-right of Notes -->
  <aside class="glass-proof" data-safe-check="glass-proof">
    <div class="glass-title">⚡ สรุปเลือกไวใน 3 วินาที</div>
    <div class="glass-lines">
      <div>• ไม่มีบัตรเครดิต → <b>Vacay (PromptPay)</b></div>
      <div>• 5GB คุ้มสุด 7 วัน → <b>Airalo (~฿298)</b></div>
      <div>• เผื่อวันเกิน/กันดับ → <b>ค่ายไทย (฿399)</b></div>
    </div>
  </aside>

  <svg class="guide-arrows" viewBox="0 0 1080 1350" fill="none">
    <path d="M976 624 C1018 686, 1020 762, 982 832" stroke="#ffd166" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="11 10"/>
    <path d="M971 816 L981 836 L997 823" stroke="#ffd166" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>

  <footer class="guide-footer" data-safe-check="guide-footer">
    <span class="gf-url mono">simpainai.isamare.app</span>
    <span class="gf-note">มีลิงก์ Affiliate · เช็กราคาล่าสุดก่อนซื้อ</span>
  </footer>
</div>
</body>
</html>`;
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });

  const avatarUri = getBrandAvatar();
  const bgMaster1 = toDataUri(join(SRC_DIR, 'bg-master1-hand-phone.jpg'));
  const bgMaster2 = toDataUri(join(SRC_DIR, 'bg-master2-japan-sunlit.jpg'));
  const bgMaster3 = toDataUri(join(SRC_DIR, 'bg-master3-tokyo-bokeh.jpg'));

  const jobs = [
    {
      file: 'master-1-hand-phone-pov.png',
      html: buildMaster1HandPhonePov({ bgUri: bgMaster1, avatarUri }),
    },
    {
      file: 'master-2-sim-tag-editorial.png',
      html: buildMaster2SimTagEditorial({ bgUri: bgMaster2, avatarUri }),
    },
    {
      file: 'master-3-native-travel-guide.png',
      html: buildMaster3NativeTravelGuide({ bgUri: bgMaster3, avatarUri }),
    },
  ];

  const { chromium } = require(DEFAULT_PLAYWRIGHT_PATH);
  const browser = await chromium.launch({ headless: true });
  let failed = false;

  try {
    const context = await browser.newContext({
      viewport: { width: 1080, height: 1350 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    for (const job of jobs) {
      await page.setContent(job.html, { waitUntil: 'networkidle' });
      const audit = await page.evaluate(async () => {
        await document.fonts.ready;
        const loaded = [...document.fonts]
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
        const minTop = checked.reduce((a, c) => Math.min(a, c.top), 9999);
        const maxBottom = checked.reduce((a, c) => Math.max(a, c.bottom), 0);
        const minLeft = checked.reduce((a, c) => Math.min(a, c.left), 9999);
        const maxRight = checked.reduce((a, c) => Math.max(a, c.right), 0);
        return { fonts: [...new Set(loaded)], checked, minTop, maxBottom, minLeft, maxRight };
      });

      const dest = join(OUT_DIR, job.file);
      await page.screenshot({ path: dest, type: 'png', fullPage: false });

      const passY = audit.minTop >= 60 && audit.maxBottom <= 1160;
      const passX = audit.minLeft >= 54 && audit.maxRight <= 1026;
      const status = passY && passX ? 'PASS' : 'FAIL';
      if (status !== 'PASS') failed = true;

      console.log(
        `Rendered ${job.file} | ${status} | y=${audit.minTop}..${audit.maxBottom} (60..1160) | x=${audit.minLeft}..${audit.maxRight} (54..1026) | fonts=${audit.fonts.join(', ')}`
      );
      for (const c of audit.checked) {
        const cPass = c.top >= 60 && c.bottom <= 1160 && c.left >= 54 && c.right <= 1026;
        console.log(
          `   - ${c.name}: y=${c.top}..${c.bottom} x=${c.left}..${c.right} ${cPass ? 'OK' : 'OUT_OF_BOUNDS'}`
        );
      }
    }
  } finally {
    await browser.close();
  }

  if (failed) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
