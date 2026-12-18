import type { ImageSlotData } from './hero'

export interface ReferenceItem {
  title: string
  description: string
  href?: string
}

export const references = {
  heading: 'ที่มา',
  mockupNote: 'Mockup Layout — รอใส่ลิงก์อ้างอิงจริง',
  items: [
    {
      title: 'VLR.gg — match and agent statistics',
      description:
        'Primary match record. Accessed through the VCT dataset compiled by Ryan Luong on Kaggle (MIT License).',
    },
    {
      title: 'Riot Games — Patch 12.05 notes',
      description: 'Yoru changes, released March 17, 2026.',
    },
    {
      title: 'Liquipedia — Patch 12.09',
      description: 'Patch summary and release date cross-check.',
    },
    {
      title: 'VLR.gg — match and agent statistics',
      description:
        'Primary match record. Accessed through the VCT dataset compiled by Ryan Luong on Kaggle (MIT License).',
    },
    {
      title: 'Riot Games — Patch 12.05 notes',
      description: 'Yoru changes, released March 17, 2026.',
    },
    {
      title: 'Liquipedia — Patch 12.09',
      description: 'Patch summary and release date cross-check.',
    },
    {
      title: 'VLR.gg — match and agent statistics',
      description:
        'Primary match record. Accessed through the VCT dataset compiled by Ryan Luong on Kaggle (MIT License).',
    },
    {
      title: 'Riot Games — Patch 12.05 notes',
      description: 'Yoru changes, released March 17, 2026.',
    },
    {
      title: 'Liquipedia — Patch 12.09',
      description: 'Patch summary and release date cross-check.',
    },
  ] as ReferenceItem[],
  images: [
    {
      label: 'References Photo 1 (Park Trees & Path)',
      meta: 'Mockup Slot • Aspect 16:10',
      ariaLabel: 'ภาพสวนสาธารณะและต้นไม้ใหญ่ริมทางเดิน (Mockup)',
    },
    {
      label: 'References Photo 2 (Park Bench & Shade)',
      meta: 'Mockup Slot • Aspect 16:10',
      ariaLabel: 'ภาพประชาชนนั่งพักผ่อนบนม้านั่งในสวนสาธารณะ (Mockup)',
    },
    {
      label: 'References Photo 3 (Park Lake & Skyline)',
      meta: 'Mockup Slot • Aspect 16:10',
      ariaLabel: 'ภาพบึงน้ำในสวนสาธารณะและตึกสูงกรุงเทพฯ (Mockup)',
    },
  ] satisfies ImageSlotData[],
}
