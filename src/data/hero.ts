import type { ParkPhoto } from '../components/ui/ParkCarousel'

export interface ImageSlotData {
  label: string
  meta: string
  ariaLabel: string
}

export interface HeroImageSlotData {
  id: 'main' | 'left' | 'right'
  photos: ParkPhoto[]
}

export const hero = {
  title: {
    line1: 'ใกล้แค่ไหน',
    line2: 'ถึงสวน',
  },
  subtitle: [
    'จากนโยบายสวน 15 นาทีของผู้ว่าชัชชาติ',
    'ถึงผลงานจริง ในปีพ.ศ. 2569',
    'เป็นอย่างไรบ้าง',
  ],
  cta: {
    label: 'เลื่อนเพื่ออ่าน',
    href: '#concrete-jungle',
  },
  imageSlots: [
    {
      id: 'main',
      photos: [
        {
          src: '/images/hero/lumphini-1.jpg',
          alt: 'ทะเลสาบสวนลุมพินีกับศาลาริมน้ำและตึกสูงใจกลางกรุงเทพมหานคร',
          park: 'สวนลุมพินี',
        },
        {
          src: '/images/hero/benjakitti-park.jpg',
          alt: 'ทางเดินเลียบสระน้ำและต้นตาลในสวนเบญจกิติ',
          park: 'สวนเบญจกิติ',
        },
        {
          src: '/images/hero/chatuchak-1.jpg',
          alt: 'สะพานโค้งสีชมพูข้ามทะเลสาบในสวนจตุจักร',
          park: 'สวนจตุจักร',
        },
      ],
    },
    {
      id: 'left',
      photos: [
        {
          src: '/images/hero/benchakitti-forest-1.jpg',
          alt: 'ทุ่งหญ้าและทางเดินยกระดับในสวนป่าเบญจกิติ',
          park: 'สวนป่าเบญจกิติ',
        },
        {
          src: '/images/hero/pedestrian-bridge.jpg',
          alt: 'สะพานคนเดินสีเขียวทอดยาวตัดกับตึกสูงในกรุงเทพมหานคร',
          park: 'สะพานเชื่อมสวนลุมพินี–เบญจกิติ',
        },
        {
          src: '/images/hero/benjakitti-one-bangkok.jpg',
          alt: 'ทะเลสาบสวนเบญจกิติและเส้นขอบฟ้าเมือง',
          park: 'สวนเบญจกิติ',
        },
      ],
    },
    {
      id: 'right',
      photos: [
        {
          src: '/images/hero/chatuchak-2.jpg',
          alt: 'ม้านั่งสีเขียวริมสนามหญ้าและสะพานในสวนจตุจักร',
          park: 'สวนจตุจักร',
        },
        {
          src: '/images/hero/benchakitti-forest-2.jpg',
          alt: 'บอร์ดวอล์กกลางทุ่งหญ้าในสวนป่าเบญจกิติ',
          park: 'สวนป่าเบญจกิติ',
        },
        {
          src: '/images/hero/lumphini-2.jpg',
          alt: 'สนามหญ้าและทะเลสาบสวนลุมพินี',
          park: 'สวนลุมพินี',
        },
      ],
    },
  ] satisfies HeroImageSlotData[],
} as const
