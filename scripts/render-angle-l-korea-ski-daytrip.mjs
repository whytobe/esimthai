#!/usr/bin/env node
/**
 * Pack L — Angle L: "ไปสกีนอกโซลวันเดียว? เซฟสถานีและจุดขึ้นรถกลับก่อนออก"
 * Style: Style A — Editorial Full-Bleed (Unslop Calm Winter Photography + Matte Ivory Sheet)
 * Source of truth:
 *   - VISITKOREA Ski Season 2026/27 guide (via docs/idea-backlog.md 29 Nov scan: Elysian Gangchon via Baegyangni + free shuttle)
 *   - src/content/blog/esim-korea.md (verified 24 Nov 2026: Airalo 5GB/7d ฿350 -> ~฿298 SK Telecom 5G, Naver Map, CatchTable Global)
 * Format: 4:5 (1080x1350) — Strict Real-Device iPhone 15 Pro Max Safe Zone
 *   - ALL critical text, cards, codes & URLs inside y = 60..1160, x = 56..1024
 *   - Bottom 190px (y = 1160..1350) pure winter scenery only, ZERO fake buttons, ZERO overclaims
 * Output: assets/carousels/angle-l-korea-ski-daytrip/slide-01.png .. slide-04.png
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
const OUT_DIR = join(PROJECT_ROOT, 'assets/carousels/angle-l-korea-ski-daytrip');
const SRC_DIR = join(OUT_DIR, '_src');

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
    background: #dbe6ee;
    color: #0e2a3a;
  }
  .bg-photo {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  /* Subtle calm morning sky veil at top for crisp dark-ink readability (no dark smudge!) */
  .sky-veil {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 520px;
    background: linear-gradient(
      180deg,
      rgba(241, 246, 250, 0.86) 0%,
      rgba(241, 246, 250, 0.68) 62%,
      rgba(241, 246, 250, 0) 100%
    );
    pointer-events: none;
  }
  .masthead {
    position: absolute;
    top: 62px;
    left: 60px;
    right: 60px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid rgba(14, 42, 58, 0.14);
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
    border: 1px solid rgba(14, 42, 58, 0.20);
  }
  .brand-name {
    font-size: 19px;
    font-weight: 700;
    color: #0e2a3a;
    letter-spacing: -0.01em;
  }
  .brand-dot { color: rgba(14, 42, 58, 0.34); margin: 0 2px; }
  .brand-sub {
    font-family: "IBM Plex Mono", monospace;
    font-size: 14px;
    font-weight: 500;
    color: #425a69;
  }
  .page-num {
    font-family: "IBM Plex Mono", monospace;
    font-size: 15px;
    font-weight: 600;
    color: #0e2a3a;
    letter-spacing: 0.06em;
  }

  .keycap {
    display: inline-block;
    font-family: "IBM Plex Mono", monospace;
    font-size: 15px;
    font-weight: 600;
    color: #0e2a3a;
    background: #f1eee7;
    border: 1px solid rgba(14, 42, 58, 0.22);
    border-bottom-width: 2px;
    border-radius: 6px;
    padding: 2px 9px;
    letter-spacing: 0.02em;
  }
  .keycap.em {
    color: #095c42;
    background: #e9f7f1;
    border-color: rgba(13, 122, 88, 0.34);
  }

  /* Rising Matte Ivory Editorial Card — crisp solid paper, zero glassmorphism slop */
  .sheet {
    position: absolute;
    left: 60px;
    right: 60px;
    background: #fffdf9;
    border: 1px solid rgba(14, 42, 58, 0.14);
    border-radius: 20px;
    box-shadow: 0 18px 42px rgba(10, 28, 42, 0.16);
    overflow: hidden;
  }
  .sheet-foot {
    padding: 15px 30px;
    background: #f7f4ee;
    border-top: 1px solid rgba(14, 42, 58, 0.10);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 16.5px;
    font-weight: 700;
    color: #0d7a58;
  }
  .sheet-foot .dom {
    font-family: "IBM Plex Mono", monospace;
    font-size: 14px;
    font-weight: 500;
    color: #536773;
  }
`;

function mastheadHtml(avatar, pageLabel) {
  return `<header class="masthead" data-safe-check="masthead">
    <div class="brand-lockup">
      <img src="${avatar}" alt="">
      <span class="brand-name">ซิมไปไหน</span>
      <span class="brand-dot">·</span>
      <span class="brand-sub">KOREA WINTER FIELD GUIDE</span>
    </div>
    <div class="page-num">${pageLabel}</div>
  </header>`;
}

// ============================================================================
// SLIDE 01: EDITORIAL FULL-BLEED COVER (Korean Ski Mountain Morning)
// ============================================================================
function buildSlide01({ avatar, coverBg }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .bg-photo { object-position: center 45%; }
  .hero {
    position: absolute;
    top: 126px;
    left: 60px;
    right: 60px;
  }
  .kicker {
    font-family: "IBM Plex Mono", monospace;
    font-size: 14px;
    font-weight: 600;
    color: #0d7a58;
    letter-spacing: 0.08em;
    margin-bottom: 12px;
  }
  .headline {
    font-size: 54px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.16;
    letter-spacing: -0.02em;
    margin-bottom: 14px;
  }
  .headline .accent { color: #0d7a58; }
  .subhead {
    font-size: 21px;
    font-weight: 400;
    color: #2f4654;
    line-height: 1.48;
    max-width: 820px;
  }

  .cover-sheet {
    top: 904px;
  }
  .route-strip {
    padding: 22px 30px 18px;
  }
  .rs-label {
    font-family: "IBM Plex Mono", monospace;
    font-size: 12px;
    font-weight: 600;
    color: #5b6e79;
    letter-spacing: 0.08em;
    margin-bottom: 12px;
  }
  .rs-flow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .rs-node {
    flex: 1;
  }
  .rs-code {
    font-size: 20px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.25;
  }
  .rs-sub {
    font-size: 15px;
    color: #516570;
    margin-top: 3px;
  }
  .rs-arrow {
    font-family: "IBM Plex Mono", monospace;
    font-size: 18px;
    font-weight: 600;
    color: #0d7a58;
    flex-shrink: 0;
  }
</style>
</head>
<body>
  <div class="canvas">
    <img class="bg-photo" src="${coverBg}" alt="">
    <div class="sky-veil"></div>

    ${mastheadHtml(avatar, '01 / 04')}

    <section class="hero" data-safe-check="hero">
      <div class="kicker">SEOUL DAY TRIP · SKI SEASON 2026/27</div>
      <h1 class="headline">ไปสกีนอกโซลวันเดียว?<br>เซฟ<span class="accent">สถานีและจุดขึ้นรถกลับ</span><br>ก่อนออกจากเมือง</h1>
      <p class="subhead">สรุปเส้นทางรถไฟไปลานสกีใกล้โซล เช็กลิสต์เซฟข้อมูลออฟไลน์ และวิธีเตรียมเน็ตคลื่นหลักไว้นำทางขากลับครับ</p>
    </section>

    <section class="sheet cover-sheet" data-safe-check="cover-sheet">
      <div class="route-strip">
        <div class="rs-label">EXAMPLE ROUTE · อ้างอิงคู่มือ VISITKOREA ฤดูสกี 2026/27</div>
        <div class="rs-flow">
          <div class="rs-node">
            <div class="rs-code">โซล (Seoul)</div>
            <div class="rs-sub">ขึ้นรถไฟออกนอกเมือง</div>
          </div>
          <div class="rs-arrow">→</div>
          <div class="rs-node">
            <div class="rs-code">สถานี Baegyangni</div>
            <div class="rs-sub">백양리역 · เซฟชื่อเกาหลีไว้</div>
          </div>
          <div class="rs-arrow">→</div>
          <div class="rs-node">
            <div class="rs-code">Elysian Gangchon</div>
            <div class="rs-sub">ต่อรถรับส่งฟรีเข้าลานสกี</div>
          </div>
        </div>
      </div>
      <div class="sheet-foot">
        <span>ปัดขวาดูจุดเช็กตารางรถกลับ &amp; เช็กลิสต์ก่อนออก →</span>
        <span class="dom">esim.whytobe.com/blog/esim-korea/</span>
      </div>
    </section>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 02: ROUTE & RETURN-SHUTTLE GUIDE (Snowy Railway Backdrop)
// ============================================================================
function buildSlide02({ avatar, trainBg }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .bg-photo { object-position: center 58%; }
  .sky-veil { height: 420px; }
  .top-title {
    position: absolute;
    top: 124px;
    left: 60px;
    right: 60px;
  }
  .kicker {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px;
    font-weight: 600;
    color: #0d7a58;
    letter-spacing: 0.08em;
    margin-bottom: 8px;
  }
  .title {
    font-size: 40px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.18;
    letter-spacing: -0.02em;
  }
  .sub {
    font-size: 19px;
    color: #364d5b;
    margin-top: 8px;
  }

  .main-sheet {
    top: 306px;
  }
  .sheet-body {
    padding: 28px 32px 24px;
  }
  .route-timeline {
    display: flex;
    flex-direction: column;
    gap: 0;
  }
  .rt-item {
    display: flex;
    align-items: flex-start;
    gap: 20px;
    padding: 22px 0;
    border-bottom: 1px solid rgba(14, 42, 58, 0.10);
  }
  .rt-item:first-child { padding-top: 4px; }
  .rt-item:last-child { border-bottom: none; padding-bottom: 10px; }
  .rt-badge {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: #0e2a3a;
    color: #ffffff;
    font-family: "IBM Plex Mono", monospace;
    font-size: 16px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 2px;
  }
  .rt-badge.em { background: #0d7a58; }
  .rt-content { flex: 1; }
  .rt-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 6px;
  }
  .rt-title {
    font-size: 24px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.28;
  }
  .rt-tag {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px;
    font-weight: 600;
    color: #5b6e79;
    white-space: nowrap;
  }
  .rt-desc {
    font-size: 18.5px;
    color: #384a55;
    line-height: 1.5;
  }
  .rt-desc b { color: #0e2a3a; font-weight: 700; }

  .weather-box {
    margin-top: 18px;
    padding: 18px 22px;
    background: #fbf5e8;
    border-left: 3px solid #c98216;
    border-radius: 8px;
    font-size: 17.5px;
    line-height: 1.5;
    color: #4a3512;
  }
  .weather-box b { color: #0e2a3a; }
</style>
</head>
<body>
  <div class="canvas">
    <img class="bg-photo" src="${trainBg}" alt="">
    <div class="sky-veil"></div>

    ${mastheadHtml(avatar, '02 / 04')}

    <section class="top-title" data-safe-check="top-title">
      <div class="kicker">ROUTE &amp; RETURN TIMING · ตัวอย่างเส้นทางไปเช้า-เย็นกลับ</div>
      <h1 class="title">โซล → Baegyangni → Elysian Gangchon</h1>
      <p class="sub">เส้นทางรถไฟที่ VISITKOREA แนะนำสำหรับทริปสกี 1 วัน แต่จุดพลาดยอดฮิตคือขากลับ</p>
    </section>

    <section class="sheet main-sheet" data-safe-check="main-sheet">
      <div class="sheet-body">
        <div class="route-timeline">
          <div class="rt-item">
            <div class="rt-badge em">01</div>
            <div class="rt-content">
              <div class="rt-head">
                <div class="rt-title">นั่งรถไฟจากโซลลงสถานี Baegyangni</div>
                <div class="rt-tag">백양리역</div>
              </div>
              <div class="rt-desc">เช็กขบวนและเวลารถไฟจากโซลล่วงหน้าใน <b>Naver Map</b> พร้อมบันทึกชื่อสถานีภาษาเกาหลี <b>백양리역</b> ไว้ในโน้ตและภาพหน้าจอ</div>
            </div>
          </div>

          <div class="rt-item">
            <div class="rt-badge">02</div>
            <div class="rt-content">
              <div class="rt-head">
                <div class="rt-title">ต่อรถรับส่งฟรี (Free Shuttle) เข้าลานสกี</div>
                <div class="rt-tag">SHUTTLE</div>
              </div>
              <div class="rt-desc">เมื่อถึงสถานีให้สังเกตป้ายจุดขึ้นรถรับส่งฟรีของลานสกี และถ่ายรูปป้ายจุดจอดพร้อมตารางเวลารถขากลับไว้ทันที</div>
            </div>
          </div>

          <div class="rt-item">
            <div class="rt-badge">03</div>
            <div class="rt-content">
              <div class="rt-head">
                <div class="rt-title">เผื่อเวลาคืนอุปกรณ์ก่อนรอบรถเที่ยวสุดท้าย</div>
                <div class="rt-tag">RETURN</div>
              </div>
              <div class="rt-desc">ช่วงบ่ายแก่คิวคืนชุดและสกีมักแน่น ควรตั้งนาฬิกาเตือนก่อนรอบรถรับส่งกลับอย่างน้อย <b>45–60 นาที</b> เพื่อไม่พลาดรถไฟกลับโซล</div>
            </div>
          </div>
        </div>

        <div class="weather-box">
          <b>สำคัญก่อนเดินทาง:</b> วันเปิดลานสกีแต่ละแห่งและตารางเที่ยวรถรับส่งกลับ <b>เปลี่ยนได้ตามสภาพอากาศและช่วงฤดูกาล</b> ควรเช็กประกาศทางการของลานก่อนออกเดินทางทุกครั้งครับ
        </div>
      </div>

      <div class="sheet-foot">
        <span>ปัดขวาดูเช็กลิสต์ออฟไลน์ + แอปที่ต้องเตรียม →</span>
        <span class="dom">esim.whytobe.com/blog/esim-korea/</span>
      </div>
    </section>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 03: OFFLINE SAVE + KOREA APPS & NETWORK CHECKLIST
// ============================================================================
function buildSlide03({ avatar, trainBg }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .bg-photo { object-position: center 62%; }
  .sky-veil { height: 420px; }
  .top-title {
    position: absolute;
    top: 124px;
    left: 60px;
    right: 60px;
  }
  .kicker {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px;
    font-weight: 600;
    color: #0d7a58;
    letter-spacing: 0.08em;
    margin-bottom: 8px;
  }
  .title {
    font-size: 40px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.18;
    letter-spacing: -0.02em;
  }
  .sub {
    font-size: 19px;
    color: #364d5b;
    margin-top: 8px;
  }

  .main-sheet {
    top: 306px;
  }
  .sheet-body {
    padding: 26px 32px 24px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .check-card {
    background: #f8f6f0;
    border: 1px solid rgba(14, 42, 58, 0.11);
    border-radius: 14px;
    padding: 20px 24px;
  }
  .check-card.primary {
    background: #eff8f4;
    border-color: rgba(13, 122, 88, 0.28);
  }
  .cc-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
  }
  .cc-title {
    font-size: 23px;
    font-weight: 700;
    color: #0e2a3a;
  }
  .cc-tag {
    font-family: "IBM Plex Mono", monospace;
    font-size: 12.5px;
    font-weight: 600;
    color: #5b6e79;
    white-space: nowrap;
  }
  .check-card.primary .cc-tag { color: #0d7a58; }
  .cc-desc {
    font-size: 18px;
    color: #354752;
    line-height: 1.5;
  }
  .cc-desc b { color: #0e2a3a; font-weight: 700; }
  .naver-bar {
    margin-top: 12px;
    background: #ffffff;
    border: 1px solid rgba(14, 42, 58, 0.14);
    border-radius: 10px;
    padding: 9px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .nb-left {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 16px;
    color: #0e2a3a;
  }
  .nb-badge {
    font-family: "IBM Plex Mono", monospace;
    font-size: 12px;
    font-weight: 600;
    color: #0d7a58;
    background: #e9f7f1;
    border-radius: 5px;
    padding: 2px 7px;
  }
  .nb-right {
    font-family: "IBM Plex Mono", monospace;
    font-size: 12.5px;
    font-weight: 600;
    color: #5b6e79;
    white-space: nowrap;
  }

  .tip-line {
    padding: 14px 20px;
    background: #f4f1ea;
    border-radius: 10px;
    font-size: 16.5px;
    color: #3a4c56;
    line-height: 1.46;
  }
  .tip-line b { color: #0e2a3a; }
</style>
</head>
<body>
  <div class="canvas">
    <img class="bg-photo" src="${trainBg}" alt="">
    <div class="sky-veil"></div>

    ${mastheadHtml(avatar, '03 / 04')}

    <section class="top-title" data-safe-check="top-title">
      <div class="kicker">OFFLINE + REAL-TIME APPS · เตรียมไว้ทั้ง 2 ชั้น</div>
      <h1 class="title">เซฟ 3 อย่างนี้ก่อนขึ้นรถไฟออกนอกโซล</h1>
      <p class="sub">อากาศหนาวทำให้แบตหมดไวและบางช่วงบนเขาอาจสัญญาณอ่อน เตรียมให้พร้อมตั้งแต่อยู่ในเมือง</p>
    </section>

    <section class="sheet main-sheet" data-safe-check="main-sheet">
      <div class="sheet-body">
        <div class="check-card primary">
          <div class="cc-top">
            <div class="cc-title">1. แคปชื่อสถานี + จุดนัดรถกลับเก็บแบบออฟไลน์</div>
            <div class="cc-tag">OFFLINE BACKUP</div>
          </div>
          <div class="cc-desc">เซฟภาพชื่อสถานีภาษาเกาหลี <b>백양리역 (Baegyangni)</b> ตารางเวลารถรับส่งกลับ และที่อยู่โรงแรมในโซลไว้ในอัลบั้มโปรด หยิบให้เจ้าหน้าที่ดูได้ทันทีแม้ไม่มีสัญญาณ</div>
        </div>

        <div class="check-card">
          <div class="cc-top">
            <div class="cc-title">2. ใช้ Naver Map / KakaoMap คู่คลื่นหลัก SK Telecom 5G</div>
            <div class="cc-tag">REAL-TIME TRANSIT</div>
          </div>
          <div class="cc-desc">Google Maps ในเกาหลีใต้นำทางเดินเท้าและรถไฟได้ไม่ครบ ควรใช้ <b>Naver Map</b> หรือ <b>KakaoMap</b><br>เช็กรอบรถไฟสดและทักนัดเพื่อนได้สะดวกตลอดการเดินทางออกนอกเมือง</div>
          <div class="naver-bar">
            <div class="nb-left"><span class="nb-badge">NAVER MAP</span><span><b>백양리역</b> · Baegyangni Station → Elysian Gangchon</span></div>
            <div class="nb-right">LIVE TRANSIT · 5G</div>
          </div>
        </div>

        <div class="check-card">
          <div class="cc-top">
            <div class="cc-title">3. ลง CatchTable Global ไว้จองร้านมื้อเย็นหลังกลับโซล</div>
            <div class="cc-tag">NO 010 NEEDED</div>
          </div>
          <div class="cc-desc">eSIM ท่องเที่ยวส่วนใหญ่เป็นเน็ตล้วน ไม่มีเบอร์ 010 แอป <b>CatchTable Global</b> สมัครด้วยอีเมลเพื่อจองคิวร้านดังได้ (ถ้าต้องโทร/รับ SMS เกาหลี 010 ให้เลือกซิมมีเบอร์ที่สนามบิน)</div>
        </div>

        <div class="tip-line">
          <b>ทริคหน้าหนาว:</b> พกพาวเวอร์แบงก์ไว้ในกระเป๋าเสื้อด้านในที่อุ่น เพราะอุณหภูมิติดลบทำให้แบตมือถือลดเร็วกว่าปกติครับ
        </div>
      </div>

      <div class="sheet-foot">
        <span>ปัดขวาดูตัวเลือก eSIM เกาหลีคลื่น SK Telecom 5G + โค้ดลด →</span>
        <span class="dom">esim.whytobe.com/blog/esim-korea/</span>
      </div>
    </section>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 04: KOREA eSIM COMPARISON + CODES + TRANSPARENT DISCLOSURE
// ============================================================================
function buildSlide04({ avatar, coverBg }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_HEAD}
<style>
  ${SHARED_CSS}
  .bg-photo { object-position: center 45%; }
  .sky-veil { height: 420px; }
  .top-title {
    position: absolute;
    top: 124px;
    left: 60px;
    right: 60px;
  }
  .kicker {
    font-family: "IBM Plex Mono", monospace;
    font-size: 13px;
    font-weight: 600;
    color: #0d7a58;
    letter-spacing: 0.08em;
    margin-bottom: 8px;
  }
  .title {
    font-size: 40px;
    font-weight: 700;
    color: #0e2a3a;
    line-height: 1.18;
    letter-spacing: -0.02em;
  }
  .sub {
    font-size: 19px;
    color: #364d5b;
    margin-top: 8px;
  }

  .main-sheet {
    top: 300px;
  }
  .ledger {
    padding: 20px 32px 14px;
  }
  .ledger-row {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 16px;
    align-items: center;
    padding: 20px 20px;
    border-bottom: 1px solid rgba(14, 42, 58, 0.10);
  }
  .ledger-row:last-child { border-bottom: none; }
  .ledger-row.featured {
    background: #eff8f4;
    border: 1px solid rgba(13, 122, 88, 0.28);
    border-radius: 14px;
    margin-bottom: 8px;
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
    color: #465863;
    margin-top: 5px;
    line-height: 1.44;
  }
  .lr-price-col {
    text-align: right;
    min-width: 176px;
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
  .ledger-row.featured .lr-price { color: #0d7a58; }
  .lr-sub {
    font-size: 14px;
    color: #5c6d77;
    margin-top: 4px;
  }

  .preflight-strip {
    margin: 4px 32px 18px;
    padding: 16px 22px;
    background: #f6f3ec;
    border: 1px solid rgba(14, 42, 58, 0.11);
    border-radius: 12px;
    font-size: 16.5px;
    line-height: 1.48;
    color: #2f424d;
  }
  .preflight-strip b { color: #0e2a3a; }

  .cta-block {
    padding: 18px 32px 20px;
    background: #fcfaf5;
    border-top: 1px solid rgba(14, 42, 58, 0.10);
  }
  .cta-url {
    font-size: 19px;
    font-weight: 700;
    color: #0e2a3a;
    margin-bottom: 6px;
  }
  .cta-url code {
    font-family: "IBM Plex Mono", monospace;
    font-size: 17px;
    font-weight: 600;
    color: #0d7a58;
  }
  .cta-disc {
    font-size: 15px;
    color: #556771;
    line-height: 1.44;
  }
</style>
</head>
<body>
  <div class="canvas">
    <img class="bg-photo" src="${coverBg}" alt="">
    <div class="sky-veil"></div>

    ${mastheadHtml(avatar, '04 / 04')}

    <section class="top-title" data-safe-check="top-title">
      <div class="kicker">KOREA eSIM OPTIONS · สำหรับดูรอบรถสดนอกเมือง</div>
      <h1 class="title">เทียบทางเลือกเน็ตเกาหลี (SK Telecom 5G)</h1>
      <p class="sub">ติดตั้งให้เสร็จจากไทยก่อนบิน เปิดใช้ทันทีเมื่อถึงอินชอนหรือกิมโป</p>
    </section>

    <section class="sheet main-sheet" data-safe-check="main-sheet">
      <div class="ledger">
        <div class="ledger-row featured">
          <div>
            <div class="lr-kicker">RECOMMENDED · 5 GB / 7 วัน · SK TELECOM 5G</div>
            <div class="lr-name">Airalo 짱 Jjang (เกาหลีใต้)</div>
            <div class="lr-meta">แชร์ Hotspot ได้ · วันเริ่มนับเมื่อจับสัญญาณจริง · โค้ดลด 15%: <span class="keycap em">NEWTOAIRALO15</span></div>
          </div>
          <div class="lr-price-col">
            <div class="lr-strike">฿350</div>
            <div class="lr-price">~฿298</div>
            <div class="lr-sub">ลูกค้าใหม่ · จ่ายบัตร</div>
          </div>
        </div>

        <div class="ledger-row">
          <div>
            <div class="lr-name">Vacay eSIM เกาหลี (เมนูไทย · จ่าย PromptPay)</div>
            <div class="lr-meta">โปร 1–31 ธ.ค. ใส่ครบ 2 โค้ด: <span class="keycap">12DECAFF</span> ลด 12% (ขั้นต่ำ ฿199) + <span class="keycap">THAF-TIWE</span> ลดเพิ่ม 5%</div>
          </div>
          <div class="lr-price-col">
            <div class="lr-price" style="font-size:22px;">PromptPay</div>
            <div class="lr-sub">แบรนด์ไทย · ใช้งานง่าย</div>
          </div>
        </div>

        <div class="ledger-row">
          <div>
            <div class="lr-name">ตารางเทียบครบ 5 ค่ายบนเว็บ</div>
            <div class="lr-meta">เทียบงบประหยัด (SimOptions เริ่ม ~฿51) · 10 GB (Ubigi ~฿408) · Unlimited 7 วัน (฿944)</div>
          </div>
          <div class="lr-price-col">
            <div class="lr-price" style="font-size:24px;"><span style="font-family:'LINE Seed Sans TH',sans-serif;font-weight:700;">เริ่ม</span> ~฿51</div>
            <div class="lr-sub">ดูเงื่อนไข Hotspot ครบ</div>
          </div>
        </div>
      </div>

      <div class="preflight-strip">
        <b>เช็กก่อนซื้อ:</b> กด <span class="keycap">*#06#</span> ดูเลข <b>EID</b> · เปิดซิมไทยรับ OTP โดย <b>ปิด Data Roaming ซิมไทย</b> และใช้เน็ตจาก eSIM
      </div>

      <div class="cta-block">
        <div class="cta-url">อ่านตารางเทียบ 5 ค่ายฉบับเต็ม → <code>esim.whytobe.com/blog/esim-korea/</code></div>
        <div class="cta-disc">หมายเหตุ: บทความและโค้ดส่วนลดมีลิงก์ affiliate ที่ทีมอาจได้รับค่าคอม · ตรวจราคา Airalo 24 พ.ย. 2569 กรุณาเช็กราคาและสถานะลานสกีล่าสุดก่อนเดินทางครับ</div>
      </div>

      <div class="sheet-foot">
        <span>เซฟโพสต์นี้ไว้ดูวันไปสกีนอกโซล · ลิงก์เต็มอยู่ในคอมเมนต์</span>
        <span class="dom">ซิมไปไหน · SimPaiNai</span>
      </div>
    </section>
  </div>
</body>
</html>`;
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const avatar = getBrandAvatar();
  const coverBg = toDataUri(join(SRC_DIR, 'korea-ski-cover.jpg'));
  const trainBg = toDataUri(join(SRC_DIR, 'korea-ski-train.jpg'));

  const slides = [
    { file: 'slide-01.png', html: buildSlide01({ avatar, coverBg }) },
    { file: 'slide-02.png', html: buildSlide02({ avatar, trainBg }) },
    { file: 'slide-03.png', html: buildSlide03({ avatar, trainBg }) },
    { file: 'slide-04.png', html: buildSlide04({ avatar, coverBg }) },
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
