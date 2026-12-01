#!/usr/bin/env node
/**
 * Pack 2 — Angle I: "ไปสิงคโปร์ตาม BTS เดือน ธ.ค.? เซฟวันงาน + จุดชมฟรี + ทริคเน็ตก่อนบิน"
 * Style: Style A — Editorial Travel Card + Practical Checklist (Full-Bleed Singapore Twilight)
 * Source of truth:
 *   - docs/idea-backlog.md (Nov 28 scan: HYBE Nov 27 notice, Gardens by the Bay official page, Changi Airport Wi-Fi)
 *   - src/content/blog/esim-singapore.md (verified 24 Nov 2026)
 * Format: 4:5 (1080x1350) — Strict Real-Device iPhone 15 Pro Max Safe Zone
 *   - ALL critical text/cards/coupons/URLs inside y = 60..1160, x = 56..1024
 *   - Bottom 190px (y = 1160..1350) clean twilight scenery only, ZERO fake buttons, ZERO overclaims
 * Output: assets/carousels/angle-i-singapore-bts-dec/slide-01.png .. slide-04.png
 */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import {
  PROJECT_ROOT,
  CANONICAL_DOMAIN,
  buildLineSeedFontsHead,
  DEFAULT_PLAYWRIGHT_PATH,
  toDataUri,
  getBrandAvatar,
} from './lib/carousel-kit.mjs';

const require = createRequire(import.meta.url);
const OUT_DIR = join(PROJECT_ROOT, 'assets/carousels/angle-i-singapore-bts-dec');
const SRC_DIR = join(OUT_DIR, '_src');

const FONTS_HEAD = buildLineSeedFontsHead();

const SHARED_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1080px;
    height: 1350px;
    overflow: hidden;
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }
  .canvas {
    position: relative;
    width: 1080px;
    height: 1350px;
    overflow: hidden;
    background: #0b1f2d;
  }
  .bg-photo {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .mag-frame {
    position: absolute;
    inset: 24px;
    border: 1.5px solid rgba(255, 255, 255, 0.14);
    border-radius: 30px;
    pointer-events: none;
  }
  .masthead {
    position: absolute;
    top: 62px;
    left: 56px;
    right: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 12px;
    border-bottom: 1.5px solid rgba(255, 255, 255, 0.22);
  }
  .brand-lockup { display: flex; align-items: center; gap: 12px; }
  .brand-avatar {
    width: 44px; height: 44px; border-radius: 50%; object-fit: cover;
    border: 2.5px solid #4ef2be;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
  }
  .brand-text { display: flex; flex-direction: column; gap: 1px; }
  .brand-name {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif; font-size: 22px; font-weight: 800;
    color: #ffffff; line-height: 1.08;
    text-shadow: 0 2px 8px rgba(0,0,0,0.65);
  }
  .brand-issue {
    font-family: "IBM Plex Mono", monospace; font-size: 13px; font-weight: 700;
    color: #ffd166; letter-spacing: 1.3px; text-transform: uppercase;
  }
  .page-pill {
    font-family: "IBM Plex Mono", monospace; font-size: 18px; font-weight: 800;
    color: #e9fff7; background: rgba(14, 42, 58, 0.78);
    backdrop-filter: blur(10px);
    border: 1.5px solid rgba(78, 242, 190, 0.5);
    padding: 5px 16px; border-radius: 999px;
  }
  .safe-footer {
    position: absolute;
    left: 56px;
    right: 56px;
    top: 1122px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 21px;
    font-weight: 700;
    color: #e8f8f3;
    text-shadow: 0 2px 10px rgba(4, 14, 22, 0.9);
  }
  .safe-footer .accent { color: #ffd166; }
  .safe-footer .domain {
    font-family: "IBM Plex Mono", monospace;
    font-size: 17px;
    font-weight: 800;
    color: #8bf7d2;
  }
`;

function mastheadHtml(avatar, issue, pageNum) {
  return `<header class="masthead" data-safe-check="masthead">
    <div class="brand-lockup">
      <img class="brand-avatar" src="${avatar}" alt="">
      <div class="brand-text">
        <div class="brand-name">ซิมไปไหน · SimPaiNai</div>
        <div class="brand-issue">${issue}</div>
      </div>
    </div>
    <div class="page-pill">${pageNum}</div>
  </header>`;
}

// ============================================================================
// SLIDE 01: EDITORIAL FULL-BLEED COVER (Gardens by the Bay + Duo Mascots)
// ============================================================================
function buildSlide01({ avatar, coverBg }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .bg-photo { object-position: center 48%; }
  .scrim-top {
    position: absolute; top: 0; left: 0; right: 0; height: 550px;
    background: linear-gradient(
      180deg,
      rgba(8, 16, 36, 0.90) 0%,
      rgba(12, 22, 46, 0.72) 56%,
      rgba(12, 22, 46, 0.14) 84%,
      rgba(12, 22, 46, 0) 100%
    );
  }
  .scrim-bottom {
    position: absolute; left: 0; right: 0; bottom: 0; height: 370px;
    background: linear-gradient(
      0deg,
      rgba(7, 14, 28, 0.90) 0%,
      rgba(9, 18, 34, 0.52) 55%,
      rgba(10, 22, 39, 0) 100%
    );
  }
  .hero {
    position: absolute;
    top: 136px;
    left: 56px;
    right: 56px;
  }
  .kicker-row {
    display: flex; align-items: center; gap: 14px; margin-bottom: 10px;
  }
  .kicker-pill {
    display: inline-flex; align-items: center;
    background: linear-gradient(95deg, #c084fc, #a855f7);
    color: #ffffff; font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 21px; font-weight: 800; padding: 5px 18px; border-radius: 999px;
    box-shadow: 0 6px 18px rgba(168, 85, 247, 0.42);
  }
  .kicker-route {
    font-family: "IBM Plex Mono", monospace; font-size: 17px; font-weight: 800;
    color: #ffd166; letter-spacing: 1.2px;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.85);
  }
  .headline-top {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif; font-size: 54px; font-weight: 900;
    color: #ffffff; line-height: 1.14;
    text-shadow: 0 4px 18px rgba(5, 14, 22, 0.94);
  }
  .headline-mega {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif; font-size: 76px; font-weight: 900;
    line-height: 1.1; letter-spacing: -0.8px; color: #ffd166;
    -webkit-text-stroke: 2.5px #081a26; paint-order: stroke fill;
    text-shadow: 0 10px 24px rgba(4, 12, 20, 0.92), 0 4px 0 #081a26;
    margin-top: 2px;
  }
  .headline-bar {
    margin-top: 10px; display: inline-flex; align-items: center;
    background: linear-gradient(95deg, #0fa47a 0%, #10b981 100%);
    color: #ffffff; font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 32px; font-weight: 800; padding: 8px 22px; border-radius: 15px;
    box-shadow: 0 10px 24px rgba(15, 164, 122, 0.44), 0 0 0 1.5px rgba(255,255,255,0.22) inset;
  }
  .sub-line {
    margin-top: 9px; font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 22px; font-weight: 700; color: #eef7ff;
    text-shadow: 0 2px 12px rgba(4, 14, 22, 0.95);
  }

  .bottom-teaser {
    position: absolute;
    left: 56px;
    right: 56px;
    top: 1020px;
    background: rgba(10, 24, 42, 0.90);
    backdrop-filter: blur(14px);
    border: 1.6px solid rgba(192, 132, 252, 0.58);
    border-radius: 20px;
    padding: 14px 24px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    box-shadow: 0 14px 30px rgba(0, 0, 0, 0.46);
  }
  .teaser-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
  }
  .teaser-left {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 23px;
    font-weight: 700;
    color: #ffffff;
    line-height: 1.24;
  }
  .teaser-left b { color: #ffd166; }
  .teaser-tag {
    font-family: "IBM Plex Mono", monospace;
    font-size: 15px;
    font-weight: 800;
    color: #9bf9da;
    background: rgba(110, 247, 202, 0.12);
    border: 1.5px solid rgba(110, 247, 202, 0.45);
    padding: 6px 14px;
    border-radius: 10px;
    flex-shrink: 0;
  }
  .teaser-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 8px;
    border-top: 1px dashed rgba(255, 255, 255, 0.22);
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 19px;
    font-weight: 700;
    color: #ffd166;
  }
  .teaser-foot .dom {
    font-family: "IBM Plex Mono", monospace;
    font-size: 16px;
    font-weight: 800;
    color: #8bf7d2;
  }
</style>
</head>
<body>
  <div class="canvas">
    <img class="bg-photo" src="${coverBg}" alt="">
    <div class="scrim-top"></div>
    <div class="scrim-bottom"></div>
    <div class="mag-frame"></div>
    ${mastheadHtml(avatar, 'SINGAPORE DEC GUIDE · 2569', '1 / 4')}

    <section class="hero" data-safe-check="hero">
      <div class="kicker-row">
        <span class="kicker-pill">BTS THE CITY · สิงคโปร์</span>
        <span class="kicker-route">SIN · 1–31 DEC 2026</span>
      </div>
      <div class="headline-top">ไปสิงคโปร์ตาม BTS เดือน ธ.ค.?</div>
      <div class="headline-mega">เซฟวันงาน + จุดชมฟรี</div>
      <div class="headline-bar">+ ทริคเตรียมเน็ต &amp; นัดเพื่อนก่อนบิน</div>
      <div class="sub-line">โชว์ไฟ 12–22 ธ.ค. เวลา 21:35 น. · แยกจุดเข้าฟรี vs จุดใช้บัตรให้ชัด</div>
    </section>

    <section class="bottom-teaser" data-safe-check="teaser">
      <div class="teaser-top">
        <div class="teaser-left">อ้างอิงประกาศทางการ <b>HYBE · Gardens by the Bay · Changi</b><br>เซฟ 4 ใบนี้จบทั้งวันงาน พิกัด และแผนเน็ต</div>
        <div class="teaser-tag">DEC 1–31, 2026</div>
      </div>
      <div class="teaser-foot">
        <span>ปัดขวาดูวันงาน จุดชมฟรี และแผนเน็ตทั่วเมือง →</span>
        <span class="dom">${CANONICAL_DOMAIN}</span>
      </div>
    </section>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 02: OFFICIAL DATES + FREE VS TICKETED VIEWING SPOTS
// ============================================================================
function buildSlide02({ avatar, contentBg }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .bg-photo { object-position: center 45%; }
  .dark-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(9, 18, 36, 0.92) 0%,
      rgba(12, 24, 44, 0.85) 55%,
      rgba(8, 16, 30, 0.92) 100%
    );
  }
  .head {
    position: absolute;
    top: 134px;
    left: 56px;
    right: 56px;
  }
  .kicker {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 20px;
    font-weight: 800;
    color: #d8b4fe;
    margin-bottom: 4px;
  }
  .title {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 48px;
    font-weight: 900;
    color: #ffffff;
    line-height: 1.15;
    text-shadow: 0 4px 16px rgba(0, 0, 0, 0.65);
  }
  .title span { color: #ffd166; }

  .date-strip {
    position: absolute;
    top: 300px;
    left: 56px;
    right: 56px;
    display: flex;
    gap: 16px;
  }
  .date-box {
    flex: 1;
    background: rgba(18, 34, 60, 0.92);
    border: 2px solid rgba(192, 132, 252, 0.55);
    border-radius: 20px;
    padding: 16px 20px;
    box-shadow: 0 12px 26px rgba(0, 0, 0, 0.28);
  }
  .date-box.mint { border-color: rgba(78, 242, 190, 0.58); }
  .db-eyebrow {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px; font-weight: 800; color: #d8b4fe; margin-bottom: 4px;
  }
  .date-box.mint .db-eyebrow { color: #6ef7ca; }
  .db-date {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 32px; font-weight: 900; color: #ffd166; line-height: 1.12;
  }
  .db-desc {
    font-size: 18px; font-weight: 600; color: #e8f3fb; line-height: 1.35; margin-top: 4px;
  }

  .spot-stack {
    position: absolute;
    top: 472px;
    left: 56px;
    right: 56px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .spot-card {
    border-radius: 22px;
    padding: 20px 26px;
  }
  .spot-free {
    background: rgba(11, 47, 46, 0.92);
    border: 2px solid rgba(78, 242, 190, 0.72);
  }
  .spot-ticket {
    background: rgba(44, 28, 16, 0.92);
    border: 2px solid rgba(255, 209, 102, 0.72);
  }
  .card-badge {
    display: inline-block;
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 18px; font-weight: 800;
    padding: 3px 14px; border-radius: 999px; margin-bottom: 8px;
  }
  .badge-green { background: #4ef2be; color: #07221b; }
  .badge-gold  { background: #ffd166; color: #241502; }
  .card-h {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 28px; font-weight: 800; color: #ffffff; line-height: 1.24; margin-bottom: 6px;
  }
  .card-p { font-size: 20px; font-weight: 500; color: #e8f3f8; line-height: 1.42; }
  .card-p b { color: #ffd166; font-weight: 700; }

  .rule-box {
    position: absolute;
    top: 954px;
    left: 56px;
    right: 56px;
    background: rgba(255, 255, 255, 0.96);
    border-left: 10px solid #a855f7;
    border-radius: 20px;
    padding: 17px 24px;
    color: #0e2a3a;
  }
  .rule-box strong {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 22px; font-weight: 800; color: #0e2a3a; display: block; margin-bottom: 3px;
  }
  .rule-box span { font-size: 19px; font-weight: 600; color: #304b59; line-height: 1.38; }
</style>
</head>
<body>
  <div class="canvas">
    <img class="bg-photo" src="${contentBg}" alt="">
    <div class="dark-scrim"></div>
    <div class="mag-frame"></div>
    ${mastheadHtml(avatar, 'OFFICIAL SCHEDULE · อัปเดต 28 พ.ย. 69', '2 / 4')}

    <section class="head" data-safe-check="head">
      <div class="kicker">สรุปจากประกาศ HYBE (27 พ.ย.) &amp; Gardens by the Bay</div>
      <h1 class="title">เซฟวันงาน + แยกให้ชัด<br><span>จุดชมฟรี</span> vs <span>จุดต้องใช้บัตร</span></h1>
    </section>

    <section class="date-strip" data-safe-check="dates">
      <div class="date-box">
        <div class="db-eyebrow">HYBE OFFICIAL NOTICE</div>
        <div class="db-date">1–31 ธ.ค. 2569</div>
        <div class="db-desc">BTS THE CITY Singapore<br>จัดกิจกรรมหลายจุดทั่วเมือง</div>
      </div>
      <div class="date-box mint">
        <div class="db-eyebrow">GARDENS BY THE BAY</div>
        <div class="db-date">12–22 ธ.ค. · 21:35</div>
        <div class="db-desc">BTS Light &amp; Music Experience<br>เริ่ม 21:35 น. เวลาสิงคโปร์ (SGT)</div>
      </div>
    </section>

    <section class="spot-stack" data-safe-check="spots">
      <div class="spot-card spot-free">
        <span class="card-badge badge-green">✓ เข้าชมฟรี · FREE VIEWING</span>
        <div class="card-h">โซน World of Plants (Gardens by the Bay)</div>
        <div class="card-p">จุดชมโชว์ไฟและเพลงที่เปิดให้เข้าชมได้ <b>ฟรีไม่ต้องซื้อบัตรเข้าโซน</b> · แนะนำเผื่อเวลาเดินจากสถานี MRT Bayfront และจับจองมุมก่อนเวลา <b>21:35 น. SGT</b></div>
      </div>

      <div class="spot-card spot-ticket">
        <span class="card-badge badge-gold">★ ต้องมีบัตรเข้างาน · TICKET REQUIRED</span>
        <div class="card-h">โซน Supertree Grove (Christmas Wonderland)</div>
        <div class="card-p">หากต้องการเข้าไปชมจากลาน <b>Supertree Grove</b> โดยตรง ต้องมีบัตรเข้างาน <b>Christmas Wonderland</b> · แนะนำเช็กรอบและเงื่อนไขบัตรที่หน้าเว็บ Gardens by the Bay ล่วงหน้า</div>
      </div>
    </section>

    <section class="rule-box" data-safe-check="rule">
      <strong>ทริคเวลานัดเพื่อน (กันคลาดกันหน้างาน)</strong>
      <span>เวลาสิงคโปร์ (SGT) เร็วกว่าไทย <b>+1 ชั่วโมง</b> (21:35 SGT = 20:35 เวลาไทย) · หลังโชว์จบคนออกพร้อมกันเยอะ ควรนัดจุดเจอสำรองไว้ก่อนเข้าสวน</span>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span class="accent">ปัดขวาดูแผนใช้เน็ต: Wi-Fi ชางงี vs เน็ตตอนย้ายหลายจุด →</span>
      <span class="domain">2 / 4</span>
    </footer>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 03: CHANGI FREE WI-FI -> CITY CONNECTIVITY & JB BORDER WARNING
// ============================================================================
function buildSlide03({ avatar, contentBg }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .bg-photo { object-position: center 72%; }
  .dark-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(9, 18, 36, 0.92) 0%,
      rgba(10, 26, 42, 0.86) 55%,
      rgba(7, 17, 29, 0.92) 100%
    );
  }
  .head {
    position: absolute;
    top: 132px;
    left: 56px;
    right: 56px;
  }
  .kicker {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 20px; font-weight: 800; color: #6ef7ca; margin-bottom: 4px;
  }
  .title {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 46px; font-weight: 900; color: #ffffff; line-height: 1.15;
  }
  .title span { color: #ffd166; }

  .plan-stack {
    position: absolute;
    top: 294px;
    left: 56px;
    right: 56px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .stage-card {
    background: rgba(255, 255, 255, 0.96);
    border-radius: 20px;
    padding: 24px 26px;
    border-left: 10px solid #0fa47a;
    box-shadow: 0 12px 26px rgba(0, 0, 0, 0.28);
  }
  .stage-card.violet { border-left-color: #9333ea; }
  .stage-card.amber  { border-left-color: #e8a13d; }
  .st-top {
    display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 5px;
  }
  .st-h { font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif; font-size: 26px; font-weight: 900; color: #0e2a3a; line-height: 1.2; }
  .st-pill {
    font-family: "IBM Plex Mono", monospace; font-size: 13px; font-weight: 800;
    padding: 4px 12px; border-radius: 999px; flex-shrink: 0;
  }
  .sp-green  { background: #dff8ef; color: #0b7a5b; }
  .sp-violet { background: #f3e8ff; color: #6b21a8; }
  .sp-amber  { background: #fff0d1; color: #8c5200; }
  .st-p { font-size: 19px; font-weight: 600; color: #2f4b5a; line-height: 1.4; }
  .st-p b { color: #0e2a3a; font-weight: 700; }

  .price-strip {
    position: absolute;
    top: 888px;
    left: 56px;
    right: 56px;
    background: rgba(14, 42, 58, 0.92);
    border: 1.8px solid rgba(78, 242, 190, 0.55);
    border-radius: 20px;
    padding: 20px 24px;
    color: #e9f5f9;
  }
  .ps-k {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif; font-size: 20px; font-weight: 800; color: #ffd166; margin-bottom: 4px;
  }
  .ps-v { font-size: 18.5px; font-weight: 600; color: #e9f5f9; line-height: 1.4; }
  .ps-v b { color: #6ef7ca; font-weight: 700; }
</style>
</head>
<body>
  <div class="canvas">
    <img class="bg-photo" src="${contentBg}" alt="">
    <div class="dark-scrim"></div>
    <div class="mag-frame"></div>
    ${mastheadHtml(avatar, 'CITY CONNECTIVITY · แผนเน็ตสิงคโปร์', '3 / 4')}

    <section class="head" data-safe-check="head">
      <div class="kicker">เริ่มจาก Wi-Fi ฟรีสนามบิน → ย้ายจุดตามงานทั่วเมือง</div>
      <h1 class="title">ลงชางงีแล้วย้ายหลายจุด?<br><span>วางแผนเน็ต</span>ให้แชตนัดเพื่อนไม่หลุด</h1>
    </section>

    <section class="plan-stack" data-safe-check="stages">
      <div class="stage-card">
        <div class="st-top">
          <div class="st-h">1. ในสนามบินชางงี: ใช้ Free Wi-Fi โหลดพิกัดก่อนออก</div>
          <span class="st-pill sp-green">CHANGI FREE WI-FI</span>
        </div>
        <div class="st-p">ชางงีมี <b>Wi-Fi ฟรีในสนามบิน</b> เหมาะสำหรับโหลดแผนที่ เซฟหมุดแต่ละจุดของงาน BTS และทักนัดเวลากับเพื่อนให้เรียบร้อยก่อนออกจากเทอร์มินัล</div>
      </div>

      <div class="stage-card violet">
        <div class="st-top">
          <div class="st-h">2. ออกนอกสนามบิน: ย้ายหลายจุด + เรียก Grab ต้องมีเน็ต</div>
          <span class="st-pill sp-violet">SINGTEL 5G / M1</span>
        </div>
        <div class="st-p">พอขึ้น MRT, เดินย้ายจุดถ่ายรูป, ส่งโลเคชันนัดเพื่อน หรือเรียก Grab ช่วงดึกหลังโชว์ 21:35 น. <b>eSIM สิงคโปร์</b> ช่วยให้เน็ตพร้อมใช้ทันทีตั้งแต่ลงเครื่อง ไม่ต้องต่อคิวแลกซิม</div>
      </div>

      <div class="stage-card amber">
        <div class="st-top">
          <div class="st-h">3. ระวังถ้าข้ามไปยะโฮร์บาห์รู (JB / Legoland มาเลเซีย)</div>
          <span class="st-pill sp-amber">BORDER WARNING</span>
        </div>
        <div class="st-p">eSIM เฉพาะประเทศสิงคโปร์จะ <b>หยุดทำงานทันทีเมื่อข้ามสะพานเข้าฝั่งมาเลเซีย</b> → ถ้ามีแพลนข้ามไป JB แนะนำเลือกแพ็กภูมิภาค (เช่น Airalo Asialink) แทน</div>
      </div>
    </section>

    <section class="price-strip" data-safe-check="pricing">
      <div class="ps-k">เทียบราคา eSIM สิงคโปร์ (เช็ก 24 พ.ย. 69 · ทริป 3–7 วัน)</div>
      <div class="ps-v">Airalo Connect Lah! (Singtel 5G): <b>3GB/7 วัน ฿245</b> · <b>5GB/7 วัน ฿315</b> (ลูกค้าใหม่ลด 15% ~฿268) · SimOptions 10GB <b>~฿323</b></div>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span class="accent">ปัดขวาเซฟเช็กลิสต์ก่อนบิน + โค้ดส่วนลด eSIM สิงคโปร์ →</span>
      <span class="domain">3 / 4</span>
    </footer>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 04: PRE-FLIGHT CHECKLIST + PERFORATED COUPON + PLAIN CTA
// ============================================================================
function buildSlide04({ avatar, contentBg, piTua, simPok }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .bg-photo { object-position: center 22%; }
  .dark-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(9, 18, 36, 0.92) 0%,
      rgba(10, 26, 42, 0.86) 56%,
      rgba(6, 15, 26, 0.94) 100%
    );
  }
  .head {
    position: absolute;
    top: 132px;
    left: 56px;
    right: 56px;
  }
  .kicker {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 20px; font-weight: 800; color: #d8b4fe; margin-bottom: 4px;
  }
  .title {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif;
    font-size: 46px; font-weight: 900; color: #ffffff; line-height: 1.15;
  }
  .title span { color: #ffd166; }

  .steps-card {
    position: absolute;
    top: 248px;
    left: 56px;
    right: 56px;
    background: rgba(255, 255, 255, 0.96);
    border-radius: 24px;
    padding: 26px 28px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.30);
  }
  .step-item {
    display: flex; align-items: flex-start; gap: 15px;
    padding-bottom: 18px; border-bottom: 1.5px dashed rgba(14, 42, 58, 0.14);
  }
  .step-item:last-child { padding-bottom: 0; border-bottom: none; }
  .step-num {
    width: 40px; height: 40px; border-radius: 12px;
    background: #0e2a3a; color: #ffd166;
    font-family: "IBM Plex Mono", monospace; font-size: 21px; font-weight: 800;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; margin-top: 2px;
  }
  .step-h {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif; font-size: 24px; font-weight: 800; color: #0e2a3a; line-height: 1.24; margin-bottom: 2px;
  }
  .step-p { font-size: 18.5px; font-weight: 500; color: #324f5e; line-height: 1.36; }
  .step-p b { color: #0e2a3a; font-weight: 700; }

  .coupon-ticket {
    position: absolute;
    top: 678px;
    left: 56px;
    right: 56px;
    background: linear-gradient(135deg, #132c47 0%, #1d3c5c 100%);
    border: 2px solid rgba(192, 132, 252, 0.65);
    border-radius: 24px;
    padding: 20px 24px;
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.40);
  }
  .ticket-header {
    display: flex; flex-direction: column; gap: 2px;
    padding-bottom: 11px; padding-right: 190px;
    border-bottom: 2px dashed rgba(255, 255, 255, 0.26);
    margin-bottom: 13px;
  }
  .ticket-title {
    font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif; font-size: 24px; font-weight: 800; color: #ffd166; line-height: 1.2;
  }
  .ticket-sub {
    font-family: "IBM Plex Mono", monospace; font-size: 13.5px; font-weight: 700; color: #9bf9da; letter-spacing: 1px;
  }
  .code-grid { display: flex; gap: 13px; padding-right: 184px; }
  .code-box {
    flex: 1; background: rgba(7, 20, 34, 0.74);
    border: 1.5px solid rgba(255, 255, 255, 0.18);
    border-radius: 15px; padding: 11px 14px;
  }
  .code-brand { font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif; font-size: 18px; font-weight: 800; color: #ffffff; margin-bottom: 3px; }
  .code-value { font-family: "IBM Plex Mono", monospace; font-size: 21px; font-weight: 800; color: #ffd166; letter-spacing: 0.3px; }
  .code-note { font-size: 15px; font-weight: 600; color: #a9e8d4; margin-top: 3px; line-height: 1.32; }

  .mascots-right {
    position: absolute;
    right: 60px;
    top: 716px;
    width: 194px;
    height: 210px;
    pointer-events: none;
  }
  .m-pi {
    position: absolute; right: 0; bottom: 0; width: 158px;
    filter: drop-shadow(0 10px 16px rgba(0, 0, 0, 0.42));
  }
  .m-simpok {
    position: absolute; left: -10px; bottom: 0; width: 96px;
    filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.42));
  }

  .plain-cta {
    position: absolute;
    top: 1018px;
    left: 56px;
    right: 56px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .cta-main { font-family: "LINE Seed Sans TH", "IBM Plex Sans Thai", sans-serif; font-size: 24px; font-weight: 800; color: #ffffff; }
  .cta-main span { color: #6ef7ca; }
  .cta-url { font-family: "IBM Plex Mono", monospace; font-size: 18px; font-weight: 800; color: #ffd166; }
  .cta-meta { font-size: 15.5px; font-weight: 500; color: rgba(232, 248, 243, 0.82); }
</style>
</head>
<body>
  <div class="canvas">
    <img class="bg-photo" src="${contentBg}" alt="">
    <div class="dark-scrim"></div>
    <div class="mag-frame"></div>
    ${mastheadHtml(avatar, 'READY FOR SINGAPORE · เซฟก่อนบิน', '4 / 4')}

    <section class="head" data-safe-check="head">
      <div class="kicker">เซฟเก็บไว้เช็กก่อนบินสิงคโปร์ช่วง 1–31 ธ.ค. 2569</div>
      <h1 class="title">เช็ก <span>3 จุดก่อนบิน</span> ตาม BTS ไม่มีสะดุด</h1>
    </section>

    <section class="steps-card" data-safe-check="steps">
      <div class="step-item">
        <div class="step-num">1</div>
        <div>
          <div class="step-h">เซฟวันโชว์ 12–22 ธ.ค. (21:35 SGT) + เช็กบัตรล่วงหน้า</div>
          <div class="step-p">ชมฟรีที่ <b>World of Plants</b> · หากจะเข้าโซน <b>Supertree Grove</b> ต้องเตรียมบัตร Christmas Wonderland ล่วงหน้า</div>
        </div>
      </div>

      <div class="step-item">
        <div class="step-num">2</div>
        <div>
          <div class="step-h">กด *#06# เช็กเลข EID + ติดตั้ง eSIM จาก Wi-Fi บ้าน</div>
          <div class="step-p">ติดตั้งล่วงหน้าก่อนบิน 1–3 วัน ถึงชางงีเปิดใช้เน็ตดู MRT / Grab / แชตนัดเพื่อนได้ทันที (หรือเริ่มจาก Free Wi-Fi สนามบินก่อน)</div>
        </div>
      </div>

      <div class="step-item">
        <div class="step-num">3</div>
        <div>
          <div class="step-h">เปิดซิมไทยรับ SMS OTP บัตร SimplyGo / ธนาคารพร้อมกัน</div>
          <div class="step-p">เครื่องรองรับ 2 ซิมเปิดสายไทยจับสัญญาณรับ SMS โดย <b>ปิด Data Roaming ซิมไทย</b> และปิด Cellular Data Switching กันค่าโรมมิ่ง</div>
        </div>
      </div>
    </section>

    <section class="coupon-ticket" data-safe-check="coupon">
      <div class="ticket-header">
        <div class="ticket-title">เทียบแพ็ก eSIM สิงคโปร์ &amp; โค้ดส่วนลด</div>
        <div class="ticket-sub">SIMPAINAI SINGAPORE GUIDE</div>
      </div>
      <div class="code-grid">
        <div class="code-box">
          <div class="code-brand">Airalo Connect Lah!</div>
          <div class="code-value">NEWTOAIRALO15</div>
          <div class="code-note">5GB/7 วัน ฿315 (ลด 15% ~฿268)<br>จับ Singtel 5G / M1 LTE</div>
        </div>
        <div class="code-box">
          <div class="code-brand">Vacay สิงคโปร์</div>
          <div class="code-value">12DECAFF + THAF-TIWE</div>
          <div class="code-note">1–31 ธ.ค. ลด 12% (ขั้นต่ำ ฿199)<br>ใส่โค้ดที่สองลดเพิ่ม 5%</div>
        </div>
      </div>
    </section>

    <div class="mascots-right">
      <img class="m-pi" src="${piTua}" alt="">
      <img class="m-simpok" src="${simPok}" alt="">
    </div>

    <section class="plain-cta" data-safe-check="cta">
      <div class="cta-main">ดูตารางเทียบ 5 ค่าย eSIM สิงคโปร์เต็มที่ <span>ลิงก์ในคอมเมนต์</span></div>
      <div class="cta-url">${CANONICAL_DOMAIN}/blog/esim-singapore/</div>
      <div class="cta-meta">เซฟไว้ก่อนบิน · กดฟอล @simpainai · บทความและโค้ดมีลิงก์ affiliate ที่ทีมอาจได้รับค่าคอม · เช็กราคาล่าสุดก่อนจ่าย</div>
    </section>
  </div>
</body>
</html>`;
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const assets = {
    avatar: getBrandAvatar(),
    coverBg: toDataUri(join(SRC_DIR, 'cover-bg.jpg')),
    contentBg: toDataUri(join(SRC_DIR, 'content-bg.jpg')),
    piTua: toDataUri(join(PROJECT_ROOT, 'assets/brand/stickers/sticker-pi-tua-clean.png')),
    simPok: toDataUri(join(PROJECT_ROOT, 'assets/brand/stickers/sticker-nong-simpok.png')),
  };

  const jobs = [
    { file: 'slide-01.png', html: buildSlide01(assets) },
    { file: 'slide-02.png', html: buildSlide02(assets) },
    { file: 'slide-03.png', html: buildSlide03(assets) },
    { file: 'slide-04.png', html: buildSlide04(assets) },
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
        const thaiFonts = await document.fonts.load('700 24px "LINE Seed Sans TH"', 'ซิมไปไหน');
        if (!thaiFonts.length || thaiFonts.some((font) => font.status !== 'loaded')) {
          throw new Error('LINE Seed Sans TH did not load');
        }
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
        const maxBottom = checked.reduce((a, c) => Math.max(a, c.bottom), 0);
        const minTop = checked.reduce((a, c) => Math.min(a, c.top), 9999);
        const minLeft = checked.reduce((a, c) => Math.min(a, c.left), 9999);
        const maxRight = checked.reduce((a, c) => Math.max(a, c.right), 0);
        return { checked, maxBottom, minTop, minLeft, maxRight };
      });

      const dest = join(OUT_DIR, job.file);
      await page.screenshot({ path: dest, type: 'png', fullPage: false });
      const safeOk =
        audit.minTop >= 60 &&
        audit.maxBottom <= 1160 &&
        audit.minLeft >= 56 &&
        audit.maxRight <= 1024;
      if (!safeOk) failed = true;
      console.log(
        `[angle-i-singapore-bts-dec] ${job.file} | bounds y=${audit.minTop}..${audit.maxBottom}, x=${audit.minLeft}..${audit.maxRight} | ${safeOk ? 'PASS (y=60..1160, x=56..1024)' : 'FAIL'}`
      );
      for (const c of audit.checked) {
        console.log(`   - ${c.name}: y=${c.top}..${c.bottom} x=${c.left}..${c.right}`);
      }
    }
  } finally {
    await browser.close();
  }
  if (failed) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
