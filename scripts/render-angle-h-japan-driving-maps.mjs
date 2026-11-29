#!/usr/bin/env node
/**
 * Pack 1 — Angle H: "ขับรถเที่ยวญี่ปุ่น อย่าปักหมุดแค่ชื่อที่เที่ยว"
 * Style: Style B — Boarding Pass + Practical Road-Trip Checklist
 * Source of truth:
 *   - docs/idea-backlog.md (Nov 28 scan: Blueplanet parking pin, Google Maps Offline docs, Toyota Rent a Car navi guide)
 *   - src/content/blog/esim-japan.md & esim-japan-how-many-gb.md (verified 24–28 Nov 2026)
 * Format: 4:5 (1080x1350) — Strict Real-Device iPhone 15 Pro Max Safe Zone
 *   - ALL critical text, cards, coupons & URLs inside y = 60..1160, x = 56..1024
 *   - Bottom 190px (y = 1160..1350) clean background only, ZERO fake buttons, ZERO overclaims
 * Output: assets/carousels/angle-h-japan-driving-maps/slide-01.png .. slide-04.png
 */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import {
  PROJECT_ROOT,
  DEFAULT_PLAYWRIGHT_PATH,
  FONTS_LINK,
  toDataUri,
  getBrandAvatar,
} from './lib/carousel-kit.mjs';

const require = createRequire(import.meta.url);
const OUT_DIR = join(PROJECT_ROOT, 'assets/carousels/angle-h-japan-driving-maps');

const SHARED_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1080px;
    height: 1350px;
    overflow: hidden;
    font-family: "Anuphan", "Kanit", sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }
  .canvas {
    position: relative;
    width: 1080px;
    height: 1350px;
    overflow: hidden;
    background:
      radial-gradient(circle at 12% 10%, rgba(15, 164, 122, 0.14) 0%, transparent 42%),
      radial-gradient(circle at 88% 82%, rgba(232, 161, 61, 0.16) 0%, transparent 44%),
      radial-gradient(#c6d6d2 1.4px, transparent 1.4px),
      #f2f6f5;
    background-size: 100% 100%, 100% 100%, 26px 26px, 100% 100%;
    color: #0e2a3a;
  }
  .topbar {
    position: absolute;
    top: 62px;
    left: 56px;
    right: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand-pill {
    display: inline-flex; align-items: center; gap: 11px;
    background: #ffffff; border: 2px solid #d3e1de;
    padding: 6px 18px 6px 8px; border-radius: 999px;
    box-shadow: 0 6px 16px rgba(14, 42, 58, 0.08);
  }
  .brand-pill img {
    width: 40px; height: 40px; border-radius: 50%; object-fit: cover;
    border: 2px solid #0fa47a;
  }
  .brand-pill span {
    font-family: "Kanit", sans-serif; font-size: 22px; font-weight: 800; color: #0e2a3a;
  }
  .slide-badge {
    font-family: "JetBrains Mono", monospace; font-size: 18px; font-weight: 800;
    color: #ffffff; background: #0e2a3a;
    padding: 8px 18px; border-radius: 999px; letter-spacing: 1px;
  }
  .sticker-outline {
    filter:
      drop-shadow(4px 0 0 #ffffff)
      drop-shadow(-4px 0 0 #ffffff)
      drop-shadow(0 4px 0 #ffffff)
      drop-shadow(0 -4px 0 #ffffff)
      drop-shadow(0 10px 16px rgba(14, 42, 58, 0.22));
  }
  .header-banner {
    position: absolute;
    top: 128px;
    left: 56px;
    right: 56px;
    background: linear-gradient(120deg, #0e2a3a 0%, #153c52 100%);
    border-radius: 24px;
    padding: 18px 26px;
    color: #ffffff;
    box-shadow: 0 14px 30px rgba(14, 42, 58, 0.16);
    overflow: hidden;
  }
  .header-watermark {
    position: absolute; right: 26px; top: 14px;
    font-family: "JetBrains Mono", monospace; font-size: 36px; font-weight: 800;
    letter-spacing: 2px; color: rgba(255, 255, 255, 0.08); pointer-events: none;
  }
  .hb-tag {
    display: inline-flex; align-items: center;
    background: rgba(15, 164, 122, 0.25); border: 1.5px solid #4ef2be; color: #8bf7d2;
    font-family: "JetBrains Mono", monospace; font-size: 14px; font-weight: 800;
    padding: 3px 13px; border-radius: 999px; margin-bottom: 7px;
  }
  .header-banner h1 {
    font-family: "Kanit", sans-serif; font-size: 40px; font-weight: 900; line-height: 1.15; margin-bottom: 4px;
  }
  .header-banner h1 .gold { color: #ffd166; }
  .header-banner h1 .mint { color: #4ef2be; }
  .header-banner p { font-size: 19px; font-weight: 600; color: #cde3ec; }
  .safe-footer {
    position: absolute;
    left: 56px;
    right: 56px;
    top: 1122px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: "Kanit", sans-serif;
    font-size: 21px;
    font-weight: 700;
    color: #0b7a5b;
  }
  .safe-footer .dom {
    font-family: "JetBrains Mono", monospace; font-size: 17px; font-weight: 800; color: #4d6876;
  }
`;

function topbarHtml(avatar, label) {
  return `<header class="topbar" data-safe-check="topbar">
    <div class="brand-pill">
      <img src="${avatar}" alt="">
      <span>ซิมไปไหน · SimPaiNai</span>
    </div>
    <div class="slide-badge">${label}</div>
  </header>`;
}

// ============================================================================
// SLIDE 01: BOARDING PASS COVER + 3-STEP ROAD TRIP PIN SYSTEM
// ============================================================================
function buildSlide01({ avatar, piTua, simPok }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_LINK}
<style>
  ${SHARED_CSS}
  .boarding-card {
    position: absolute;
    top: 130px;
    left: 56px;
    right: 56px;
    background: #ffffff;
    border-radius: 28px;
    box-shadow: 0 18px 44px rgba(14, 42, 58, 0.14);
    border: 2px solid #d5e2df;
    overflow: hidden;
  }
  .bp-head {
    background: linear-gradient(115deg, #0e2a3a 0%, #163d52 100%);
    padding: 16px 26px;
    display: flex; align-items: center; justify-content: space-between;
    color: #ffffff;
  }
  .bp-route { display: flex; align-items: center; gap: 14px; }
  .bp-code { font-family: "JetBrains Mono", monospace; font-size: 28px; font-weight: 800; line-height: 1; }
  .bp-city { font-size: 14px; color: #9ec0ce; margin-top: 3px; }
  .bp-plane { font-family: "JetBrains Mono", monospace; font-size: 17px; color: #ffd166; letter-spacing: 2px; }
  .bp-badges { display: flex; gap: 8px; }
  .bp-mini {
    background: rgba(255, 255, 255, 0.10); border: 1px solid rgba(255, 255, 255, 0.22);
    border-radius: 10px; padding: 5px 12px; text-align: center;
  }
  .bp-mini .k { font-family: "JetBrains Mono", monospace; font-size: 11px; color: #9fd5c4; }
  .bp-mini .v { font-family: "Kanit", sans-serif; font-size: 17px; font-weight: 800; color: #ffd166; }

  .bp-body { padding: 20px 26px 18px; }
  .bp-title-wrap { text-align: center; margin-bottom: 18px; }
  .kicker-chip {
    display: inline-block; background: #fff6e0; border: 1.5px solid #e8a13d; color: #8c5200;
    font-family: "Kanit", sans-serif; font-size: 18px; font-weight: 800;
    padding: 3px 16px; border-radius: 999px; margin-bottom: 10px;
  }
  .bp-title { font-family: "Kanit", sans-serif; font-size: 46px; font-weight: 900; color: #0e2a3a; line-height: 1.15; }
  .bp-title .hl {
    color: #0b7a5b;
    background: linear-gradient(180deg, transparent 62%, rgba(255, 209, 102, 0.62) 62%);
    padding: 0 8px;
  }
  .bp-sub { font-family: "Kanit", sans-serif; font-size: 21px; font-weight: 700; color: #365261; margin-top: 7px; }

  .timeline-box {
    background: #f5faf8; border: 2px solid #d5e5e1; border-radius: 22px;
    padding: 18px 16px; margin-bottom: 14px;
  }
  .tl-eyebrow {
    text-align: center; font-family: "JetBrains Mono", monospace;
    font-size: 14px; font-weight: 800; color: #0b7a5b; letter-spacing: 1px; margin-bottom: 12px;
  }
  .tl-row { display: flex; align-items: stretch; justify-content: space-between; gap: 10px; }
  .tl-node {
    flex: 1; background: #ffffff; border: 1.8px solid #d5e2df; border-radius: 16px;
    padding: 14px 11px; text-align: center; box-shadow: 0 6px 14px rgba(14, 42, 58, 0.05);
  }
  .tl-node.n-amber { border-color: #e8a13d; background: #fffdf6; }
  .tl-node.n-green { border-color: #0fa47a; background: #f3fcf9; }
  .tl-step {
    display: inline-flex; align-items: center; justify-content: center;
    width: 34px; height: 34px; border-radius: 10px;
    font-family: "JetBrains Mono", monospace; font-size: 17px; font-weight: 800; margin-bottom: 7px;
  }
  .st-navy { background: #0e2a3a; color: #ffd166; }
  .st-amber { background: #e8a13d; color: #0e2a3a; }
  .st-green { background: #0fa47a; color: #ffffff; }
  .tl-title { font-family: "Kanit", sans-serif; font-size: 22px; font-weight: 900; color: #0e2a3a; line-height: 1.15; }
  .tl-en { font-family: "JetBrains Mono", monospace; font-size: 11px; font-weight: 700; color: #567382; margin: 3px 0 6px; }
  .tl-desc { font-size: 16px; font-weight: 600; color: #2b4757; line-height: 1.35; }
  .tl-arrow {
    display: flex; align-items: center; justify-content: center;
    font-family: "Kanit", sans-serif; font-size: 26px; font-weight: 900; color: #0fa47a; flex-shrink: 0;
  }

  .bp-tear {
    border-top: 2px dashed #c8d9d4; padding: 16px 26px 18px;
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
    background: #fbfdfc;
  }
  .tear-left { flex: 1; font-family: "Kanit", sans-serif; font-size: 22px; font-weight: 800; color: #0e2a3a; line-height: 1.3; }
  .tear-left b { color: #0b7a5b; }
  .tear-left small { display: block; font-family: "Anuphan", sans-serif; font-size: 17px; font-weight: 600; color: #4a6675; margin-top: 3px; }
  .tear-duo { display: flex; align-items: flex-end; gap: 4px; flex-shrink: 0; }
  .tear-pi { width: 124px; }
  .tear-cat { width: 102px; }
</style>
</head>
<body>
  <div class="canvas">
    ${topbarHtml(avatar, 'PASS 01 / 04')}

    <section class="boarding-card" data-safe-check="boarding-card">
      <div class="bp-head">
        <div class="bp-route">
          <div><div class="bp-code">RENT</div><div class="bp-city">รับรถเช่าญี่ปุ่น</div></div>
          <div class="bp-plane">--- ▸ ---</div>
          <div><div class="bp-code">ROAD</div><div class="bp-city">ขับเที่ยวนอกเมือง</div></div>
        </div>
        <div class="bp-badges">
          <div class="bp-mini"><div class="k">SAVE</div><div class="v">3 จุดกันหลง</div></div>
          <div class="bp-mini"><div class="k">GUIDE</div><div class="v">GPS + เน็ตสด</div></div>
        </div>
      </div>

      <div class="bp-body">
        <div class="bp-title-wrap">
          <div class="kicker-chip">★ ทริคขับรถเที่ยวญี่ปุ่น · เซฟไว้เช็กก่อนรับรถเช่า!</div>
          <div class="bp-title">ขับรถเที่ยวญี่ปุ่น<br><span class="hl">อย่าปักหมุดแค่ชื่อที่เที่ยว</span></div>
          <div class="bp-sub">ปักผิดแอปอาจพาเข้าซอยคนเดิน · แถม Offline Maps ไม่มีจราจรสด!</div>
        </div>

        <div class="timeline-box">
          <div class="tl-eyebrow">ROAD-TRIP PREP · 3 สิ่งที่ควรเซฟก่อนขับออกจากศูนย์เช่ารถ</div>
          <div class="tl-row">
            <div class="tl-node">
              <div class="tl-step st-navy">01</div>
              <div class="tl-title">ปัก “ลานจอดรถ”</div>
              <div class="tl-en">PARKING LOT PIN</div>
              <div class="tl-desc">ปักชื่อลานจอดแทนชื่อที่เที่ยว<br>กันหลุดเข้าซอยคนเดิน/ผิดฝั่ง</div>
            </div>
            <div class="tl-arrow">→</div>
            <div class="tl-node n-amber">
              <div class="tl-step st-amber">02</div>
              <div class="tl-title">เบอร์โทร/MAPCODE</div>
              <div class="tl-en">IN-CAR GPS NAVI</div>
              <div class="tl-desc">จดไว้กรอกจอรถเช่าญี่ปุ่น<br>แม่นและไวในรุ่นที่รองรับ</div>
            </div>
            <div class="tl-arrow">→</div>
            <div class="tl-node n-green">
              <div class="tl-step st-green">03</div>
              <div class="tl-title">Offline + เน็ตสด</div>
              <div class="tl-en">LIVE TRAFFIC DATA</div>
              <div class="tl-desc">Offline กันอับสัญญาณ<br>แต่เช็กรถติด/ทางปิดต้องมีเน็ต</div>
            </div>
          </div>
        </div>
      </div>

      <div class="bp-tear">
        <div class="tear-left">
          เตรียม 3 อย่างนี้ตั้งแต่ก่อนรับรถ: <b>ขับลื่นไม่หลงทางเข้า</b>
          <small>อัปเดตทริคจริงจากสายขับรถญี่ปุ่น + คู่มือ Google Maps &amp; Toyota Rent a Car</small>
        </div>
        <div class="tear-duo">
          <img class="tear-pi sticker-outline" src="${piTua}" alt="">
          <img class="tear-cat sticker-outline" src="${simPok}" alt="">
        </div>
      </div>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span>ปัดขวาดูรายละเอียด 3 จุดต้องเซฟ + ข้อจำกัด Offline Maps →</span>
      <span class="dom">esim.whytobe.com</span>
    </footer>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 02: 3 THINGS TO SAVE BEFORE DRIVING (Parking Pin, Phone/MAPCODE, Offline)
// ============================================================================
function buildSlide02({ avatar }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_LINK}
<style>
  ${SHARED_CSS}
  .cards {
    position: absolute;
    top: 318px;
    left: 56px;
    right: 56px;
    display: flex;
    flex-direction: column;
    gap: 22px;
  }
  .tip-card {
    background: #ffffff;
    border: 2px solid #d5e2df;
    border-left: 10px solid #0fa47a;
    border-radius: 22px;
    padding: 23px 26px;
    box-shadow: 0 10px 24px rgba(14, 42, 58, 0.08);
  }
  .tip-card.amber { border-left-color: #e8a13d; }
  .tip-card.navy { border-left-color: #0e2a3a; }
  .tc-head {
    display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 6px;
  }
  .tc-title { font-family: "Kanit", sans-serif; font-size: 27px; font-weight: 900; color: #0e2a3a; line-height: 1.2; }
  .tc-pill {
    font-family: "JetBrains Mono", monospace; font-size: 13px; font-weight: 800;
    padding: 4px 12px; border-radius: 999px; flex-shrink: 0;
  }
  .p-green { background: #dff8ef; color: #0b7a5b; }
  .p-amber { background: #fff0d1; color: #8c4d00; }
  .p-navy { background: #e3edf3; color: #0e2a3a; }
  .tc-desc { font-size: 19.5px; font-weight: 600; color: #2f4b5a; line-height: 1.4; }
  .tc-desc b { color: #0e2a3a; font-weight: 700; }
  .tc-note {
    margin-top: 8px; background: #f4faf7; border: 1.5px solid #cde5dc;
    border-radius: 12px; padding: 8px 14px;
    font-size: 17.5px; font-weight: 700; color: #0b664d; line-height: 1.35;
  }
  .tc-note.amber-bg { background: #fff8e8; border-color: #f0ca86; color: #824900; }
  .tc-note.navy-bg { background: #eef4f7; border-color: #c2d4df; color: #193b4f; }
</style>
</head>
<body>
  <div class="canvas">
    ${topbarHtml(avatar, 'PASS 02 / 04')}

    <section class="header-banner" data-safe-check="header">
      <div class="header-watermark">3 PINS</div>
      <div class="hb-tag">PRE-DRIVE CHECKLIST · เซฟให้ครบก่อนรับรถ</div>
      <h1>เซฟ <span class="gold">3 อย่างนี้</span> ก่อนขับออกจากศูนย์เช่ารถ</h1>
      <p>แก้ปัญหานำทางพาเข้าผิดทาง พิมพ์ชื่อสถานที่ในรถไม่ได้ และอับสัญญาณในหุบเขา</p>
    </section>

    <section class="cards" data-safe-check="cards">
      <div class="tip-card">
        <div class="tc-head">
          <div class="tc-title">1. ปักหมุด “ลานจอดรถ” แทนชื่อที่เที่ยว</div>
          <span class="tc-pill p-green">PARKING PIN</span>
        </div>
        <div class="tc-desc">ปักชื่อวัด ศาลเจ้า หรือจุดชมวิวตรง ๆ แอปมักพาไปประตูคนเดินหรือถนนห้ามรถเข้า → ให้ค้นหา <b>“[ชื่อสถานที่] Parking”</b> แล้วเซฟหมุดลานจอดไว้ใน List ก่อนเดินทาง</div>
        <div class="tc-note">ทริคเสริม: ซูมเช็กทางเข้าลานจอดใน Street View ก่อนออกรถ จะไม่พลาดเลนเลี้ยว</div>
      </div>

      <div class="tip-card amber">
        <div class="tc-head">
          <div class="tc-title">2. เก็บ “เบอร์โทรสถานที่” หรือ “MAPCODE”</div>
          <span class="tc-pill p-amber">TOYOTA NAVI</span>
        </div>
        <div class="tc-desc">จอ GPS ติดรถเช่าญี่ปุ่น (เช่น Toyota Rent a Car) พิมพ์ชื่อภาษาอังกฤษยาก แต่หลายรุ่นกรอก <b>เบอร์โทรศัพท์</b> หรือ <b>รหัส MAPCODE</b> เพื่อปักพิกัดได้ทันที</div>
        <div class="tc-note amber-bg">เช็กหน้าเคาน์เตอร์รับรถว่าจอรถคันที่ได้รองรับกรอกเบอร์โทร / MAPCODE หรือ Apple CarPlay ไหม</div>
      </div>

      <div class="tip-card navy">
        <div class="tc-head">
          <div class="tc-title">3. โหลด Google Maps แบบ Offline ให้ครบทั้งเส้นทาง</div>
          <span class="tc-pill p-navy">BACKUP PLAN</span>
        </div>
        <div class="tc-desc">โหลดแผนที่จังหวัดและถนนระหว่างเมืองผ่าน Wi-Fi ไว้เป็น <b>แผนสำรอง</b> เผื่อช่วงขับลอดอุโมงค์ยาวหรือขึ้นเขาที่สัญญาณอ่อน</div>
        <div class="tc-note navy-bg">Google ระบุชัด: แผนที่ออฟไลน์ใช้นำทางขับรถได้เฉพาะพื้นที่ที่โหลดครบ แต่มีข้อจำกัดสำคัญหน้าถัดไป →</div>
      </div>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span>ปัดขวาเช็ก: โหลด Offline Maps แล้ว ยังจำเป็นต้องมีเน็ตไหม? →</span>
      <span class="dom">2 / 4</span>
    </footer>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 03: OFFLINE MAPS VS LIVE TRAFFIC (Google Maps Official Docs)
// ============================================================================
function buildSlide03({ avatar, nongChip }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_LINK}
<style>
  ${SHARED_CSS}
  .cmp-grid {
    position: absolute;
    top: 316px;
    left: 56px;
    right: 56px;
    display: flex;
    gap: 18px;
  }
  .cmp-col {
    flex: 1;
    background: #ffffff;
    border-radius: 24px;
    border: 2px solid #d5e2df;
    overflow: hidden;
    box-shadow: 0 12px 26px rgba(14, 42, 58, 0.08);
    display: flex;
    flex-direction: column;
  }
  .cmp-col.offline { border-color: #f0b8b8; }
  .cmp-col.online { border-color: #79d8ba; }
  .cmp-head {
    padding: 18px 22px;
    color: #ffffff;
  }
  .cmp-head.off { background: linear-gradient(120deg, #7f1d1d 0%, #991b1b 100%); }
  .cmp-head.on  { background: linear-gradient(120deg, #0b7a5b 0%, #0fa47a 100%); }
  .ch-tag {
    font-family: "JetBrains Mono", monospace; font-size: 13px; font-weight: 800;
    opacity: 0.9; letter-spacing: 0.8px; margin-bottom: 4px;
  }
  .ch-title { font-family: "Kanit", sans-serif; font-size: 28px; font-weight: 900; line-height: 1.15; }
  .cmp-body {
    padding: 22px 22px 24px;
    display: flex;
    flex-direction: column;
    gap: 18px;
    flex: 1;
  }
  .pt {
    display: flex; align-items: flex-start; gap: 12px;
    font-size: 19.5px; font-weight: 600; color: #243f4e; line-height: 1.4;
  }
  .pt b { color: #0e2a3a; font-weight: 700; }
  .ic {
    width: 28px; height: 28px; border-radius: 8px;
    display: inline-flex; align-items: center; justify-content: center;
    font-family: "Kanit", sans-serif; font-size: 17px; font-weight: 900;
    flex-shrink: 0; margin-top: 2px;
  }
  .ic-ok { background: #dff8ef; color: #0b7a5b; }
  .ic-no { background: #fee2e2; color: #b91c1c; }

  .summary-bar {
    position: absolute;
    top: 846px;
    left: 56px;
    width: 756px;
    background: linear-gradient(120deg, #0e2a3a 0%, #144356 100%);
    color: #ffffff;
    border-radius: 22px;
    padding: 22px 26px;
    box-shadow: 0 14px 28px rgba(14, 42, 58, 0.20);
  }
  .sum-k { font-family: "Kanit", sans-serif; font-size: 17px; font-weight: 800; color: #8bf7d2; margin-bottom: 5px; }
  .sum-v { font-family: "Kanit", sans-serif; font-size: 25px; font-weight: 900; line-height: 1.32; }
  .sum-v span { color: #ffd166; }

  .chip-pos { position: absolute; right: 56px; top: 822px; width: 162px; pointer-events: none; }
</style>
</head>
<body>
  <div class="canvas">
    ${topbarHtml(avatar, 'PASS 03 / 04')}

    <section class="header-banner" data-safe-check="header">
      <div class="header-watermark">LIVE MAPS</div>
      <div class="hb-tag">GOOGLE MAPS OFFICIAL DOCS · รู้ข้อจำกัดก่อนออกถนนจริง</div>
      <h1>โหลด <span class="gold">Offline Maps</span> แล้ว <span class="mint">ต้องมีเน็ตไหม?</span></h1>
      <p>แผนที่ออฟไลน์ช่วยได้แค่พื้นฐาน แต่ไม่มีข้อมูลจราจรสดและการเปลี่ยนเส้นทางอัตโนมัติ</p>
    </section>

    <section class="cmp-grid" data-safe-check="compare">
      <div class="cmp-col offline">
        <div class="cmp-head off">
          <div class="ch-tag">OFFLINE MAPS · ไม่มีเน็ต</div>
          <div class="ch-title">แผนที่ออฟไลน์อย่างเดียว</div>
        </div>
        <div class="cmp-body">
          <div class="pt"><span class="ic ic-ok">✓</span><div>นำทางขับรถได้ <b>เฉพาะเขตที่โหลดครบทั้งเส้นทาง</b></div></div>
          <div class="pt"><span class="ic ic-no">✕</span><div><b>ไม่มีข้อมูลจราจรสด</b> (No Live Traffic) ไม่รู้ว่าข้างหน้ารถติดหนัก</div></div>
          <div class="pt"><span class="ic ic-no">✕</span><div><b>ไม่คำนวณทางเลี่ยงอัตโนมัติ</b> (No Dynamic Rerouting) เจอถนนปิด/ซ่อมทางต้องเดาเอง</div></div>
          <div class="pt"><span class="ic ic-no">✕</span><div>ค้นลานจอดสำรอง ร้านเปิดจริง หรือปั๊มใกล้ตัวระหว่างทางไม่ได้</div></div>
        </div>
      </div>

      <div class="cmp-col online">
        <div class="cmp-head on">
          <div class="ch-tag">LIVE DATA · มีเน็ต eSIM</div>
          <div class="ch-title">เปิดเน็ตสด + Offline สำรอง</div>
        </div>
        <div class="cmp-body">
          <div class="pt"><span class="ic ic-ok">✓</span><div>ดู <b>สภาพจราจรและทางปิดเรียลไทม์</b> บนทางด่วนและถนนต่างจังหวัด</div></div>
          <div class="pt"><span class="ic ic-ok">✓</span><div><b>สลับเส้นทางเลี่ยงรถติดอัตโนมัติ</b> ลดเวลารถติดระหว่างทริป</div></div>
          <div class="pt"><span class="ic ic-ok">✓</span><div>ค้นหาลานจอดใหม่ ปั๊มน้ำมัน จุดพักรถ และแปลป้ายจราจรได้ทันที</div></div>
          <div class="pt"><span class="ic ic-ok">✓</span><div>ใช้คู่กับ Offline Maps = ขับผ่านอุโมงค์หรือหุบเขาก็ยังอุ่นใจ</div></div>
        </div>
      </div>
    </section>

    <section class="summary-bar" data-safe-check="summary">
      <div class="sum-k">สูตรลงตัวสำหรับสายโร้ดทริปญี่ปุ่น</div>
      <div class="sum-v">โหลด Offline ไว้กันอับสัญญาณ + <span>ติด eSIM ญี่ปุ่นไว้ดูจราจรสด &amp; เลี่ยงทางปิดได้ทั้งทริป</span></div>
    </section>

    <img class="chip-pos sticker-outline" src="${nongChip}" alt="">

    <footer class="safe-footer" data-safe-check="footer">
      <span>ปัดขวาดูสเปก eSIM ญี่ปุ่นสำหรับขับรถ (คลื่นใหญ่ + โค้ดส่วนลด) →</span>
      <span class="dom">3 / 4</span>
    </footer>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 04: JAPAN ROAD TRIP ESIM CHECKLIST + NATIVE AFFILIATE CTA
// ============================================================================
function buildSlide04({ avatar, piTua, simPok }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_LINK}
<style>
  ${SHARED_CSS}
  .summary-card {
    position: absolute;
    top: 130px;
    left: 56px;
    right: 56px;
    background: #ffffff;
    border: 2px solid #d5e2df;
    border-radius: 28px;
    box-shadow: 0 18px 42px rgba(14, 42, 58, 0.12);
    overflow: hidden;
  }
  .sc-head {
    background: linear-gradient(120deg, #0e2a3a 0%, #153c52 100%);
    padding: 20px 26px;
    color: #ffffff;
    position: relative;
  }
  .sc-wm {
    position: absolute; right: 26px; top: 14px;
    font-family: "JetBrains Mono", monospace; font-size: 34px; font-weight: 800;
    color: rgba(255, 255, 255, 0.08);
  }
  .sc-tag {
    display: inline-block; background: rgba(15, 164, 122, 0.25);
    border: 1.5px solid #4ef2be; color: #8bf7d2;
    font-family: "JetBrains Mono", monospace; font-size: 14px; font-weight: 800;
    padding: 3px 13px; border-radius: 999px; margin-bottom: 8px;
  }
  .sc-head h1 { font-family: "Kanit", sans-serif; font-size: 39px; font-weight: 900; line-height: 1.15; }
  .sc-head h1 span { color: #ffd166; }
  .sc-head p { font-size: 18.5px; font-weight: 600; color: #cce3ec; margin-top: 4px; }

  .sc-list { padding: 17px 24px; display: flex; flex-direction: column; gap: 12px; }
  .sc-item {
    display: flex; align-items: flex-start; gap: 14px;
    background: #f6faf9; border: 1.5px solid #dce8e5; border-radius: 15px; padding: 13px 16px;
  }
  .sc-num {
    width: 40px; height: 40px; border-radius: 11px; background: #0fa47a; color: #ffffff;
    font-family: "JetBrains Mono", monospace; font-size: 18px; font-weight: 800;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px;
  }
  .sc-num.navy { background: #0e2a3a; color: #ffd166; }
  .sc-it-h { font-family: "Kanit", sans-serif; font-size: 22.5px; font-weight: 800; color: #0e2a3a; line-height: 1.22; }
  .sc-it-h b { color: #0b7a5b; }
  .sc-it-p { font-size: 17.5px; font-weight: 600; color: #365261; line-height: 1.35; margin-top: 2px; }

  .sc-tear {
    border-top: 2px dashed #c8d9d4;
    padding: 18px 24px 20px;
    position: relative;
    background: #fbfdfc;
  }
  .partner-panel {
    width: 686px;
    background: linear-gradient(125deg, #0e2a3a 0%, #164457 100%);
    border-radius: 20px;
    padding: 17px 20px;
    color: #ffffff;
  }
  .pp-title { font-family: "Kanit", sans-serif; font-size: 21px; font-weight: 800; color: #ffd166; margin-bottom: 10px; }
  .pp-grid { display: flex; gap: 12px; }
  .pp-box {
    flex: 1; background: rgba(6, 20, 29, 0.65);
    border: 1.5px solid rgba(139, 247, 210, 0.34);
    border-radius: 14px; padding: 11px 13px;
  }
  .pp-name { font-family: "Kanit", sans-serif; font-size: 19px; font-weight: 800; color: #ffffff; }
  .pp-code { font-family: "JetBrains Mono", monospace; font-size: 20px; font-weight: 800; color: #ffd166; margin: 3px 0; }
  .pp-note { font-size: 14.5px; font-weight: 600; color: #b5eada; line-height: 1.32; }
  .pp-url {
    margin-top: 11px; padding-top: 9px; border-top: 1px dashed rgba(255,255,255,0.22);
    font-family: "JetBrains Mono", monospace; font-size: 16px; font-weight: 800; color: #8bf7d2;
  }
  .pp-disc { font-size: 13.5px; font-weight: 500; color: rgba(255,255,255,0.78); margin-top: 3px; }
  .duo-right {
    position: absolute; right: 16px; bottom: 14px; width: 206px; height: 210px; pointer-events: none;
  }
  .duo-pi { position: absolute; left: 0; bottom: 0; width: 132px; }
  .duo-cat { position: absolute; right: 0; bottom: 0; width: 110px; }
</style>
</head>
<body>
  <div class="canvas">
    ${topbarHtml(avatar, 'PASS 04 / 04')}

    <section class="summary-card" data-safe-check="summary-card">
      <div class="sc-head">
        <div class="sc-wm">JAPAN ESIM</div>
        <div class="sc-tag">ROAD TRIP NETWORK · เลือกเน็ตไว้ดูจราจรสด &amp; เลี่ยงทางปิด</div>
        <h1>ขับรถญี่ปุ่น เลือก eSIM ยังไง<br><span>ให้สัญญาณนิ่งเวลาออกนอกเมือง?</span></h1>
        <p>เช็กเครือข่ายใหญ่ + ปริมาณเน็ต และตั้งค่าซิมไทยก่อนรับรถ</p>
      </div>

      <div class="sc-list">
        <div class="sc-item">
          <span class="sc-num">01</span>
          <div>
            <div class="sc-it-h">เช็กเครือข่ายหลัก <b>Docomo / SoftBank / KDDI</b> บนหน้าแพ็ก</div>
            <div class="sc-it-p">ขับออกต่างจังหวัด ทางด่วน หรือโซนภูเขา คลื่นค่ายใหญ่ช่วยให้แผนที่อัปเดตทางเลี่ยงได้ต่อเนื่องกว่า</div>
          </div>
        </div>
        <div class="sc-item">
          <span class="sc-num navy">02</span>
          <div>
            <div class="sc-it-h">ทริป 5–7 วัน: <b>5GB เพียงพอ</b> สำหรับแผนที่ + แชต + หาที่จอด</div>
            <div class="sc-it-p">Google Maps กินราว 50–100 MB/วัน (ถ้าแชร์ Hotspot ให้คนทั้งรถหรืออัปคลิปบ่อย ค่อยขยับเป็น 10GB)</div>
          </div>
        </div>
        <div class="sc-item">
          <span class="sc-num">03</span>
          <div>
            <div class="sc-it-h">เปิดซิมไทยรับ <b>OTP บัตรเครดิต</b> ได้ (ปิด Data Roaming ซิมไทย)</div>
            <div class="sc-it-p">กด <b>*#06#</b> เช็กเลข EID ก่อนซื้อ · เครื่องรองรับ 2 ซิมให้เปิดสายไทยรับ SMS และปิด Data Switching กันเน็ตรั่ว</div>
          </div>
        </div>
      </div>

      <div class="sc-tear">
        <div class="partner-panel">
          <div class="pp-title">เทียบแพ็ก eSIM ญี่ปุ่น (ราคาเช็ก 24–28 พ.ย. 69)</div>
          <div class="pp-grid">
            <div class="pp-box">
              <div class="pp-name">Airalo Moshi Moshi</div>
              <div class="pp-code">NEWTOAIRALO15</div>
              <div class="pp-note">5GB/7 วัน ฿350 (ลดครั้งแรก 15% ~฿298)<br>จับ SoftBank / KDDI / Rakuten 5G</div>
            </div>
            <div class="pp-box">
              <div class="pp-name">Vacay ญี่ปุ่น (PromptPay)</div>
              <div class="pp-code">THAF-TIWE</div>
              <div class="pp-note">แพ็ก Docomo เริ่ม ฿69 · เลือกวันได้เป๊ะ<br>จ่ายผ่าน PromptPay ไม่ต้องใช้บัตรเครดิต</div>
            </div>
          </div>
          <div class="pp-url">esim.whytobe.com/blog/esim-japan/</div>
          <div class="pp-disc">หมายเหตุ: บทความและโค้ดมีลิงก์ affiliate ที่ทีมอาจได้รับค่าคอม · เช็กราคาล่าสุดหน้าแพ็กก่อนจ่าย</div>
        </div>
        <div class="duo-right">
          <img class="duo-pi sticker-outline" src="${piTua}" alt="">
          <img class="duo-cat sticker-outline" src="${simPok}" alt="">
        </div>
      </div>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span>เซฟไว้ก่อนรับรถเช่า · เทียบ eSIM ญี่ปุ่น 5 ค่ายเต็มที่ลิงก์ในคอมเมนต์</span>
      <span class="dom">4 / 4</span>
    </footer>
  </div>
</body>
</html>`;
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const assets = {
    avatar: getBrandAvatar(),
    piTua: toDataUri(join(PROJECT_ROOT, 'assets/brand/stickers/sticker-pi-tua-clean.png')),
    simPok: toDataUri(join(PROJECT_ROOT, 'assets/brand/stickers/sticker-nong-simpok.png')),
    nongChip: toDataUri(join(PROJECT_ROOT, 'assets/brand/stickers/sticker-nong-chip.png')),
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
        `[angle-h-japan-driving-maps] ${job.file} | bounds y=${audit.minTop}..${audit.maxBottom}, x=${audit.minLeft}..${audit.maxRight} | ${safeOk ? 'PASS (y=60..1160, x=56..1024)' : 'FAIL'}`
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
