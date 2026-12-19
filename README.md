# ใกล้แค่ไหนถึงสวน — How Close to Green

Refactor ของหน้าเว็บเล่าเรื่อง "จากนโยบายสวน 15 นาที สู่ผลงานจริง" จากไฟล์ HTML เดี่ยว
เป็นโปรเจกต์ **Vite + React + TypeScript + Tailwind CSS + GSAP + Lucide** โดยคง design tokens,
ระยะห่าง, 8-column grid, ข้อความทั้งหมด, tab โต้ตอบทั้งสองส่วน และ GSAP ScrollTrigger เดิมไว้ครบ

## Stack

| ส่วน | เครื่องมือ |
| --- | --- |
| Build / Dev server | Vite 8, TypeScript, React 19 |
| Styling | Tailwind CSS 3.4 (`tailwind.config.ts`) + PostCSS + Autoprefixer |
| Animation | GSAP 3 + ScrollTrigger |
| Icons | lucide-react |
| Class utilities | `clsx` + `tailwind-merge` (`src/lib/cn.ts`) |
| Lint | Oxlint |

## เริ่มใช้งาน

```bash
bun install      # หรือ npm install
bun run dev      # dev server (Vite)
bun run build    # tsc -b && vite build -> dist/
bun run preview  # preview production build
bun run lint     # oxlint
```

## Design Tokens

กำหนดไว้ทั้งใน `tailwind.config.ts` (utility classes) และ `src/styles/tokens.css` (CSS custom properties)

**สี**

| Token | ค่า | Tailwind |
| --- | --- | --- |
| Primary green | `#2c926a` | `brand-green` |
| Light green | `#eaf4ab` | `brand-light` |
| Secondary purple | `#922c84` | `brand-purple` |
| White | `#FAFAFA` | `brand-white` |
| Dark green | `#0D2C11` | `brand-dark` |
| Tab idle green (Section 5) | `#62ad8d` | `brand-mint` |
| Tab hover green (Section 5) | `#499e7a` | `brand-mint-dark` |

**Spacing scale** — 4, 8, 12, 16, 24, 32, 48, 64, 128px ตรงกับ Tailwind defaults (`1, 2, 3, 4, 6, 8, 12, 16, 32`)

**Layout / Grid**
- Container สูงสุด `1440px` (`max-w-container`)
- Margin: mobile `16px` (`px-4`), tablet `32px` (`md:px-8`), desktop `64px` (`lg:px-16`)
- Grid: 8 คอลัมน์ desktop (`lg:grid-cols-8`), 4 คอลัมน์ tablet (`md:grid-cols-4`), 1 คอลัมน์ mobile, gutter `24px` (`gap-6`)

**Typography**
- `font-display`: Ekkamai Vibe → Anuphan → IBM Plex Sans Thai → system
- `font-sans`: IBM Plex Sans Thai → system
- `.highlight-light-green` / `.highlight-dark` ใน `src/styles/tokens.css` สำหรับข้อความที่ถูก underline เน้นในย่อหน้า

## โครงสร้างโปรเจกต์

```text
public/
  favicon.svg
  fonts/                  # Ekkamai Vibe (Regular/Bold/Heavy, .woff2 + .ttf) + OFL.txt
  images/hero/            # ภาพสวนจริง 9 ภาพ (3 ภาพต่อช่อง) + CREDITS.md
src/
  App.tsx                 # ประกอบทุก section + เรียก useGsapReveal
  main.tsx
  styles/tokens.css       # @font-face, CSS variables, base layer, highlight utilities
  lib/cn.ts               # clsx + tailwind-merge
  hooks/
    useGsapReveal.ts      # ScrollTrigger reveal + concept circle stagger + cleanup
    useTabs.ts            # accessible roving-tabindex tabs (horizontal/vertical)
    usePrefersReducedMotion.ts # ติดตาม prefers-reduced-motion แบบ realtime
  data/                   # ข้อความและ metadata ของทุก section (typed)
    site.ts hero.ts concrete.ts policyIntro.ts concept.ts progress.ts
    pivot.ts challenge.ts response.ts synthesis.ts references.ts footer.ts
  components/
    layout/PageGrid.tsx   # Container, PageGrid
    ui/
      ImageSlot.tsx       # placeholder รูปภาพ (aspect: 4/3, 3/4, panoramic, 16/10, viz)
      ParkCarousel.tsx    # ช่องภาพสวน full-bleed สไลด์ขวา→ซ้าย 3 ภาพ + indicator
      LinkButton.tsx      # solid / inline / scrollTop (icon ได้)
      RichText.tsx        # แปลง **ข้อความ** เป็น <strong class="highlight-...">
      LineBreakText.tsx   # ใส่ <br /> ตาม array ของบรรทัด
    sections/             # 11 sections เรียงตามหน้า
      HeroSection.tsx
      ConcreteJungleSection.tsx
      PolicyIntroSection.tsx
      ConceptSection.tsx
      ProgressSection.tsx
      PivotSection.tsx
      ChallengeSection.tsx
      ResponseSection.tsx
      SynthesisSection.tsx
      ReferencesSection.tsx
      FooterSection.tsx
```

## Sections

1. **Hero** (`#hero`) — headline ถึง 128px บน desktop จัดกึ่งกลางแนวตั้ง (ต้นไม้ในหัวเรื่องอิงเส้น baseline ของตัวอักษร), subtitle, ปุ่ม "เลื่อนเพื่ออ่าน" ชิดล่างซ้าย (water 400 → hover เป็น Heavy 900 พร้อมลูกศรวนแบบ spring) และช่องภาพสวน full-bleed ชิดขอบขวาในกรอบ dark green 1px: ภาพใหญ่ 1 ช่อง + ภาพเล็ก 2 ช่อง แต่ละช่องสไลด์ภาพอัตโนมัติ 3 ภาพจากขวาไปซ้าย พร้อม indicator แบบเส้น 1px ที่กดเลือกภาพได้ครบทั้ง 3 ช่อง (active เป็น `brand-green`) — ภาพจริงและเครดิตดู `public/images/hero/CREDITS.md`
2. **Concrete Jungle** (`#concrete-jungle`) — panel พื้นเขียว **มี margin แนวนอน 64px บน desktop** (`lg:mx-16 lg:w-auto`) padding แนวนอน 16 / 32 / 64px ตาม breakpoint, paragraph 20px บน desktop, pixel map (`.svg` เดิมแปลงเป็น inline SVG cells ใน `ConcretePixelMap` + `concretePixelMap.ts`, `public/images/concrete/frame.svg` เก็บไว้เป็น source) วางกึ่งกลางแนวตั้งคอลัมน์ขวาและกว้างเต็มคอลัมน์ (สัดส่วนเดียวกับคอลัมน์ซ้าย); บน desktop (`min-width: 1024px`) panel เริ่มเป็นกล่องเขียว 100×100 กลางจอแล้วขยายเป็น panel จริงตอน scroll (pin + scrub) → heading fade in bounce แล้วคงอยู่ → paragraph แสดงทีละอันสลับกันโดยอยู่กึ่งกลางแนวตั้งของ panel (fade out อันเดิมก่อน fade in อันถัดไป) → pixel map ประกอบตัวทีละช่องแบบสุ่ม (`from: 'random'`: แม่น้ำขึ้นก่อน → กริดเข้มกระจาย → จุดเขียวสว่างเด้งขึ้น) → heading + paragraph + pixel art fade out ลอยขึ้นด้านบน → หลัง paragraph ครบ 1 หน้าจอ callout จึง fade in ลอยขึ้นมาจากด้านล่างมากลางหน้าจอ; pixel map มี idle pulse (จุดสว่าง/แม่น้ำ) และ hover แล้ว scale เป็น 1.1 (desktop pointer fine); Hero CTA label ขยาย scale 1.1 ตอน hover; reduced motion ปิด animation ทั้งหมด; มือถือ/แท็บเล็ตแสดง panel ปกติ
3. **Policy Intro** (`#policy-intro`) — heading, ข้อความ, panoramic image + portrait cutout
4. **Concept** (`#concept`) — คำอธิบาย + แผนภาพวงกลม packing (SVG 12 วง)
5. **Progress** (`#progress`) — **tab แนวนอน 3 แท็บ** (พื้นที่สีเขียวเพิ่มขึ้น / สวนกระจายตัวขึ้น / ประสิทธิภาพมากขึ้น)
6. **Pivot** (`#pivot`) — คำถามใหญ่ দুইสี
7. **Challenge** (`#challenge`) — panel พื้นม่วง + แผนที่จำลองรัศมี 800 เมตร
8. **Response** (`#response`) — heading, ข้อความ, ภาพ 3 ช่องแบบ grayscale
9. **Synthesis** (`#synthesis`) — **เมนูแนวตั้ง 4 หัวข้อ** พร้อมการ์ดสี 3 ใบต่อหัวข้อ + pixel background
10. **References** (`#references`) — รายการอ้างอิง + ภาพ 3 ช่อง
11. **Footer** (`#footer`) — เกี่ยวกับผู้จัดทำ, สารบัญ, social placeholders, scroll-to-top, wordmark

## Interaction & Accessibility

- **Section 5 tabs** (`ProgressSection` + `useTabs(..., 'horizontal')`): คลิกหรือกด `ArrowLeft` / `ArrowRight` (วนรอบ) และ `Home` / `End`, ใช้ roving `tabIndex` และ `aria-selected` / `aria-controls` / `aria-labelledby`
- **Section 9 menu** (`SynthesisSection` + `useTabs(..., 'vertical')`): คลิกหรือกด `ArrowUp` / `ArrowDown` (วนรอบ) และ `Home` / `End`
- **Panel ที่ไม่ active** ใช้ class `hidden` (ไม่ใช้ attribute `hidden`) เพื่อไม่ชนกับ utility `flex` ของ panel ใน Section 9
- **Anchor links** ทั้งหมด (`#hero`, `#concrete-jungle`, …) ใช้ smooth scroll จาก `html { scroll-behavior: smooth }`
- **GSAP reveal** (`useGsapReveal`): ทุก `[data-reveal]` ในแต่ละ `[data-section]` ทำ `fromTo({ y: 24, opacity: 0 } → { y: 0, opacity: 1 })` ด้วย `duration: 0.75`, `stagger: 0.1`, `ease: 'power2.out'`, trigger `top 84%`, `once: true`
- **Concept circles**: วงกลม `.concept-circle` ใน `[data-concept-circles]` ทำ `scale: 0 → 1` ด้วย `duration: 0.65`, `stagger: 0.045`, `ease: 'back.out(1.3)'`, trigger `top 78%`, `once: true`
- **Concrete panel intro** (`useGsapReveal`, `gsap.matchMedia('(min-width: 1024px)')`): timeline ผูก `ScrollTrigger` แบบ `pin` + `scrub: 1` (`start: 'top top'`, end ยาวตามจำนวน item) บน `[data-concrete-intro-stage]` — กล่อง 100×100 เลื่อนขึ้นจากล่างจอถึงกลางจอ → ขยาย `scaleX/scaleY` เป็น panel เต็ม (`transform-origin: 50% 50%`) → `[data-concrete-content]` fade in → `[data-concrete-heading]` fade in bounce ครั้งเดียวแล้วคงอยู่ ส่วน `[data-concrete-item]` (paragraph) แสดงทีละอันและจัดกึ่งกลางแนวตั้งของ panel: fade in ด้วย `y: 40 → 0` (`back.out(1.8)`) + opacity, ก่อนหน้า fade out (`y: -24`) แล้วตัวถัดไปจึงเข้ามา; จากนั้น `[data-concrete-heading]`, paragraph และ `[data-concrete-pixel]` fade out พร้อมลอยขึ้น (`y: -80`) หลัง paragraph สุดท้ายแสดงครบ รออีก 1 viewport (`CALLOUT_DELAY = 1`) แล้ว `[data-concrete-callout]` จึง fade in พร้อมลอยขึ้นจากด้านล่างมาที่กึ่งกลางหน้าจอ (`y ≈ 35svh → 0`); pixel map (`ConcretePixelMap`, inline SVG cells แยก layer `blue`/`dark`/`bright`) ประกอบตัวด้วย `opacity` + `scale` stagger แบบสุ่ม (`from: 'random'`: แม่น้ำ → กริดเข้ม → จุดสว่าง) แล้วมี idle pulse ด้วย CSS keyframes บน `fill-opacity` (`.pixel-map-bright`, `.pixel-map-river` — แยกจาก GSAP opacity) และ hover บน `<svg>` แล้ว `transform: scale(1.1)` (toggle class `is-hovered`, transition CSS, ข้ามเมื่อ reduced motion หรือไม่มี hover); ค่า geometry เป็น function-based + `invalidateOnRefresh` จึงคำนวณใหม่เมื่อ resize/โหลดฟอนต์เสร็จ และ `[data-reveal]` ภายใน panel ถูกข้ามบน desktop (บนมือถือ/แท็บเล็ตยังใช้ reveal ปกติและแสดงทุก item พร้อมกัน)
- **`prefers-reduced-motion: reduce`**: GSAP hook จะไม่สร้าง reveal animation เลย และ CSS ตัดการเคลื่อนไหว/`animation` ทั้งหมด แต่ยังคง color/opacity transition 200ms ไว้เป็น feedback (เช่นน้ำหนักตัวอักษรในปุ่ม CTA ที่ crossfade ด้วย opacity) และปิด smooth scroll
- **Hero carousels** (`ParkCarousel`): แต่ละช่องมี 3 ภาพ เลื่อนด้วย `translateX(-index * 100%)` (ภาพใหม่เข้ามาทางขวา ภาพเดิมออกทางซ้าย) ด้วย duration 1100ms; เริ่มสไลด์แรกหลัง 800 / 2300 / 3900ms และสลับทุก 5200 / 5900 / 6600ms เพื่อไม่ให้ตรงกัน; หยุดชั่วคราวเมื่อ hover หรือ focus ภายในช่อง และไม่เลื่อนเมื่อแท็บถูกซ่อน; indicator เป็นปุ่มเส้นสูง 1px กดเพื่อเลือกภาพได้ (aria-label + aria-current) และ active เป็นสี `brand-green`; ถ้า `prefers-reduced-motion: reduce` จะค้างที่ภาพแรก
- **Hero CTA**: idle เป็น Regular 400, hover เป็น Heavy 900 แบบ morph — เลเยอร์ Regular เพิ่มความหนาด้วย `-webkit-text-stroke-width` (ผ่าน `@property --sw`, `paint-order: stroke fill`) และขยาย `scaleX(1 → 1.154)` พร้อมกัน 340ms (`cubic-bezier(0.4, 0, 0.2, 1)`) แล้วค่อย crossfade ลงตัวบนฟอนต์ Heavy จริงช่วง 90ms สุดท้าย (reduced-motion: ตัด stroke/transform เหลือ opacity crossfade 200ms โดยไม่มี delay) พร้อมพื้น `brand-dark`; ลูกศรมีคลาส `.cta-arrow` เล่น keyframes `cta-arrow-drop` ครั้งเดียวต่อการ hover (0.85s): เลื่อนลงออกนอกกรอบ → โผล่จากด้านบน → เด้งกลับเข้าที่แบบ spring (`cubic-bezier(0.34, 1.56, 0.64, 1)`) ประกาศใน `src/styles/tokens.css` ภายใต้ `@media (hover: hover) and (pointer: fine)`; ฟอนต์ Heavy (900) ถูกโหลดตั้งแต่หน้าแรกเพราะเลเยอร์ Heavy อยู่ใน DOM
- **Cleanup**: ทุก tween อยู่ใน `gsap.context()` + `gsap.matchMedia()` และ revert ตอน unmount (รองรับ React StrictMode)
- **Focus states**: ทุกปุ่ม/ลิงก์มี `focus-visible` outline ตามสีของแต่ละพื้นหลัง

## การแก้ไขเนื้อหา

- ข้อความทั้งหมดอยู่ใน `src/data/*.ts` แยกตาม section — แก้ข้อความได้โดยไม่ต้องแตะ component
- ในข้อความ long-form ใช้ `**ข้อความ**` เพื่อสร้าง highlight (มี class `highlight-light-green` หรือ `highlight-dark` ตามพื้นหลัง)
- `ImageSlot` เป็น placeholder สำหรับรูปจริงในอนาคต: ส่ง `label`, `meta`, `ariaLabel`, `aspect`, `variant` (`default` / `grayscale` / `onGreen` / `cutout`) และ icon (Lucide) ได้
- รูปภาพทุกช่องมี `role="img"` + `aria-label` เพื่อให้ screen reader อ่านความหมายได้แม้ยังไม่มีรูปจริง

## ฟอนต์

- **Ekkamai Vibe** (display) รวมไฟล์ไว้ใน `public/fonts/` แล้ว (Regular 400, Bold 700, Heavy 900 — `.woff2` + `.ttf`) พร้อม `OFL.txt` และ `FONTLOG.txt` ประกาศ `@font-face` ใน `src/styles/tokens.css`
- ฟอนต์ทางการไม่มีน้ำหนัก 600 ดังนั้น `font-semibold` จะถูก browser จับคู่ไปที่ Bold (700)
- รายละเอียดเพิ่มเติมดู `public/fonts/README.md`
- **Anuphan** (display fallback) และ **IBM Plex Sans Thai** (body) โหลดจาก Google Fonts ใน `index.html`

## หมายเหตุเรื่องความตรงกับต้นฉบับ

- Desktop (1440px) เทียบกับ `index.html` เดิมแบบ pixel diff แล้ว โครงสร้าง/ระยะห่าง/สีตรงกัน (ก่อนเพิ่มไฟล์ฟอนต์ Ekkamai Vibe จริง ต่างกันเพียง ~0.01% ของพิกเซล)
- ต้นฉบับเดิมมีชื่อ `Ekkamai Vibe` ใน font stack แต่ไม่ได้ฝังไฟล์ฟอนต์ ทำให้เครื่องที่ไม่มีฟอนต์นี้ติดตั้งจะ fallback ไปที่ Anuphan — โปรเจกต์นี้จึงฝังฟอนต์จริงไว้ ทำให้แสดงผลด้วย Ekkamai Vibe ตามที่ผู้ออกแบบตั้งใจ
- ตรวจสอบแล้วที่ความกว้าง 390 / 768 / 1024 / 1280 / 1440px ไม่มี horizontal overflow
