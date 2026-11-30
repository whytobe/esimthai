# ซิมไปไหน (SimPaiNai) — Brand & Creative Playbook (v2.1 · 2026-11-30)

> **Mission:** Social discovery & practical travel-survival brand that funnels outbound Thai travelers into [ซิมไปไหน (`https://simpainai.isamare.app/`)](https://simpainai.isamare.app/) — built for two linked goals:
> 1. **Urgent Sprint (`2026-12-11`):** Generate **first real affiliate revenue** within 15 days via high-intent, clickable Thai channels & conversion-ready landing pages.
> 2. **Organic Milestone (`2027-01-11`):** Reach **≥ 30 organic affiliate clicks** across evergreen comparison guides and repeatable social formats.

---

## 1. Brand Positioning, Canonical Domain, Active Partners & Paid Guardrails

- **Display Brand (Website / TikTok / Facebook):** `ซิมไปไหน · SimPaiNai` *(retired old brand name `eSIMไทย`)*
- **Canonical Website Hub (Locked `2026-11-30`):** [`https://simpainai.isamare.app/`](https://simpainai.isamare.app/) *(Astro → Cloudflare Pages; permanent `301` redirect from `esim.whytobe.com/*` and `esim.isamare.app/*` preserving path + UTM via `functions/_middleware.js`; root domain `isamare.app` is reserved for future owner projects and must never be touched)*
- **Live Channels:**
  - **TikTok:** [`https://www.tiktok.com/@simpainai`](https://www.tiktok.com/@simpainai) *(Display Name: `ซิมไปไหน · SimPaiNai`; isolated from `@pukpuie`)*
  - **Facebook Page:** [`https://www.facebook.com/simpainai`](https://www.facebook.com/simpainai) *(`ซิมไปไหน Simpainai`, `asset_id=1374773002395475`)*
- **Active Affiliate Partners & Neutral Benchmarks (Verified `2026-11-30`):**
  - **Airalo (Impact):** Global/country eSIMs (`200+` destinations), new-user code **`NEWTOAIRALO15`** (15% off; e.g., Japan 5GB/7d `฿350 → ~฿298`), credit/debit card checkout. *(Never open, click, or curl `airalo.pxf.io` directly.)*
  - **Vacay (Thai Affiliate):** Thai checkout page with **PromptPay QR** support (fixes Thai non-credit-card drop-off), starts from `฿69` (JP) / `฿89` (CN–HK–MO).
    - **December Dual-Code Rule (`1–31 ธ.ค. 2569`):** Always specify **both** stacked codes on comparison slides (Slide 3–4) and pinned comments so affiliate commission tracks properly: **`12DECAFF`** (12% off, min `฿199`) + **`THAF-TIWE`** (extra 5% off).
  - **Neutral Thai Telco Benchmarks (Unbiased Trust):** `AIS SIM2Fly 6GB · True GO 6–8GB* / 10 วัน` (`฿399`, with 128 Kbps fallback) — always included honestly when it is the better fit for a traveler.
  - **Partner Expansion Queue:** Nomad, Ubigi, aloSIM, Trip.com, Klook, Travelpayouts (`docs/partner-expansion-pack.md`).
- **Paid Ads & Pre-Spend Gate Policy (Hard Standing Rules):**
  - **Verified Advertiser ONLY:** Use **`Bundit Charoensak`** exclusively for all SimPaiNai Meta Ads campaigns. Never select any other entity or ad account (`INTELHOUSE MARKETING LLC`, `ME CONNECTED INTERNATIONAL COMPANY LIMITED`, `La Fabbrica LLC`, `Omniad Marketing Management`, etc.).
  - **Budget Hard Cap:** Initial paid testing capped strictly at **`≤ ฿1,000` total** in `LAP Marketing / Love Golden` (`act 904489477697577`). **Never spend money, boost posts, or activate billing without explicit owner payment approval.**
  - **Pre-Spend Gate:** Ad-grade creative + real-device Safe Zone QA + independent multi-model review (`simpainai-reviewer` on GPT-6.2-Sol + Gemini) + verified click/SubID tracking + explicit stop-loss metrics (`Link CPC`, `LPV → OutboundAffiliateClick`).
- **Notion Shared Memory (`2026-11-25`):**
  - [SimPaiNai Brand & Travel-First Mascot Playbook](https://app.notion.com/p/SimPaiNai-Brand-Travel-First-Mascot-Playbook-esim-whytobe-com-4239f1ab89268158bfd6e6e82763c0c1)
  - [eSIM Affiliate Brand Identity: ซิมไปไหน (SimPaiNai)](https://app.notion.com/p/eSIM-Affiliate-Brand-Identity-SimPaiNai-Travel-First-Mascot-Universe-4239f1ab8926810d8eecf00324945099)

---

## 2. Posting Cadence, Content Mix & Live A/B Learnings

### Standing Posting Cadence (Approved `2026-11-28`)
- **Normal Cadence:** **2 posts/day per platform** (morning/early afternoon + evening, spaced **`≥ 4 hours`** apart on the same platform).
- **Urgent / Time-Sensitive Queue (Breaking News or Expiring Promos):** Publish **immediately** without waiting for the next day, spaced **`≥ 3–4 hours`** from the previous post.
- **Hard Cap:** Maximum **3 posts/day per platform** to avoid new-account spam throttling while keeping `4:5` Safe Zone quality on every asset.
- **Clickable Comment Rule:** Every TikTok & Facebook post gets a clean UTM comment linking directly to the matching `simpainai.isamare.app/blog/...` comparison guide, with clear affiliate disclosure.

### Content Ratio Formula (`70 / 20 / 10` — Anti-Info-Dump Rule)
- **70% Relatable Travel Pain & Survival Hacks:** Specific airport, roaming-bill, OTP, map, train, or Alipay/LINE panics Thai travelers face right before flying.
- **20% Pain → eSIM Setup & Prevention Bridge:** Visual 3-switch Dual-SIM OTP setup, `*#06#` EID check, day-count & QR expiry rules, cross-border CN–HK–MO routing.
- **10% Direct Receipt Math & Honest Comparison:** Side-by-side THB math (`Airalo` card vs `Vacay` PromptPay vs `SIM2Fly / True GO`) without promo-spam language.

### Live Performance & Creative DNA Learnings (`2026-11-25` → `2026-11-30`)
- **What wins organically on TikTok:** Loss-aversion & practical checklists dominate — *Roaming Trap* (`312` views / `7` likes), *Japan Budget Math* (`229` views / `3` likes), *Dual-SIM OTP Boarding Pass* (`159` views / `2` likes in 48h — **>2× Style A China**).
- **What stalls (`0` views — Retired):**
  - **Zero Promo/Code on Slide 1 Rule:** Overt `% OFF` badges or promo codes on Slide 1 or the first 2 lines of a TikTok caption trigger commercial throttling (*Black Friday `BLACK25`* got `0` views after 43h). Put promo codes ONLY on Slide 3–4 comparison tables and pinned comments.
  - **Pause AI Mascot TTS Reels on TikTok:** *EP 1* got `0` views after 5 days; prioritize fast-iterating 4:5 photo carousels and authentic UI/POV formats first.
- **Conversion bottleneck to solve:** Meta Tranche 1 delivered cheap traffic (`฿1.90` CPC, `91` LPV, `~29.7%` LPV → `OutboundAffiliateClick`), so creative must pre-clear the 4 checkout blockers *before* the click: (1) EID / bank SMS OTP fear, (2) Airalo credit-card friction → highlight **Vacay PromptPay**, (3) flying-soon urgency, and (4) day-count / cross-border rules.

---

## 3. Character Universe & Mascot Intensity Modes

### Cast
- **พี่ตั๋ว (Pi Tua)** — Relatable Thai solo traveler (`#0fa47a` cap, `#0e2a3a` navy jacket, `#e8a13d` amber lanyard) · [base](../assets/brand/characters/pi-tua-base.png) · [sheet](../assets/brand/characters/pi-tua-sheet.png) · [sticker](../assets/brand/stickers/sticker-pi-tua-clean.png)
- **น้องซิมป๊อก (Nong Simpok)** — Expressive street-smart travel cat (`#0e2a3a` pilot jacket, glowing `#0fa47a` chip badge, `#e8a13d` crossbody bag) · [base](../assets/brand/characters/nong-simpok-base.png) · [sheet](../assets/brand/characters/nong-simpok-sheet.png) · [sticker](../assets/brand/stickers/sticker-nong-simpok.png)
- **น้องชิป (Nong Chip)** — Tech cameo eSIM spirit for settings/EID cutaways · [base](../assets/brand/characters/nong-chip-base.png) · [sticker](../assets/brand/stickers/sticker-nong-chip.png)

### Mascot Intensity Modes (Match the Format, Don't Force Mascots Everywhere)
1. **Avatar-Only / Real-Photo & UI First (Default for Master Templates 1–3):** Real hands holding phones, vibrant travel scenes, or native iOS Notes with only the SimPaiNai avatar badge in the header — maximum native trust and zero cartoon clutter.
2. **Cameo / Sticker Guide (Optional for Boarding Pass & Step Cards):** Small clean sticker cutout beside a boarding pass or checklist stub.
3. **Full Character Hero (Video Shorts & Seasonal Invites):** พี่ตั๋ว & น้องซิมป๊อก inside real golden-hour travel scenery (never flat empty dark studio backgrounds).

### Locked Google Flow Prompt Prefixes
- **Pi Tua:** `Stylized 3D Pixar-inspired vinyl toy chibi young Thai male traveler wearing an emerald green cap (#0fa47a), deep aviation navy zip windbreaker (#0e2a3a), amber yellow passport lanyard and backpack straps (#e8a13d)`
- **Nong Simpok:** `Cute 3D vinyl designer toy brown-and-cream travel cat wearing round dark glasses on forehead, deep navy pilot jacket (#0e2a3a) with glowing emerald green chip badge (#0fa47a), warm amber crossbody bag (#e8a13d)`
- **Nong Chip:** `Cute matte deep navy Pop Mart vinyl toy buddy mascot (#0e2a3a) with glowing emerald green 3-arc 5G antenna sprout on head (#0fa47a), gold microchip circuit emblem on chest (#e8a13d), amber bow collar`

---

## 4. Locked Visual Identity, Master Template System (v2.1) & Safe Zones

### Core Brand Tokens & Typography (Locked `2026-11-30`)
- **Aviation Navy:** `#0e2a3a` (Primary anchor plates, SIM tags, high-contrast ink)
- **Signal Emerald:** `#0fa47a` / highlight `#4ef2be` (Active 5G status, winning recommendation, price emphasis)
- **Boarding Amber:** `#e8a13d` / highlight `#ffd166` (Hook ribbons, urgency tags, PromptPay highlights)
- **Ticket / Note Paper:** `#f7f4ee` / `#f4f6f5` (Warm tactile paper & iOS Notes surfaces)
- **Primary Typography (OFL — Commercial Safe):**
  - **Thai Display & Body:** **`LINE Seed Sans TH`** (`400` Regular, `700` Bold, `800` ExtraBold / `900` Heavy for display hooks & hero price numerals) — offline font files committed in [`assets/brand/fonts/line-seed-sans-th/`](../assets/brand/fonts/line-seed-sans-th/) and exposed via `buildLineSeedFontsHead()` in [`scripts/lib/carousel-kit.mjs`](../scripts/lib/carousel-kit.mjs). *(Replaced `Kanit 900`.)*
  - **Prices, Specs, Routes & URLs:** **`IBM Plex Mono`** (`400`–`700`, `tabular-nums`).
  - **Promo Codes (`NEWTOAIRALO15`, `12DECAFF`, `THAF-TIWE`):** **`LINE Seed Sans TH` ExtraBold (`800`)** with `letter-spacing: 0.055em` (`.code-font`) so uppercase letter `O` stays wide, round, and 100% distinct from digit `0` on mobile feeds.

### Anti-Stiff Visual DNA (Extracted from 10 Live Competitor Creatives — [competitor-creative-dna.md](competitor-creative-dna.md))
Never build social graphics like sterile 3-column SaaS pricing tables. Every SimPaiNai visual must apply these 5 competitor-proven rules:
1. **Tangible Foreground Object or Real Travel Scene:** Use a real hand holding a phone, a physical SIM-tag bevel, or a vibrant destination street so the viewer gets travel context in `< 0.5s`.
2. **One Dominant Price / Hook Anchor:** Make the primary winning price or travel question unmistakably dominant in scale (`64–112px`), paired tightly with `country + days + GB`. Never repeat the same price or promo code twice on one frame.
3. **Controlled Asymmetry & Layering:** Use 2–3 distinct depth layers (bokeh landmark backdrop → foreground card/object → subtle `±1–2°` tilted callout or dashed pointer arrow) rather than rigid symmetric HTML grids.
4. **Native UI Proof for High Saves:** Show crisp iOS toggles, real plan cards, or iOS Notes checklists with highlighter sweeps and hand-drawn marker circles.
5. **Conversational Thai Line Rhythm:** 1–2 line spoken-Thai hooks with crisp bottom-vowel clearance and zero single-word Thai orphans.

### Locked Master Template System (`assets/brand/master-templates/` · v2.2 Safe-Zone Polished `2026-11-30`)
Rendered via [`scripts/render-master-templates.mjs`](../scripts/render-master-templates.mjs) (all `4:5` `1080×1350`, single canonical `simpainai.isamare.app` + short disclosure tucked inside the content container above `y = 1140`, **no redundant dark bottom bar** so `y = 1160..1350` stays 100% clean scenery/hand/bokeh):

| Master Template | Reference File | Competitor DNA | Primary Role in Production |
| --- | --- | --- | --- |
| **Master 1 · Hand-Held Phone POV** | [`master-1-hand-phone-pov.png`](../assets/brand/master-templates/master-1-hand-phone-pov.png) | Saily (180d Meta) × Lemon8 Proof | **Meta Feed Ads, POV Plan-Picker & Phone-Settings Proof** (enlarged hand+iPhone over destination bokeh + spacious 3-card screen UI legible at 390px + curved dashed callout notes — zero duplicated URLs/prices/codes). |
| **Master 2 · SIM-Tag Editorial** | [`master-2-sim-tag-editorial.png`](../assets/brand/master-templates/master-2-sim-tag-editorial.png) | Nomad (1.3M reach) × Klook × Lemon8 | **Primary Destination Cover & Price-Comparison Anchor** (sunlit landmark photo + tilted corner-cut physical SIM tag for hero option overlapping perforated ticket stub + accurate Thai telco benchmark tag, with URL & disclosure printed cleanly along the SIM card bottom edge). *For TikTok Slide 1 covers, omit promo codes/% OFF/brands and reveal on Slide 3–4.* |
| **Master 3 · Native Travel Notes** | [`master-3-native-travel-guide.png`](../assets/brand/master-templates/master-3-native-travel-guide.png) | Airalo Notes (179d Meta) × Lemon8 (144K views / 1,293 saves) | **High-Save Comparison Guides & 3-Second Cheat Sheets (Slide 3–4 / FB Feed)** (floating taped tilted iOS Notes card over destination bokeh + highlighter headline + hand-drawn marker circle + bottom-right summary sticky card). |
| **Master 3B · TikTok Slide-1 Zero-Promo Cover** | [`master-3b-tiktok-cover-nopromo.png`](../assets/brand/master-templates/master-3b-tiktok-cover-nopromo.png) | Airalo Notes × TikTok Organic Save Winner | **Mandatory TikTok Slide-1 Cover Pattern (Zero Promo on Slide 1)** — floating iOS Notes pre-flight survival checklist with **zero promo codes, zero `% OFF` badges, and zero partner brand names** on Slide 1 to avoid TikTok commercial throttling; transitions smoothly to pricing/codes on Slide 3–4. |

- **Creative Team Division of Labor:**
  - **`simpainai-art` (Brand Art Director):** Owns Master Templates, visual taste evolution, new template prototypes, and art-direction audits.
  - **`simpainai-creator` (Creative & Visual Director):** Runs daily batch production (`scripts/render-*.mjs`), adapts Master 1–3 into 4-slide carousels and ad variants, and runs visual + bounding-box QA.
  - **`simpainai-reviewer` (Adversarial Reviewer):** Independent cross-model compliance & conversion review before any paid ad spend.

### Aspect Ratio & Real-Device Mobile Safe Zone Rules (Permanent — Verified on iPhone 15 Pro Max, `2026-11-27`)
1. **Facebook / Instagram Feed Static Posts, Carousels & Feed Ads (`4:5`, `1080×1350` ONLY):**
   - Never publish `9:16` (`1080×1920`) static graphics to Feed (iOS FB center-crops to `4:5`, slicing headlines and bottom bars).
   - **Strict Safe Zone:** Keep **all critical text, headlines, prices, coupons, URLs, and CTA notes inside `y = 60..1160 px` and `x = 54..1026 px`** (bottom `190 px`, `y = 1160..1350 px`, free of critical text).
2. **Reels / Stories / TikTok Video (`9:16`, `1080×1920` ONLY):**
   - **Strict Safe Zone:** Keep all critical text, subtitles, logos, mascot faces, prices, and coupons inside **`y = 320..1440 px`**, `x = 65..1015 px` *(Meta Reels Ads: **`y = 269..1248 px`**)*.
3. **Zero Fake Clickable Buttons & Zero Overclaims:**
   - Never draw fake pill buttons that mimic native clickable UI; never claim `"100%"` or `"ทดสอบแล้ว"` unless verified firsthand.

---

## 5. Short-Video Lab & Conversion Workflow

- **4-Angle Video Lab Test Matrix:** Maintained in [video-lab-test-matrix.md](video-lab-test-matrix.md) (`V1` Roaming/OTP Settings Proof, `V2` Japan PromptPay Receipt Math, `V3` CN–HK–MO Border Signal Drop, `V4` When-to-Buy 2-Date Rule) informed by our 8-clip competitor teardown in [viral-video-teardown.md](viral-video-teardown.md).
- **Hook & Pacing Rules (`18–25s`, `9:16`):**
  - **0.0–3.0s:** Start directly on the specific travel panic, price question, or real phone switch — **zero intro logo bumper**.
  - **3–18s:** Deliver 1 visual proof mechanism (real iOS settings toggle, 3-column THB receipt, or route map) with crisp Thai captions (`WhisperX` / `Colab` TTS pipeline in `colab/`) strictly inside `y = 320..1440`.
  - **18–25s:** One clear save/comment CTA pointing to the exact `simpainai.isamare.app/blog/...` comparison page + affiliate disclosure.
- **Cross-Channel Bio & Funnel Copy:**
  - **Display Name:** `ซิมไปไหน · SimPaiNai`
  - **Bio:**
    `ทริคเน็ตเที่ยวญี่ปุ่น จีน เกาหลี ไต้หวัน + กันบิลโรมมิ่ง ✈️`
    `เทียบราคา eSIM จริง: Airalo ลด 15% (NEWTOAIRALO15) · Vacay จ่าย PromptPay`
    `👇 ตารางเทียบครบทุกประเทศ`
  - **Bio Link:** `https://simpainai.isamare.app/?utm_source=social&utm_medium=bio&utm_campaign=simpainai`
