#!/usr/bin/env node
/**
 * Pack K — Angle K: "สั่งอาหารที่จีน ต้องซื้อซิมที่มีเบอร์จีน (+86) ไหม?"
 * Style: Style B — Boarding Pass (Unslop Editorial Craft: LINE Seed Sans TH + IBM Plex Mono)
 * Source of truth:
 *   - docs/idea-backlog.md (29 Nov scan: Shanghai Gov official payment & delivery guides + 23 Nov TikTok comment)
 *   - src/content/blog/esim-china.md (verified 24 Nov 2026)
 * Format: 4:5 (1080x1350) — Strict Real-Device iPhone 15 Pro Max Safe Zone
 *   - ALL critical text, cards, codes & URLs inside y = 60..1160, x = 56..1024
 *   - Bottom 190px (y = 1160..1350) clean background only, ZERO fake buttons, ZERO overclaims
 * Output: assets/carousels/angle-k-china-food-number/slide-01.png .. slide-04.png
 */
import { createRequire } from 'node:module';
import { mkdirSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  PROJECT_ROOT,
  DEFAULT_PLAYWRIGHT_PATH,
  toDataUri,
  getBrandAvatar,
} from './lib/carousel-kit.mjs';

const require = createRequire(import.meta.url);
const OUT_DIR = join(PROJECT_ROOT, 'assets/carousels/angle-k-china-food-number');

function buildFontsHead() {
  const fontDir = join(PROJECT_ROOT, 'assets/brand/fonts/line-seed-sans-th');
  const rgPath = join(fontDir, 'LINESeedSansTH_W_Rg.woff2');
  const bdPath = join(fontDir, 'LINESeedSansTH_W_Bd.woff2');

  let localFace = '';
  if (existsSync(rgPath) && existsSync(bdPath)) {
    const lsRg = `data:font/woff2;base64,${readFileSync(rgPath).toString('base64')}`;
    const lsBd = `data:font/woff2;base64,${readFileSync(bdPath).toString('base64')}`;
    localFace = `<style>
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
    </style>`;
  }

  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans+Thai:wght@400;600;700&display=swap" rel="stylesheet">
${localFace}`;
}

const FONTS_HEAD = buildFontsHead();

const SHARED_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1080px;
    height: 1350px;
    overflow: hidden;
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
    font-variant-numeric: tabular-nums;
  }
  .canvas {
    position: relative;
    width: 1080px;
    height: 1350px;
    overflow: hidden;
    background: #f6f3ec;
    color: #18232b;
  }
  /* Quiet top bar — editorial Boarding Pass header without pill bloat */
  .topbar {
    position: absolute;
    top: 62px;
    left: 60px;
    right: 60px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid rgba(14, 42, 58, 0.12);
    padding-bottom: 12px;
  }
  .brand-lockup {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }
  .brand-lockup img {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    object-fit: cover;
    border: 1px solid rgba(14, 42, 58, 0.18);
  }
  .brand-name {
    font-size: 19px;
    font-weight: 700;
    color: #0e2a3a;
    letter-spacing: -0.01em;
  }
  .brand-dot {
    color: rgba(14, 42, 58, 0.32);
    margin: 0 2px;
  }
  .brand-sub {
    font-family: "IBM Plex Mono", monospace;
    font-size: 14px;
    font-weight: 500;
    color: #5d6e78;
  }
  .pass-code {
    font-family: "IBM Plex Mono", monospace;
    font-size: 15px;
    font-weight: 600;
    color: #0e2a3a;
    letter-spacing: 0.06em;
  }

  /* Main Boarding Pass Ticket Container */
  .ticket {
    position: absolute;
    top: 124px;
    left: 60px;
    right: 60px;
    background: #fffdf9;
    border: 1px solid rgba(14, 42, 58, 0.14);
    border-radius: 20px;
    box-shadow: 0 12px 32px rgba(14, 42, 58, 0.06);
    overflow: hidden;
  }

  /* Aviation Navy route strip */
  .bp-strip {
    background: #0e2a3a;
    color: #f7f4ee;
    padding: 18px 28px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .bp-route {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .bp-iata {
    font-family: "IBM Plex Mono", monospace;
    font-size: 26px;
    font-weight: 600;
    line-height: 1;
    letter-spacing: 0.02em;
    color: #ffffff;
  }
  .bp-city {
    font-size: 13px;
    font-weight: 400;
    color: rgba(247, 244, 238, 0.68);
    margin-top: 4px;
  }
  .bp-arrow {
    font-family: "IBM Plex Mono", monospace;
    font-size: 16px;
    color: #5ee2b6;
    letter-spacing: 0.08em;
  }
  .bp-meta {
    display: flex;
    gap: 20px;
    text-align: right;
  }
  .bp-meta-item .k {
    font-family: "IBM Plex Mono", monospace;
    font-size: 11px;
    color: rgba(247, 244, 238, 0.56);
    letter-spacing: 0.06em;
  }
  .bp-meta-item .v {
    font-size: 16px;
    font-weight: 700;
    color: #ffffff;
    margin-top: 2px;
  }
  .bp-meta-item .v.accent {
    color: #ffd166;
  }

  /* Subtle perforated tear divider */
  .perforation {
    position: relative;
    height: 1px;
    border-top: 1.5px dashed rgba(14, 42, 58, 0.16);
    margin: 0 28px;
  }

  .keycap {
    display: inline-block;
    font-family: "IBM Plex Mono", monospace;
    font-size: 15px;
    font-weight: 600;
    color: #0e2a3a;
    background: #f2efe8;
    border: 1px solid rgba(14, 42, 58, 0.22);
    border-bottom-width: 2px;
    border-radius: 6px;
    padding: 2px 9px;
    letter-spacing: 0.02em;
    vertical-align: baseline;
  }
  .keycap.em {
    color: #095c42;
    background: #e9f7f1;
    border-color: rgba(13, 122, 88, 0.34);
  }

  .safe-footer {
    position: absolute;
    left: 60px;
    right: 60px;
    top: 1126px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 17px;
    font-weight: 700;
    color: #0d7a58;
  }
  .safe-footer .dom {
    font-family: "IBM Plex Mono", monospace;
    font-size: 14px;
    font-weight: 500;
    color: #5c6d77;
  }
`;

function topbarHtml(avatar, passLabel) {
  return `<header class="topbar" data-safe-check="topbar">
    <div class="brand-lockup">
      <img src="${avatar}" alt="">
      <span class="brand-name">ซิมไปไหน</span>
      <span class="brand-dot">·</span>
      <span class="brand-sub">SIMPAINAI CHINA BRIEF</span>
    </div>
    <div class="pass-code">${passLabel}</div>
  </header>`;
}

// ============================================================================
// SLIDE 01: BOARDING PASS COVER (BKK -> PVG / PEK)
// ============================================================================
function buildSlide01({ avatar, piTua, simPok }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .bp-main {
    padding: 34px 32px 28px;
  }
  .eyebrow {
    font-family: "IBM Plex Mono", monospace;
    font-size: 14px;
    font-weight: 600;
    color: #0d7a58;
    letter-spacing: 0.08em;
    margin-bottom: 14px;
  }
  .headline {
    font-size: 52px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.18;
    letter-spacing: -0.02em;
    margin-bottom: 14px;
  }
  .headline .accent {
    color: #0d7a58;
  }
  .subhead {
    font-size: 22px;
    font-weight: 400;
    color: #465761;
    line-height: 1.48;
    margin-bottom: 30px;
  }

  .split-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  .split-card {
    background: #f7f4ee;
    border: 1px solid rgba(14, 42, 58, 0.12);
    border-radius: 14px;
    padding: 20px 22px;
  }
  .split-card.primary {
    background: #eff8f4;
    border-color: rgba(13, 122, 88, 0.30);
  }
  .sc-num {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px;
    font-weight: 600;
    color: #5c6d77;
    margin-bottom: 8px;
  }
  .split-card.primary .sc-num {
    color: #0d7a58;
  }
  .sc-title {
    font-size: 22px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.3;
    margin-bottom: 8px;
  }
  .sc-desc {
    font-size: 17px;
    font-weight: 400;
    color: #465761;
    line-height: 1.48;
  }
  .sc-verdict {
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid rgba(14, 42, 58, 0.10);
    font-size: 17px;
    font-weight: 700;
    color: #0e2a3a;
  }
  .split-card.primary .sc-verdict {
    color: #0d7a58;
  }

  .stub-area {
    padding: 22px 32px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    background: #fcfaf5;
  }
  .stub-copy {
    flex: 1;
  }
  .stub-label {
    font-family: "IBM Plex Mono", monospace;
    font-size: 12px;
    font-weight: 600;
    color: #6b7b85;
    letter-spacing: 0.08em;
    margin-bottom: 6px;
  }
  .stub-text {
    font-size: 20px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.38;
  }
  .stub-sub {
    font-size: 16px;
    font-weight: 400;
    color: #566770;
    margin-top: 4px;
  }
  .cameo-duo {
    display: flex;
    align-items: flex-end;
    gap: 2px;
    flex-shrink: 0;
  }
  .cameo-pi {
    width: 112px;
    height: auto;
    filter: drop-shadow(0 6px 10px rgba(14, 42, 58, 0.14));
  }
  .cameo-cat {
    width: 92px;
    height: auto;
    filter: drop-shadow(0 6px 10px rgba(14, 42, 58, 0.14));
  }
</style>
</head>
<body>
  <div class="canvas">
    ${topbarHtml(avatar, 'PASS 01 / 04')}

    <section class="ticket" data-safe-check="ticket">
      <div class="bp-strip">
        <div class="bp-route">
          <div>
            <div class="bp-iata">BKK</div>
            <div class="bp-city">กรุงเทพฯ</div>
          </div>
          <div class="bp-arrow">━━ ✈ ━━</div>
          <div>
            <div class="bp-iata">PVG / PEK</div>
            <div class="bp-city">เซี่ยงไฮ้ · ปักกิ่ง · กวางโจว</div>
          </div>
        </div>
        <div class="bp-meta">
          <div class="bp-meta-item">
            <div class="k">TOPIC</div>
            <div class="v accent">+86 OR DATA</div>
          </div>
          <div class="bp-meta-item">
            <div class="k">CHECKED</div>
            <div class="v">NOV 2026</div>
          </div>
        </div>
      </div>

      <div class="bp-main">
        <div class="eyebrow">PRE-FLIGHT SIM DECISION · เช็กก่อนซื้อซิมจีน</div>
        <h1 class="headline">สั่งอาหารที่จีน<br>ต้องซื้อซิมที่มี<span class="accent">เบอร์จีน (+86)</span> ไหม?</h1>
        <p class="subhead">หลายคนสับสนระหว่าง “สแกนจ่ายหน้าร้าน” กับ “สั่งเดลิเวอรี” จนเกือบจ่ายแพงเกินจำเป็น — สรุปเส้นแบ่งชัด ๆ ให้ใน 4 ใบนี้ครับ</p>

        <div class="split-grid">
          <div class="split-card primary">
            <div class="sc-num">CASE 01 · ทริปทั่วไป</div>
            <div class="sc-title">สแกนจ่ายหน้าร้าน + แผนที่ + LINE</div>
            <div class="sc-desc">สมัคร Alipay ด้วยเบอร์ไทยได้ตั้งแต่ก่อนบิน ไม่ต้องใช้เบอร์ท้องถิ่น</div>
            <div class="sc-verdict">→ eSIM เน็ตล้วนเอาอยู่</div>
          </div>
          <div class="split-card">
            <div class="sc-num">CASE 02 · สายเดลิเวอรี / แอปจีน</div>
            <div class="sc-title">สั่ง Meituan / รับรหัสยืนยัน</div>
            <div class="sc-desc">แอปต้องรับรหัส และไรเดอร์อาจต้องโทรเข้าเบอร์ติดต่อ</div>
            <div class="sc-verdict">→ เช็กซิมมีเบอร์ +86 จริง</div>
          </div>
        </div>
      </div>

      <div class="perforation"></div>

      <div class="stub-area">
        <div class="stub-copy">
          <div class="stub-label">BOARDING NOTE · ปัดขวาดูรายละเอียด</div>
          <div class="stub-text">ใบ 2 แยก Alipay vs Meituan · ใบ 3 เช็กลิสต์กันพลาด · ใบ 4 เทียบราคาจริง</div>
          <div class="stub-sub">อ้างอิงคู่มือทางการเมืองเซี่ยงไฮ้และข้อมูลแพ็ก eSIM ล่าสุด</div>
        </div>
        <div class="cameo-duo">
          <img class="cameo-pi" src="${piTua}" alt="">
          <img class="cameo-cat" src="${simPok}" alt="">
        </div>
      </div>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span>ปัดขวาดูวิธีแยก 2 กรณีให้ชัดก่อนจ่ายเงิน →</span>
      <span class="dom">esim.whytobe.com/blog/esim-china/</span>
    </footer>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 02: DECISION MATRIX — ALIPAY vs MEITUAN (+86)
// ============================================================================
function buildSlide02({ avatar }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .section-head {
    padding: 26px 32px 20px;
    border-bottom: 1px solid rgba(14, 42, 58, 0.10);
  }
  .sh-kicker {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px;
    font-weight: 600;
    color: #0d7a58;
    letter-spacing: 0.08em;
    margin-bottom: 8px;
  }
  .sh-title {
    font-size: 36px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.2;
    letter-spacing: -0.015em;
  }
  .sh-sub {
    font-size: 18px;
    color: #556771;
    margin-top: 6px;
  }

  .case-list {
    padding: 18px 32px 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .ui-strip {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-bottom: 2px;
  }
  .mini-phone {
    background: #ffffff;
    border: 1px solid rgba(14, 42, 58, 0.16);
    border-radius: 12px;
    padding: 12px 16px;
    display: flex;
    flex-direction: column;
    gap: 7px;
  }
  .mini-phone.ok {
    border-color: rgba(13, 122, 88, 0.34);
  }
  .mp-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: "IBM Plex Mono", monospace;
    font-size: 12px;
    font-weight: 600;
    color: #5c6d77;
  }
  .mini-phone.ok .mp-bar .mp-status { color: #0d7a58; }
  .mini-phone:not(.ok) .mp-bar .mp-status { color: #9a5d00; }
  .mp-field {
    background: #f5f3ed;
    border: 1px solid rgba(14, 42, 58, 0.10);
    border-radius: 8px;
    padding: 7px 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 15.5px;
    color: #0e2a3a;
  }
  .mp-field code {
    font-family: "IBM Plex Mono", monospace;
    font-size: 14px;
    font-weight: 600;
    color: #0d7a58;
  }
  .mini-phone:not(.ok) .mp-field code { color: #9a5d00; }
  .case-block {
    border: 1px solid rgba(14, 42, 58, 0.12);
    border-radius: 16px;
    padding: 18px 22px;
    background: #f8f6f0;
  }
  .case-block.rec {
    background: #eff8f4;
    border-color: rgba(13, 122, 88, 0.32);
  }
  .cb-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
    padding-bottom: 10px;
    border-bottom: 1px solid rgba(14, 42, 58, 0.09);
  }
  .cb-tag {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px;
    font-weight: 600;
    color: #5c6d77;
  }
  .case-block.rec .cb-tag {
    color: #0d7a58;
  }
  .cb-title {
    font-size: 24px;
    font-weight: 700;
    color: #0e2a3a;
  }
  .cb-points {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .cb-points li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    font-size: 19px;
    line-height: 1.46;
    color: #253640;
  }
  .cb-bullet {
    font-family: "IBM Plex Mono", monospace;
    font-size: 15px;
    font-weight: 600;
    color: #0d7a58;
    flex-shrink: 0;
    margin-top: 2px;
  }
  .case-block:not(.rec) .cb-bullet {
    color: #9a5d00;
  }
  .cb-points b {
    font-weight: 700;
    color: #0e2a3a;
  }

  .caveat-bar {
    margin: 0 32px 26px;
    padding: 16px 20px;
    background: #fbf5e8;
    border-left: 3px solid #c98216;
    border-radius: 8px;
    font-size: 17px;
    line-height: 1.48;
    color: #4a3512;
  }
  .caveat-bar b {
    color: #0e2a3a;
  }
</style>
</head>
<body>
  <div class="canvas">
    ${topbarHtml(avatar, 'PASS 02 / 04')}

    <section class="ticket" data-safe-check="ticket">
      <div class="bp-strip">
        <div class="bp-route">
          <div>
            <div class="bp-iata">DECISION</div>
            <div class="bp-city">แยกตามพฤติกรรมการสั่งอาหาร</div>
          </div>
        </div>
        <div class="bp-meta">
          <div class="bp-meta-item">
            <div class="k">SOURCE</div>
            <div class="v">SHANGHAI GOV GUIDE</div>
          </div>
        </div>
      </div>

      <div class="section-head">
        <div class="sh-kicker">ALIPAY vs MEITUAN · ข้อเท็จจริงที่ควรรู้</div>
        <h1 class="sh-title">แบบไหนใช้ eSIM เน็ตล้วนได้ แบบไหนต้องหา +86?</h1>
        <p class="sh-sub">เช็กแอปที่จะใช้จริงในทริป จะได้ไม่เสียเงินเกินจำเป็นและไม่สะดุดหน้างาน</p>
      </div>

      <div class="case-list">
        <div class="ui-strip">
          <div class="mini-phone ok">
            <div class="mp-bar"><span>ALIPAY · SIGN UP</span><span class="mp-status">เบอร์ไทย +66 ใช้ได้</span></div>
            <div class="mp-field"><span>Region: <b>Thailand</b></span><code>+66 •••</code></div>
          </div>
          <div class="mini-phone">
            <div class="mp-bar"><span>MEITUAN · DELIVERY</span><span class="mp-status">ขอรหัสยืนยัน / เบอร์ติดต่อ</span></div>
            <div class="mp-field"><span>SMS / Rider Call</span><code>CHECK +86</code></div>
          </div>
        </div>

        <div class="case-block rec">
          <div class="cb-top">
            <div class="cb-title">1. สแกนจ่ายหน้าร้าน · คาเฟ่ · แผนที่ · LINE</div>
            <div class="cb-tag">DATA-ONLY eSIM</div>
          </div>
          <ul class="cb-points">
            <li><span class="cb-bullet">01</span><span>คู่มือทางการเมืองเซี่ยงไฮ้ระบุว่า <b>สมัคร Alipay ด้วยเบอร์ต่างประเทศ (เบอร์ไทย) ได้</b> และผูกบัตรไทยจ่ายหน้าร้านได้เลย</span></li>
            <li><span class="cb-bullet">02</span><span>ใช้ Travel eSIM ที่ออกเกตเวย์นอกจีน ช่วยให้เปิด <b>LINE, Google Maps, IG</b> ได้ตามปกติโดยไม่ต้องลง VPN เพิ่ม</span></li>
            <li><span class="cb-bullet">03</span><span>เหมาะกับนักท่องเที่ยวส่วนใหญ่ที่กินที่ร้าน ไม่จำเป็นต้องจ่ายแพงเพิ่มเพื่อเอาเบอร์จีน</span></li>
          </ul>
        </div>

        <div class="case-block">
          <div class="cb-top">
            <div class="cb-title">2. สั่งเดลิเวอรี Meituan · แอปที่บังคับรับรหัสจีน</div>
            <div class="cb-tag">CHECK +86 NUMBER</div>
          </div>
          <ul class="cb-points">
            <li><span class="cb-bullet">!</span><span><b>Meituan ต้องใช้เบอร์รับรหัสยืนยัน</b> และบริการส่งอาหารอาจต้องให้เบอร์ติดต่อสำหรับไรเดอร์หรือตู้รับอาหาร</span></li>
            <li><span class="cb-bullet">!</span><span>คู่มือทางการที่ตรวจได้ <b>ยังไม่ยืนยันว่าเบอร์ไทยใช้ผ่านได้ครบทุกขั้นตอนใน Meituan</b> หรือระบบสั่งโต๊ะบางร้าน</span></li>
            <li><span class="cb-bullet">!</span><span>หากจำเป็นต้องสั่งเดลิเวอรี/รับ SMS จีน ให้เลือกร้านที่ยืนยันชัดเจนว่าซิมมี <b>เบอร์ +86 โทรและรับ SMS ได้จริง</b></span></li>
          </ul>
        </div>
      </div>

      <div class="caveat-bar">
        <b>ทริคเตรียมตัว:</b> สมัครและผูกบัตรใน Alipay ด้วยเบอร์ไทยให้เรียบร้อยตั้งแต่อยู่ไทย เพื่อยืนยันรหัส OTP ได้สะดวกก่อนเดินทาง
      </div>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span>ปัดขวาดู 3 จุดเช็กลิสต์กันพลาดหน้างานในจีน →</span>
      <span class="dom">esim.whytobe.com/blog/esim-china/</span>
    </footer>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 03: 3-POINT CHINA PRE-FLIGHT CHECKLIST
// ============================================================================
function buildSlide03({ avatar }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .section-head {
    padding: 26px 32px 20px;
    border-bottom: 1px solid rgba(14, 42, 58, 0.10);
  }
  .sh-kicker {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px;
    font-weight: 600;
    color: #0d7a58;
    letter-spacing: 0.08em;
    margin-bottom: 8px;
  }
  .sh-title {
    font-size: 36px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.2;
    letter-spacing: -0.015em;
  }
  .sh-sub {
    font-size: 18px;
    color: #556771;
    margin-top: 6px;
  }

  .steps {
    padding: 12px 32px 14px;
  }
  .step-row {
    display: flex;
    align-items: flex-start;
    gap: 22px;
    padding: 20px 0;
    border-bottom: 1px solid rgba(14, 42, 58, 0.10);
  }
  .step-row:last-child {
    border-bottom: none;
  }
  .step-num {
    width: 46px;
    height: 46px;
    border-radius: 10px;
    background: #0e2a3a;
    color: #ffffff;
    font-family: "IBM Plex Mono", monospace;
    font-size: 18px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 2px;
  }
  .step-num.em {
    background: #0d7a58;
  }
  .step-body {
    flex: 1;
  }
  .step-title {
    font-size: 25px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.3;
    margin-bottom: 8px;
  }
  .step-desc {
    font-size: 19px;
    font-weight: 400;
    color: #3a4c56;
    line-height: 1.54;
  }
  .step-desc b {
    font-weight: 700;
    color: #0e2a3a;
  }
  .ios-switches {
    margin-top: 12px;
    background: #ffffff;
    border: 1px solid rgba(14, 42, 58, 0.14);
    border-radius: 12px;
    padding: 10px 16px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
  .sw-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 14.5px;
    color: #253640;
    padding-right: 10px;
    border-right: 1px solid rgba(14, 42, 58, 0.08);
  }
  .sw-item:last-child { border-right: none; padding-right: 0; }
  .sw-label b { display: block; font-size: 15px; color: #0e2a3a; line-height: 1.2; }
  .sw-label span { font-family: "IBM Plex Mono", monospace; font-size: 11.5px; color: #5c6d77; }
  .toggle {
    width: 38px;
    height: 22px;
    border-radius: 999px;
    background: #cfd7dc;
    position: relative;
    flex-shrink: 0;
  }
  .toggle::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 1px 3px rgba(0,0,0,0.18);
  }
  .toggle.on { background: #0d7a58; }
  .toggle.on::after { left: 19px; }

  .cross-note {
    margin: 6px 32px 24px;
    padding: 16px 22px;
    background: #f4f1ea;
    border: 1px solid rgba(14, 42, 58, 0.12);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .cn-left {
    font-size: 17.5px;
    line-height: 1.45;
    color: #253640;
  }
  .cn-left b {
    color: #0e2a3a;
  }
  .cn-tag {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px;
    font-weight: 600;
    color: #0e2a3a;
    white-space: nowrap;
  }
</style>
</head>
<body>
  <div class="canvas">
    ${topbarHtml(avatar, 'PASS 03 / 04')}

    <section class="ticket" data-safe-check="ticket">
      <div class="bp-strip">
        <div class="bp-route">
          <div>
            <div class="bp-iata">CHECKLIST</div>
            <div class="bp-city">ตั้งค่าก่อนขึ้นเครื่องจากไทย</div>
          </div>
        </div>
        <div class="bp-meta">
          <div class="bp-meta-item">
            <div class="k">ITEMS</div>
            <div class="v accent">3 CRITICAL STEPS</div>
          </div>
        </div>
      </div>

      <div class="section-head">
        <div class="sh-kicker">PRE-FLIGHT SETUP · กันพลาดหน้างานในจีน</div>
        <h1 class="sh-title">3 จุดที่ต้องทำก่อนบิน (พลาดแล้วแก้ยากที่สนามบิน)</h1>
        <p class="sh-sub">เซฟเก็บไว้เช็กทีละข้อก่อนขึ้นเครื่อง เพื่อให้ทั้งเน็ตและ OTP พร้อมใช้ทันที</p>
      </div>

      <div class="steps">
        <div class="step-row">
          <div class="step-num em">01</div>
          <div class="step-body">
            <div class="step-title">เช็กเครื่อง <span class="keycap">*#06#</span> และติดตั้ง eSIM ให้เสร็จจากไทย</div>
            <div class="step-desc">ต้องเห็นเลข <b>EID</b> ในเครื่อง (iPhone ศูนย์จีน/ฮ่องกงรุ่น 2 ซิมกายภาพไม่รองรับ eSIM) และติดตั้งผ่าน Wi-Fi บ้านก่อนบิน ห้ามรอไปโหลดที่จีนเพราะเซิร์ฟเวอร์ดาวน์โหลดบางส่วนอาจเข้าไม่ได้</div>
          </div>
        </div>

        <div class="step-row">
          <div class="step-num">02</div>
          <div class="step-body">
            <div class="step-title">ระวังกับดัก Wi-Fi โรงแรมและร้านกาแฟในจีน</div>
            <div class="step-desc">ทันทีที่ต่อ Wi-Fi ท้องถิ่นในจีน แอป <b>LINE, Google Maps, Gmail</b> จะค้างเพราะติด Great Firewall ให้ปิด Wi-Fi แล้วสลับกลับมาใช้เน็ตจากสาย eSIM แทน</div>
          </div>
        </div>

        <div class="step-row">
          <div class="step-num">03</div>
          <div class="step-body">
            <div class="step-title">ตั้ง 2 ซิมให้รับ SMS / OTP ธนาคารโดยไม่โดนค่าโรมมิ่ง</div>
            <div class="step-desc">สำหรับเครื่องที่รองรับ 2 ซิมพร้อมกัน เปิดสายซิมไทยไว้รับ SMS แต่ <b>ปิด Data Roaming ของซิมไทย</b> และ <b>ปิดการสลับสายเน็ตอัตโนมัติ</b> โดยตั้ง Cellular Data เป็นสาย eSIM จีน</div>
            <div class="ios-switches">
              <div class="sw-item">
                <div class="sw-label"><b>ซิมไทย Roaming</b><span>OFF กันเน็ตรั่ว</span></div>
                <div class="toggle"></div>
              </div>
              <div class="sw-item">
                <div class="sw-label"><b>Data Switching</b><span>OFF ห้ามสลับสาย</span></div>
                <div class="toggle"></div>
              </div>
              <div class="sw-item">
                <div class="sw-label"><b>eSIM จีน Data</b><span>ON ใช้สายนี้</span></div>
                <div class="toggle on"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="cross-note">
        <div class="cn-left"><b>ทริปพ่วงฮ่องกง / มาเก๊า?</b> แพ็กเฉพาะจีนแผ่นดินใหญ่ (เช่น Chinacom) ใช้ข้ามฝั่งไม่ได้ ต้องเลือกแพ็กที่ระบุครอบคลุมทั้ง 3 พื้นที่</div>
        <div class="cn-tag">CN · HK · MO</div>
      </div>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span>ปัดขวาดูตารางเทียบแพ็กเน็ตจีนจริง + โค้ดส่วนลด →</span>
      <span class="dom">esim.whytobe.com/blog/esim-china/</span>
    </footer>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 04: PRICE LEDGER + PROMO CODES + AFFILIATE DISCLOSURE
// ============================================================================
function buildSlide04({ avatar, simPok }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .section-head {
    padding: 24px 32px 18px;
    border-bottom: 1px solid rgba(14, 42, 58, 0.10);
  }
  .sh-kicker {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px;
    font-weight: 600;
    color: #0d7a58;
    letter-spacing: 0.08em;
    margin-bottom: 6px;
  }
  .sh-title {
    font-size: 35px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.2;
    letter-spacing: -0.015em;
  }

  .ledger {
    padding: 14px 32px 14px;
  }
  .ledger-row {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 16px;
    align-items: center;
    padding: 22px 20px;
    border-bottom: 1px solid rgba(14, 42, 58, 0.10);
  }
  .ledger-row:last-child {
    border-bottom: none;
  }
  .ledger-row.featured {
    background: #eff8f4;
    border: 1px solid rgba(13, 122, 88, 0.28);
    border-radius: 14px;
    margin: 12px 0;
  }
  .lr-kicker {
    font-family: "IBM Plex Mono", monospace;
    font-size: 12px;
    font-weight: 600;
    color: #0d7a58;
    letter-spacing: 0.06em;
    margin-bottom: 4px;
  }
  .lr-name {
    font-size: 23px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.25;
  }
  .lr-meta {
    font-size: 16.5px;
    color: #4a5c66;
    margin-top: 5px;
    line-height: 1.42;
  }
  .lr-price-col {
    text-align: right;
    min-width: 190px;
  }
  .lr-strike {
    font-family: "IBM Plex Mono", monospace;
    font-size: 15px;
    color: #7d8c95;
    text-decoration: line-through;
    margin-bottom: 2px;
  }
  .lr-price {
    font-family: "IBM Plex Mono", monospace;
    font-size: 30px;
    font-weight: 600;
    color: #0e2a3a;
    line-height: 1.1;
  }
  .ledger-row.featured .lr-price {
    color: #0d7a58;
  }
  .lr-subprice {
    font-size: 14px;
    color: #5c6d77;
    margin-top: 4px;
  }

  .plus86-strip {
    margin: 10px 32px 22px;
    padding: 16px 22px;
    background: #f6f3ec;
    border: 1px solid rgba(14, 42, 58, 0.12);
    border-radius: 12px;
    font-size: 17px;
    line-height: 1.48;
    color: #2c3e48;
  }
  .plus86-strip b { color: #0e2a3a; }

  .stub-bottom {
    padding: 22px 32px 26px;
    background: #fcfaf5;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
  }
  .sb-left {
    flex: 1;
  }
  .sb-url {
    font-size: 19px;
    font-weight: 700;
    color: #0e2a3a;
    margin-bottom: 7px;
  }
  .sb-url code {
    font-family: "IBM Plex Mono", monospace;
    font-size: 17px;
    font-weight: 600;
    color: #0d7a58;
  }
  .sb-note {
    font-size: 15.5px;
    color: #556771;
    line-height: 1.46;
  }
  .sb-cat {
    width: 86px;
    height: auto;
    flex-shrink: 0;
    filter: drop-shadow(0 5px 8px rgba(14, 42, 58, 0.14));
  }
</style>
</head>
<body>
  <div class="canvas">
    ${topbarHtml(avatar, 'PASS 04 / 04')}

    <section class="ticket" data-safe-check="ticket">
      <div class="bp-strip">
        <div class="bp-route">
          <div>
            <div class="bp-iata">COMPARE</div>
            <div class="bp-city">ทางเลือกเน็ตจีน (ทริป 5–7 วัน)</div>
          </div>
        </div>
        <div class="bp-meta">
          <div class="bp-meta-item">
            <div class="k">GUIDE URL</div>
            <div class="v accent">/blog/esim-china/</div>
          </div>
        </div>
      </div>

      <div class="section-head">
        <div class="sh-kicker">DATA-ONLY OPTIONS · ถ้าไม่จำเป็นต้องใช้เบอร์ +86</div>
        <h1 class="sh-title">เทียบ 3 ทางเลือกยอดนิยมสำหรับทริปจีน</h1>
      </div>

      <div class="ledger">
        <div class="ledger-row featured">
          <div>
            <div class="lr-kicker">RECOMMENDED · 5 GB / 7 วัน · CHINA UNICOM 5G</div>
            <div class="lr-name">Airalo Chinacom</div>
            <div class="lr-meta">เล่น LINE / Google ได้ไม่ต้องต่อ VPN · โค้ดลูกค้าใหม่ลด 15%: <span class="keycap em">NEWTOAIRALO15</span></div>
          </div>
          <div class="lr-price-col">
            <div class="lr-strike">฿507</div>
            <div class="lr-price">~฿431</div>
            <div class="lr-subprice">จ่ายบัตร · ติดตั้งในแอป</div>
          </div>
        </div>

        <div class="ledger-row">
          <div>
            <div class="lr-name">Vacay eSIM จีน (เมนูไทย · จ่าย PromptPay)</div>
            <div class="lr-meta">โปร 1–31 ธ.ค. ใส่ครบ 2 โค้ด: <span class="keycap">12DECAFF</span> ลด 12% (ขั้นต่ำ ฿199) + <span class="keycap">THAF-TIWE</span> ลดเพิ่ม 5%</div>
          </div>
          <div class="lr-price-col">
            <div class="lr-price" style="font-size:22px;">PromptPay</div>
            <div class="lr-subprice">มีแพ็กจีน-ฮ่องกง-มาเก๊า</div>
          </div>
        </div>

        <div class="ledger-row">
          <div>
            <div class="lr-name">ซิมค่ายไทย (AIS SIM2Fly / True GO)</div>
            <div class="lr-meta">โควตา 6 GB / 8–10 วัน หมดแล้วไหลช้า 128 Kbps · เหมาะทริปยาว 8–10 วัน</div>
          </div>
          <div class="lr-price-col">
            <div class="lr-price">฿399</div>
            <div class="lr-subprice">ซื้อผ่านแอปค่ายไทย</div>
          </div>
        </div>
      </div>

      <div class="plus86-strip">
        <b>กรณีต้องสั่งเดลิเวอรี Meituan / รับ SMS จีน:</b> เลือกซิมหรือ eSIM จากร้านที่ยืนยันว่ามีเบอร์ <b>+86 โทรและรับ SMS ได้จริง</b> ก่อนชำระเงิน
      </div>

      <div class="perforation"></div>

      <div class="stub-bottom">
        <div class="sb-left">
          <div class="sb-url">อ่านตารางเทียบครบทุกค่าย → <code>esim.whytobe.com/blog/esim-china/</code></div>
          <div class="sb-note">หมายเหตุ: บทความและโค้ดส่วนลดมีลิงก์ affiliate ที่ทีมอาจได้รับค่าคอม · ตรวจราคา Airalo 24 พ.ย. 2569 กรุณาเช็กราคาล่าสุดหน้าแพ็กก่อนซื้อครับ</div>
        </div>
        <img class="sb-cat" src="${simPok}" alt="">
      </div>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span>เซฟโพสต์นี้ไว้เช็กก่อนบินจีน · ลิงก์ตารางเต็มอยู่ในคอมเมนต์</span>
      <span class="dom">ซิมไปไหน · SimPaiNai</span>
    </footer>
  </div>
</body>
</html>`;
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const avatar = getBrandAvatar();
  const piTua = toDataUri(join(PROJECT_ROOT, 'assets/brand/stickers/sticker-pi-tua-clean.png'));
  const simPok = toDataUri(join(PROJECT_ROOT, 'assets/brand/stickers/sticker-nong-simpok.png'));

  const slides = [
    { file: 'slide-01.png', html: buildSlide01({ avatar, piTua, simPok }) },
    { file: 'slide-02.png', html: buildSlide02({ avatar }) },
    { file: 'slide-03.png', html: buildSlide03({ avatar }) },
    { file: 'slide-04.png', html: buildSlide04({ avatar, simPok }) },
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

    for (const slide of slides) {
      await page.setContent(slide.html, { waitUntil: 'networkidle' });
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

      const dest = join(OUT_DIR, slide.file);
      await page.screenshot({ path: dest, type: 'png', fullPage: false });

      const passY = audit.minTop >= 60 && audit.maxBottom <= 1160;
      const passX = audit.minLeft >= 56 && audit.maxRight <= 1024;
      const status = passY && passX ? 'PASS' : 'FAIL';
      if (status !== 'PASS') failed = true;

      console.log(
        `Rendered ${slide.file} | ${status} | y=${audit.minTop}..${audit.maxBottom} (60..1160) | x=${audit.minLeft}..${audit.maxRight} (56..1024) | fonts=${audit.fonts.join(', ')}`
      );
      for (const c of audit.checked) {
        console.log(`   - ${c.name}: y=${c.top}..${c.bottom} x=${c.left}..${c.right}`);
      }
    }
  } finally {
    await browser.close();
  }

  if (failed) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
