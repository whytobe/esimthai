#!/usr/bin/env node
/**
 * Pack J — Angle J: "บินไต้หวัน ธ.ค. เช็กสิทธิ์ซิมฟรี 6 GB ก่อนจ่าย!"
 * Style: Style B — Boarding Pass + Practical Eligibility & Backup eSIM Checklist
 * Source of truth:
 *   - Taiwan Tourism Administration Bangkok Office ("TRUE Go Taiwan 2026", verified live 2026-11-29)
 *   - docs/idea-backlog.md (29 Nov scan: EVA Air 30 Nov fare discount booking deadline)
 *   - src/content/blog/esim-taiwan.md (verified 24 Nov 2026)
 * Format: 4:5 (1080x1350) — Strict Real-Device iPhone 15 Pro Max Safe Zone
 *   - ALL critical text, cards, coupons & URLs inside y = 60..1160, x = 54..1026
 *   - Bottom 190px (y = 1160..1350) clean background only, ZERO fake buttons, ZERO "100%" overclaims
 * Output: assets/carousels/angle-j-taiwan-free-sim-dec/slide-01.png .. slide-04.png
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
const OUT_DIR = join(PROJECT_ROOT, 'assets/carousels/angle-j-taiwan-free-sim-dec');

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
    font-family: "Kanit", sans-serif; font-size: 39px; font-weight: 900; line-height: 1.15; margin-bottom: 4px;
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
// SLIDE 01: BOARDING PASS COVER (BKK -> TPE)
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
  .bp-sub { font-family: "Kanit", sans-serif; font-size: 20.5px; font-weight: 700; color: #365261; margin-top: 7px; }

  .timeline-box {
    background: #f5faf8; border: 2px solid #d5e5e1; border-radius: 22px;
    padding: 18px 16px; margin-bottom: 14px;
  }
  .tl-eyebrow {
    text-align: center; font-family: "JetBrains Mono", monospace;
    font-size: 14px; font-weight: 800; color: #0b7a5b; letter-spacing: 0.9px; margin-bottom: 12px;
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
  .tl-title { font-family: "Kanit", sans-serif; font-size: 21.5px; font-weight: 900; color: #0e2a3a; line-height: 1.15; }
  .tl-en { font-family: "JetBrains Mono", monospace; font-size: 11px; font-weight: 700; color: #567382; margin: 3px 0 6px; }
  .tl-desc { font-size: 15.5px; font-weight: 600; color: #2b4757; line-height: 1.35; }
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
  .tear-left small { display: block; font-family: "Anuphan", sans-serif; font-size: 16.5px; font-weight: 600; color: #4a6675; margin-top: 3px; }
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
          <div><div class="bp-code">BKK</div><div class="bp-city">กรุงเทพฯ</div></div>
          <div class="bp-plane">--- ✈ ---</div>
          <div><div class="bp-code">TPE</div><div class="bp-city">ไต้หวัน · ธ.ค. 69</div></div>
        </div>
        <div class="bp-badges">
          <div class="bp-mini"><div class="k">FREE SIM</div><div class="v">6 GB / 10 วัน</div></div>
          <div class="bp-mini"><div class="k">EVA PROMO</div><div class="v">จองถึง 30 พ.ย.</div></div>
        </div>
      </div>

      <div class="bp-body">
        <div class="bp-title-wrap">
          <div class="kicker-chip">★ แคมเปญ TRUE Go Taiwan 2026 · เช็กสิทธิ์ก่อนจ่ายค่าซิม!</div>
          <div class="bp-title">บินไต้หวัน ธ.ค. เช็กสิทธิ์<br><span class="hl">ซิมฟรี 6 GB ก่อนจ่าย!</span></div>
          <div class="bp-sub">เส้นตายจองโปร EVA 30 พ.ย. · ต้องส่งเอกสารล่วงหน้า 7 วันทำการ (ขอหน้าสนามบินไม่ได้)</div>
        </div>

        <div class="timeline-box">
          <div class="tl-eyebrow">ELIGIBILITY CHECK · 3 เงื่อนไขหลักก่อนยื่นขอรับซิมฟรี</div>
          <div class="tl-row">
            <div class="tl-node">
              <div class="tl-step st-navy">01</div>
              <div class="tl-title">4 สายการบินร่วม</div>
              <div class="tl-en">PARTNER AIRLINES</div>
              <div class="tl-desc">China Airlines · EVA Air<br>STARLUX · Thai AirAsia</div>
            </div>
            <div class="tl-arrow">→</div>
            <div class="tl-node n-amber">
              <div class="tl-step st-amber">02</div>
              <div class="tl-title">ยื่นก่อน 7 วันทำการ</div>
              <div class="tl-en">PRE-APPLY ONLY</div>
              <div class="tl-desc">ส่งตั๋ว + ที่พัก + พาสปอร์ต<br>ถึงไต้หวันภายใน 31 ธ.ค.</div>
            </div>
            <div class="tl-arrow">→</div>
            <div class="tl-node n-green">
              <div class="tl-step st-green">03</div>
              <div class="tl-title">เช็กสิทธิ์คงเหลือ</div>
              <div class="tl-en">LIMITED QUOTA</div>
              <div class="tl-desc">สิทธิ์มีจำนวนจำกัด<br>ไม่ทันดูเทียบ eSIM หน้า 3</div>
            </div>
          </div>
        </div>
      </div>

      <div class="bp-tear">
        <div class="tear-left">
          มีตั๋วบิน ธ.ค. แล้วเช็กก่อนซื้อ: <b>เลือกได้ทั้ง eSIM และซิมจริง</b>
          <small>อ้างอิงประกาศสำนักงานการท่องเที่ยวไต้หวันฯ (ตรวจหน้าประกาศเมื่อ 29 พ.ย. 2569)</small>
        </div>
        <div class="tear-duo">
          <img class="tear-pi sticker-outline" src="${piTua}" alt="">
          <img class="tear-cat sticker-outline" src="${simPok}" alt="">
        </div>
      </div>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span>ปัดขวาดูเงื่อนไขครบ + เอกสารที่ต้องส่ง และทางเลือกถ้าขอไม่ทัน →</span>
      <span class="dom">esim.whytobe.com</span>
    </footer>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 02: OFFICIAL TERMS (TRUE Go Taiwan 2026)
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
    gap: 20px;
  }
  .tip-card {
    background: #ffffff;
    border: 2px solid #d5e2df;
    border-left: 10px solid #0fa47a;
    border-radius: 22px;
    padding: 21px 25px;
    box-shadow: 0 10px 24px rgba(14, 42, 58, 0.08);
  }
  .tip-card.amber { border-left-color: #e8a13d; }
  .tip-card.navy  { border-left-color: #0e2a3a; }
  .tc-head {
    display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 6px;
  }
  .tc-title { font-family: "Kanit", sans-serif; font-size: 26.5px; font-weight: 900; color: #0e2a3a; line-height: 1.2; }
  .tc-pill {
    font-family: "JetBrains Mono", monospace; font-size: 13px; font-weight: 800;
    padding: 4px 12px; border-radius: 999px; flex-shrink: 0;
  }
  .p-green { background: #dff8ef; color: #0b7a5b; }
  .p-amber { background: #fff0d1; color: #8c4d00; }
  .p-navy  { background: #e3edf3; color: #0e2a3a; }
  .tc-desc { font-size: 19px; font-weight: 600; color: #2f4b5a; line-height: 1.4; }
  .tc-desc b { color: #0e2a3a; font-weight: 700; }
  .tc-note {
    margin-top: 8px; background: #f4faf7; border: 1.5px solid #cde5dc;
    border-radius: 12px; padding: 8px 14px;
    font-size: 17px; font-weight: 700; color: #0b664d; line-height: 1.35;
  }
  .tc-note.amber-bg { background: #fff8e8; border-color: #f0ca86; color: #824900; }
  .tc-note.navy-bg  { background: #eef4f7; border-color: #c2d4df; color: #193b4f; }
</style>
</head>
<body>
  <div class="canvas">
    ${topbarHtml(avatar, 'PASS 02 / 04')}

    <section class="header-banner" data-safe-check="header">
      <div class="header-watermark">6 GB FREE</div>
      <div class="hb-tag">TAIWAN TOURISM OFFICIAL · ตรวจหน้าประกาศ 29 พ.ย. 69</div>
      <h1>เงื่อนไขรับ <span class="gold">ซิมฟรี 6 GB / 10 วัน</span> <span class="mint">เช็ก 3 จุดนี้</span></h1>
      <p>เลือกรับได้ทั้ง eSIM (รับ QR ทางอีเมล) หรือ Physical SIM (รับที่ สนง.กรุงเทพฯ)</p>
    </section>

    <section class="cards" data-safe-check="cards">
      <div class="tip-card">
        <div class="tc-head">
          <div class="tc-title">1. วันซื้อตั๋ว–วันถึง &amp; 4 สายการบินที่ร่วมรายการ</div>
          <span class="tc-pill p-green">AIRLINES &amp; DATES</span>
        </div>
        <div class="tc-desc">สำหรับนักท่องเที่ยวชาวไทยที่ <b>ซื้อตั๋วตั้งแต่ 1 ต.ค. 2569</b> และ <b>เดินทางถึงไต้หวันภายใน 31 ธ.ค. 2569</b> กับ <b>China Airlines, EVA Air, STARLUX หรือ Thai AirAsia</b></div>
        <div class="tc-note">เส้นตายจองเพื่อใช้โปรส่วนลดค่าโดยสาร EVA Air ที่ร่วมรายการ: 30 พ.ย. 2569</div>
      </div>

      <div class="tip-card amber">
        <div class="tc-head">
          <div class="tc-title">2. เตรียม 3 เอกสาร + ส่งล่วงหน้าอย่างน้อย 7 วันทำการ</div>
          <span class="tc-pill p-amber">7 WORKING DAYS</span>
        </div>
        <div class="tc-desc">ส่ง <b>สำเนาบัตร ปชช./พาสปอร์ต + หลักฐานตั๋วบิน + หลักฐานจองโรงแรมมาตรฐาน</b> ให้สำนักงานการท่องเที่ยวไต้หวันประจำกรุงเทพฯ ตรวจสอบและอนุมัติก่อนบิน</div>
        <div class="tc-note amber-bg">บินกระชั้นชิดกว่า 7 วันทำการขอไม่ทัน · ไม่สามารถไปขอรับฟรีหน้าสนามบินได้</div>
      </div>

      <div class="tip-card navy">
        <div class="tc-head">
          <div class="tc-title">3. สิทธิ์มีจำนวนจำกัด — เช็กสิทธิ์คงเหลือก่อนยื่นทุกครั้ง</div>
          <span class="tc-pill p-navy">LIMITED QUOTA</span>
        </div>
        <div class="tc-desc">ประกาศระบุชัดว่า <b>สิทธิ์อาจสิ้นสุดก่อนกำหนดเมื่อครบจำนวน</b> และการรับสิทธิ์ขึ้นกับการตรวจสอบและอนุมัติจากสำนักงานฯ (ยังตรวจยอดคงเหลือแบบสดเองไม่ได้)</div>
        <div class="tc-note navy-bg">เช็กรายละเอียดและสิทธิ์ล่าสุดที่ taiwantourism.org ก่อนส่งเอกสาร</div>
      </div>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span>ปัดขวาดู: ถ้าไม่เข้าเงื่อนไข / บินไม่ทัน 7 วันทำการ เลือก eSIM ตัวไหนคุ้ม? →</span>
      <span class="dom">2 / 4</span>
    </footer>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 03: BACKUP TAIWAN ESIM COMPARISON (4 REAL OPTIONS)
// ============================================================================
function buildSlide03({ avatar }) {
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
${FONTS_LINK}
<style>
  ${SHARED_CSS}
  .table-wrap {
    position: absolute;
    top: 324px;
    left: 56px;
    right: 56px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .prov-card {
    background: #ffffff;
    border: 2px solid #d5e2df;
    border-left: 10px solid #0fa47a;
    border-radius: 20px;
    padding: 15px 20px;
    box-shadow: 0 8px 20px rgba(14, 42, 58, 0.07);
  }
  .prov-card.amber { border-left-color: #e8a13d; }
  .prov-card.blue  { border-left-color: #1d6b94; }
  .prov-card.navy  { border-left-color: #0e2a3a; }
  .pc-top {
    display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 6px;
  }
  .pc-name { font-family: "Kanit", sans-serif; font-size: 24.5px; font-weight: 900; color: #0e2a3a; }
  .pc-tag {
    font-family: "Kanit", sans-serif; font-size: 15.5px; font-weight: 800;
    padding: 3px 12px; border-radius: 999px; flex-shrink: 0;
  }
  .t-green { background: #dff8ef; color: #0b7a5b; }
  .t-amber { background: #fff0d1; color: #8c4d00; }
  .t-blue  { background: #e3f0f8; color: #145374; }
  .t-navy  { background: #e5edf2; color: #0e2a3a; }
  .pc-grid { display: flex; gap: 14px; }
  .pc-col { flex: 1; font-size: 17px; font-weight: 600; color: #2d4958; line-height: 1.36; }
  .pc-col b { color: #0e2a3a; font-weight: 700; }
  .pc-lbl {
    font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 800;
    color: #5d7988; margin-bottom: 2px;
  }

  .foot-note {
    position: absolute;
    top: 1016px;
    left: 56px;
    right: 56px;
    background: #0e2a3a;
    color: #e6f4f8;
    border-radius: 16px;
    padding: 14px 20px;
    font-size: 17.5px; font-weight: 600; line-height: 1.36;
  }
  .foot-note b { color: #ffd166; }
</style>
</head>
<body>
  <div class="canvas">
    ${topbarHtml(avatar, 'PASS 03 / 04')}

    <section class="header-banner" data-safe-check="header">
      <div class="header-watermark">TAIWAN ESIM</div>
      <div class="hb-tag">BACKUP OPTIONS · ราคาอ้างอิง esim.whytobe.com (เช็ก 24 พ.ย. 69)</div>
      <h1>ไม่เข้าเงื่อนไข หรือ <span class="gold">ยื่นไม่ทัน 7 วัน?</span> เทียบ <span class="mint">4 ตัวเลือกจริง</span></h1>
      <p>ติดตั้ง QR จากไทย ลงสนามบินเถาหยวนเปิดแผนที่ขึ้น Airport MRT ได้เลยไม่ต้องต่อคิวซิม</p>
    </section>

    <section class="table-wrap" data-safe-check="table">
      <div class="prov-card">
        <div class="pc-top">
          <div class="pc-name">1. Airalo (Xie Xie · Taiwan Mobile 5G)</div>
          <span class="pc-tag t-green">5GB / 7 วัน ~฿374</span>
        </div>
        <div class="pc-grid">
          <div class="pc-col"><div class="pc-lbl">ราคา &amp; ส่วนลดครั้งแรก</div>3GB ~฿306 · 5GB ~฿374 · โค้ด <b>NEWTOAIRALO15</b> ลด 15% เหลือ <b>~฿318</b></div>
          <div class="pc-col"><div class="pc-lbl">จุดเด่นการใช้งาน</div>แชร์ Hotspot ได้ · สัญญาณ 5G ครอบคลุมทั้งไทเปและทริปนอกเมือง (จิ่วเฟิ่น)</div>
        </div>
      </div>

      <div class="prov-card amber">
        <div class="pc-top">
          <div class="pc-name">2. Vacay eSIM ไต้หวัน (แบรนด์ไทย)</div>
          <span class="pc-tag t-amber">จ่าย PromptPay ได้</span>
        </div>
        <div class="pc-grid">
          <div class="pc-col"><div class="pc-lbl">การชำระเงิน &amp; โค้ด</div>จ่ายผ่าน <b>PromptPay</b> ไม่ต้องใช้บัตรเครดิต · ใส่โค้ด <b>THAF-TIWE</b></div>
          <div class="pc-col"><div class="pc-lbl">จุดเด่นการใช้งาน</div>เลือกจำนวนวันและโควตาตรงทริปได้ · กดเช็กราคาล่าสุดหน้าเว็บก่อนจ่าย</div>
        </div>
      </div>

      <div class="prov-card blue">
        <div class="pc-top">
          <div class="pc-name">3. Ubigi / Nomad (ทริป 7–30 วัน)</div>
          <span class="pc-tag t-blue">10GB เริ่ม ~฿476</span>
        </div>
        <div class="pc-grid">
          <div class="pc-col"><div class="pc-lbl">ราคาที่เช็กได้ (≈฿34/USD)</div>Ubigi 10GB/30 วัน <b>~฿476</b> ($14) · Nomad 10GB/30 วัน <b>~฿510</b> (~$15)</div>
          <div class="pc-col"><div class="pc-lbl">เหมาะกับใคร</div>อยู่ไต้หวัน 7–10 วันขึ้นไป อัปคลิปบ่อย หรือต้องการปริมาณเน็ตคุ้มต่อ GB</div>
        </div>
      </div>

      <div class="prov-card navy">
        <div class="pc-top">
          <div class="pc-name">4. AIS SIM2Fly / True GO Travel SIM</div>
          <span class="pc-tag t-navy">6–8GB / 10 วัน ฿399</span>
        </div>
        <div class="pc-grid">
          <div class="pc-col"><div class="pc-lbl">ราคา &amp; เน็ตหลังครบโควตา</div><b>฿399</b> (10 วัน) · ครบโควตาไหลต่อ <b>128 Kbps</b> ไม่ตัดขาดกลางทริป</div>
          <div class="pc-col"><div class="pc-lbl">เงื่อนไขเพิ่มเติม</div>เหมาะกับทริป 8–10 วัน · ต้องลงทะเบียนซิมยืนยันตัวตน (eKYC) ก่อนใช้งาน</div>
        </div>
      </div>
    </section>

    <section class="foot-note" data-safe-check="footnote">
      <b>ทริคเลือกปริมาณเน็ต:</b> ทริปไทเป 4–6 วัน (แผนที่ + MRT + แชต) <b>5GB เพียงพอ</b> · อัตราแลกเปลี่ยนและโปรเปลี่ยนได้ กรุณาเช็กราคาหน้าแพ็กก่อนจ่าย
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span>ปัดขวาเซฟเช็กลิสต์ก่อนบินไต้หวัน (*#06# + eKYC + รับ OTP) →</span>
      <span class="dom">3 / 4</span>
    </footer>
  </div>
</body>
</html>`;
}

// ============================================================================
// SLIDE 04: PRE-FLIGHT TAIWAN CHECKLIST + NATIVE AFFILIATE PANEL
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
  .sc-num.amber { background: #e8a13d; color: #0e2a3a; }
  .sc-num.navy  { background: #0e2a3a; color: #ffd166; }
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
        <div class="sc-wm">TAIWAN PREP</div>
        <div class="sc-tag">PRE-FLIGHT CHECKLIST · เซฟเก็บไว้เช็กก่อนบินไต้หวัน</div>
        <h1>เช็ก 3 จุดก่อนบินไต้หวัน<br><span>ลงเถาหยวนเน็ตพร้อม + รับ OTP ไม่พลาด</span></h1>
        <p>เตรียมให้เสร็จผ่าน Wi-Fi บ้านล่วงหน้า 1–3 วัน ไม่ต้องเสียเวลาต่อคิวหน้าสนามบิน</p>
      </div>

      <div class="sc-list">
        <div class="sc-item">
          <span class="sc-num">01</span>
          <div>
            <div class="sc-it-h">กด <b>*#06#</b> เช็กเลข <b>EID</b> บนเครื่องจริงก่อนขอ/ซื้อ eSIM</div>
            <div class="sc-it-p">ยืนยันว่ามือถือรองรับ eSIM และไม่ติดล็อกเครือข่าย (ใช้ตรวจได้ทั้งกรณีขอ eSIM ฟรีและซื้อเอง)</div>
          </div>
        </div>
        <div class="sc-item">
          <span class="sc-num amber">02</span>
          <div>
            <div class="sc-it-h">เช็กขั้นตอนยืนยันตัวตน (<b>eKYC</b>) ให้จบตั้งแต่อยู่ไทย</div>
            <div class="sc-it-p">กฎระเบียบไต้หวันกำหนดให้ซิม/eSIM บางแพ็กต้องยืนยันพาสปอร์ตในแอปก่อนใช้งานจริง จะได้ไม่ติดคิวที่เถาหยวน</div>
          </div>
        </div>
        <div class="sc-item">
          <span class="sc-num navy">03</span>
          <div>
            <div class="sc-it-h">เปิดซิมไทยรับ <b>SMS OTP</b> ได้ (ปิด Data Roaming ซิมไทย)</div>
            <div class="sc-it-p">เครื่องรองรับ 2 ซิมเปิดสายไทยรับ SMS แต่ <b>ปิด Data Roaming ซิมไทย + ปิด Data Switching</b> กันค่าโรมมิ่ง</div>
          </div>
        </div>
      </div>

      <div class="sc-tear">
        <div class="partner-panel">
          <div class="pp-title">ตารางเทียบ eSIM ไต้หวัน 5 ค่าย + โค้ดส่วนลด</div>
          <div class="pp-grid">
            <div class="pp-box">
              <div class="pp-name">Airalo Xie Xie (5G)</div>
              <div class="pp-code">NEWTOAIRALO15</div>
              <div class="pp-note">5GB/7 วัน ~฿374 (ลดครั้งแรก 15% ~฿318)<br>จับ Taiwan Mobile 5G · แชร์ Hotspot ได้</div>
            </div>
            <div class="pp-box">
              <div class="pp-name">Vacay ไต้หวัน (PromptPay)</div>
              <div class="pp-code">THAF-TIWE</div>
              <div class="pp-note">แบรนด์ไทย จ่าย PromptPay ไม่ต้องใช้บัตร<br>เช็กราคาและวันใช้งานล่าสุดหน้าเว็บ</div>
            </div>
          </div>
          <div class="pp-url">esim.whytobe.com/blog/esim-taiwan/</div>
          <div class="pp-disc">หมายเหตุ: บทความและโค้ดมีลิงก์ affiliate ที่ทีมอาจได้รับค่าคอม · เช็กราคาและสิทธิ์ซิมฟรีล่าสุดก่อนตัดสินใจ</div>
        </div>
        <div class="duo-right">
          <img class="duo-pi sticker-outline" src="${piTua}" alt="">
          <img class="duo-cat sticker-outline" src="${simPok}" alt="">
        </div>
      </div>
    </section>

    <footer class="safe-footer" data-safe-check="footer">
      <span>เซฟเก็บไว้ก่อนบินไต้หวัน · ดูตารางเทียบเต็มที่ลิงก์ในคอมเมนต์</span>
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
        audit.minLeft >= 54 &&
        audit.maxRight <= 1026;
      if (!safeOk) failed = true;
      console.log(
        `[angle-j-taiwan-free-sim-dec] ${job.file} | bounds y=${audit.minTop}..${audit.maxBottom}, x=${audit.minLeft}..${audit.maxRight} | ${safeOk ? 'PASS (y=60..1160, x=54..1026)' : 'FAIL'}`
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
