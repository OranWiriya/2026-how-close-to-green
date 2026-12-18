# Ekkamai Vibe

ฟอนต์ display ของโปรเจกต์นี้เป็นฟอนต์ **Ekkamai Vibe** โดย Worachet Deeyai
(OFL 1.1) ซึ่งรวมไฟล์ไว้ในโฟลเดอร์นี้แล้ว เพื่อให้หน้าเว็บเรนเดอร์ด้วยฟอนต์ที่ออกแบบไว้ได้ทุกเครื่อง

| น้ำหนัก | ไฟล์ WOFF2 | ไฟล์ TTF | หมายเหตุ |
| --- | --- | --- | --- |
| 400 Regular | `EkkamaiVibe-Regular.woff2` | `EkkamaiVibe-Regular.ttf` | ใช้กับ body ใน display stack |
| 700 Bold | `EkkamaiVibe-Bold.woff2` | `EkkamaiVibe-Bold.ttf` | ใช้กับ `font-bold` และ `font-semibold` (600 จะ map ไปที่ 700) |
| 900 Heavy | `EkkamaiVibe-Heavy.woff2` | `EkkamaiVibe-Heavy.ttf` | ประกาศไว้ใน `@font-face` เผื่อใช้ในอนาคต |

- `@font-face` ทั้งหมดอยู่ใน `src/styles/tokens.css`
- ฟอนต์ทางการมี 5 น้ำหนัก (Thin 100, Light 300, Regular 400, Bold 700, Heavy 900) ไม่มี SemiBold 600
  ดังนั้น CSS ที่ระบุ `font-weight: 600` จะถูก browser จับคู่ไปที่ Bold (700) โดยอัตโนมัติ
- หากต้องการเปลี่ยนไฟล์ ให้วางทับชื่อเดิม หรือแก้ `@font-face` ใน `src/styles/tokens.css`
- ฟอนต์ body (`--font-sans`) คือ **IBM Plex Sans Thai** และ display fallback คือ **Anuphan** โหลดจาก Google Fonts ใน `index.html`

## แหล่งที่มาและสัญญาอนุญาต

- ต้นทาง: <https://github.com/worachetdee/ekkamai-vibe>
- สัญญาอนุญาต: SIL Open Font License 1.1 ดู `OFL.txt` (และ `FONTLOG.txt` สำหรับบันทึกการเปลี่ยนแปลง)
- ไฟล์ `.woff2` แปลงมาจาก `.ttf` ต้นฉบับด้วย `ttf2woff2` โดยไม่ดัดแปลงตัวฟอนต์
