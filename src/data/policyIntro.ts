import type { ImageSlotData } from './hero'

export const policyIntro = {
  heading: ['ผู้ที่แข็งแกร่งที่สุด', 'ในปฐพีมาถึงแล้ว'],
  paragraphs: [
    'คุณชัชชาติ สิทธิพันธุ์ ได้รับเลือกเป็นผู้ว่าฯ กทม. เมื่อวันที่ 22 พฤษภาคม 2565 พร้อมนโยบาย 216 ข้อ ซึ่งมีเรื่องการพัฒนาเมืองและพื้นที่สีเขียวเป็นส่วนหนึ่ง โดยหนึ่งในนโยบายเด่นนั้นก็คือ **“สวน 15 นาที”**',
    'โครงการ สวน 15 นาที นั้นเป็นโครงการ ที่จะสร้างสวนสาธารณะขนาดเล็กกระจายอยู่ทั่วทุกพื้นที่ของกรุงเทพฯ **เพื่อให้ทุกคนสามารถเข้าถึงพื้นที่สีเขียวได้ภายใน 15 นาที**',
  ],
  panorama: {
    label: 'Section 3 Panoramic Park Background',
    meta: 'Mockup Slot • Aspect 21:6 (Desktop) / 16:7 (Mobile)',
    ariaLabel: 'ภาพมุมกว้างสวนสาธารณะในกรุงเทพฯ',
  } satisfies ImageSlotData,
  cutout: {
    label: 'Cutout Portrait (PNG)',
    meta: 'Aspect 3:4',
    ariaLabel: 'ภาพไดคัทผู้ว่าฯ ชัชชาติ สิทธิพันธุ์',
  } satisfies ImageSlotData,
} as const
