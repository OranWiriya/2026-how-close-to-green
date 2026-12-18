import type { ImageSlotData } from './hero'

export const response = {
  heading: 'กทม. ไม่นิ่งนอนใจ',
  copy: 'หลังจากได้รับ feedback จากประชาชนและสื่อมวลชนต่างๆ ทางกทม. เองก็ไม่นิ่งนอนใจและรับฟังเรื่องให้สามารถพัฒนานโยบาย สวน 15 นาที ในด้านต่างๆ อีก โดยจะพยายามนำข้อเสนอจากประชาชนมาพิจารณาและปรับปรุงให้ดียิ่งขึ้นเพิ่มเติม รวมไปถึงพยายามเพิ่มกระบวนการการมีส่วนร่วมของชุมชน เพื่อพัฒนาและสร้างสวน 15 นาที ที่ตอบโจทย์กับชุมชนคนกทม. มากยิ่งขึ้น',
  images: [
    {
      label: 'Response Photo 1 (Grayscale)',
      meta: 'Mockup Slot • Aspect 3:4',
      ariaLabel: 'ภาพขาวดำพื้นที่สวนสาธารณะขนาดเล็กหน้าอาคาร (Mockup)',
    },
    {
      label: 'Response Photo 2 (Grayscale)',
      meta: 'Mockup Slot • Aspect 3:4',
      ariaLabel: 'ภาพขาวดำประชาชนและเด็กๆ ใช้งานพื้นที่สวน (Mockup)',
    },
    {
      label: 'Response Photo 3 (Grayscale)',
      meta: 'Mockup Slot • Aspect 3:4',
      ariaLabel: 'ภาพขาวดำการลงพื้นที่รับฟังความคิดเห็นชุมชน (Mockup)',
    },
  ] satisfies ImageSlotData[],
} as const
