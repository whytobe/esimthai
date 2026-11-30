# SimPaiNai — Creative Quality Review & Selection Rubric (v2.1)

> Owner: `simpainai` (Lead) · Co-enforced with `simpainai-art`, `simpainai-creator`, `colab-runner`, `simpainai-reviewer`
> Updated: `2026-11-30` · Canonical Brand: `ซิมไปไหน · SimPaiNai` · Domain: `https://simpainai.isamare.app/`

---

## 1. Review of Brand Playbook v2.1 & Master Templates (2026-11-30 Audit)

Audit against live rendered masters in `assets/brand/master-templates/` (`master-1-hand-phone-pov.png`, `master-2-sim-tag-editorial.png`, `master-3-native-travel-guide.png`):

| Template | Strengths | Required Fixes Before High-Volume Production | Best Channel Fit |
| --- | --- | --- | --- |
| **Master 1 · Hand-Held Phone POV** | Strong scroll-stop realism (real hand + bokeh street + 3-way comparison UI + dashed callouts). | 1. Remove bottom dark bar (`y > 1160` breaks `4:5` Safe Zone and duplicates `simpainai.isamare.app`).<br>2. Enlarge phone screen ~8–10% (or drop bottom summary pill inside phone) so Dec dual-code `12DECAFF` + `THAF-TIWE` stays legible on 390px feeds.<br>3. For TikTok Slide 1, hide promo codes on Slide 1 and reveal on Slide 3–4. | Meta Feed Ads, FB Single Image, Carousel Slide 3–4 |
| **Master 2 · SIM-Tag Editorial** | Clear single dominant price anchor (`~฿298`), strong sunlit Fuji travel depth, physical SIM-tag bevel avoids SaaS-table stiffness. | 1. Remove bottom dark bar (`y > 1160`).<br>2. Verify `NEWTOAIRALO15` uses letter `O` (not `0`) and render promo codes in a glyph-unambiguous bold font.<br>3. Separate Thai telco specs accurately (`AIS SIM2Fly 6GB/10d · True GO 6–8GB*/10d`). | Destination Covers, FB Feed, Meta Ads, Carousel Comparison |
| **Master 3 · Native Travel Notes** | Highest organic save potential (taped iOS Notes look, highlighter hooks, hand-drawn circle around `~฿298`, 3-second summary box). | 1. Remove redundant bottom dark bar (`y > 1160`; URL already sits cleanly inside the Note sheet).<br>2. Create a TikTok Slide-1 **Zero-Promo Checklist Cover** variant (reveal promo codes on Slide 3–4). | TikTok Organic Carousels, High-Save Pre-Flight Checklists, FB Feed |

---

## 2. 4-Gate Selection & Grading System (Images & Videos)

Every image pack (`4:5`) and video (`9:16`) produced by `simpainai-creator` or `colab-runner` passes through 4 gates before publishing or paid ad staging.

### Gate 1 — Hard Fail (Immediate Reject / Rework)
Fail immediately if **any** item triggers:
- Wrong aspect ratio (`4:5` `1080×1350` for Feed; `9:16` `1080×1920` for Video/Reels only) or critical text/price/code outside Safe Zone (`4:5`: `y = 60..1160`, `x = 54..1026`; `9:16`: `y = 320..1248`, `x = 65..1015`).
- Unverified/absolute claims (`100%`, `ทดสอบแล้ว`, `5G วิ่งทันที`, `OTP ได้ปกติ`, `ลงปุ๊บใช้ได้เลย`, `ต้องต่อคิว/ถอดซิม`) or fake clickable buttons.
- Blank phone screens or unlabeled UI switches in settings tutorials.
- Old domain `esim.whytobe.com` or retired brand `eSIMไทย` on new assets.
- Promo code / `% OFF` badge / brand name shown in **TikTok Slide 1** or **0–3s of a video** (proven `0-view` commercial throttle).
- December 2026 (`1–31 Dec 2026`) Vacay comparison missing dual-code **`12DECAFF`** (min `฿199`) + **`THAF-TIWE`**.

### Gate 2 — 100-Point Scorecard (5 × 20 pts)
1. **Thumb-Stop Hook (0–20):** Specific Thai travel pain/question in `< 0.5s` (static) or `0–3s` (video). No intro bumper, no generic ad phrasing.
2. **Visual Proof & Anti-Slop (0–20):** Real travel scene / hand-held phone / labeled iOS UI / receipt math. One clear focal anchor; clean Thai line breaks with zero vowel clipping or single-word orphans.
3. **Blocker-Clearing Conversion Power (0–20):** Directly removes >= 1 checkout blocker: (a) `*#06#` EID & Dual-SIM OTP, (b) PromptPay without credit card (`Vacay`), (c) 2-date / QR expiry rule, (d) GB-to-usage clarity or cross-border coverage.
4. **Brand Consistency v2.1 (0–20):** `#0e2a3a / #0fa47a / #e8a13d / #f7f4ee`, `LINE Seed Sans TH` + `IBM Plex Mono`, `simpainai.isamare.app`, consistent with Master 1–3 DNA.
5. **Platform & Technical Readiness (0–20):**
   - Static: Mobile 390px readability, Slide 1–4 narrative flow, UTM comment ready.
   - Video: `-15 LUFS` normalized Thai audio, WhisperX-timed Thai subs, AI disclosure + Commercial Content disclosure checklist included.

### Gate 3 — Tiering & Selection Decision
| Tier | Score & Gate | Decision |
| --- | --- | --- |
| **Tier S** | `≥ 88` + `simpainai-reviewer` **GO** | Priority organic publish + shortlist for **Paid Ads Candidate** (strictly requires owner payment approval before spend). |
| **Tier A** | `78–87` + `simpainai-reviewer` **GO** | Queue into normal organic cadence (`2 posts/day`, spaced `≥ 4h`, max `3/day`). |
| **Tier B** | `65–77` or `HOLD-REWORK` | Targeted rework **once** (fix 0–3s hook, Safe Zone, or claims) and re-score; archive if still `< 78`. |
| **Tier KILL** | `< 65` or repeated Hard Fail | Archive in Drive under `_archive` with root-cause note; never publish or boost. |

### Gate 4 — Live Performance Winner Selection (48h Post-Publish)
- **Organic Winner:** TikTok `≥ 250 views` AND `(Likes + Saves) / Views ≥ 2.5%`, OR web analytics `LPV → OutboundAffiliateClick ≥ 25%`, OR `≥ 1` attributed affiliate order.
- **Scale Playbook:** For every Organic Winner, spawn **3 iteration variants** changing only 1 variable (0–3s hook framing, destination country `JP → KR → CN → TW → SG`, or format adaptation `9:16 ↔ 4:5`).
- **Kill Playbook:** Any video `< 50 views` at 24h is flagged as hook/distribution throttle — never boost; recut 0–3s hook only if concept is high-intent.

---

## 3. Google Drive Delivery Standard

Every completed creative batch (images or videos) is synced via `scripts/upload-to-drive.sh` to:
`MyDrive/OpenBot-Colab/SimPaiNai-Creative-Factory/<category>/<YYYY-MM-DD>-<batch-slug>/`

Each Drive batch folder must contain:
1. Final rendered media (`*.png` or `*.mp4`)
2. `REVIEW_REPORT.md` (scores, Tier S/A/B/KILL, reviewer notes, recommended publish order, and credit usage)
3. `batch_manifest.json` (if video/carousel pipeline output)
