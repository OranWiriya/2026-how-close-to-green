export type ConceptCircleTone = 'green' | 'dark' | 'light'

export interface ConceptCircle {
  cx: number
  cy: number
  r: number
  tone: ConceptCircleTone
}

export const concept = {
  heading: [
    'โครงการสวน 15 นาที',
    'ไม่ใช่แค่การสร้างสวนขึ้นมาใหม่',
    'แต่ยังรวมไปถึงการพัฒนาที่ดินที่มีอยู่',
    'ให้เกิดประสิทธิภาพมากขึ้น',
  ],
  paragraphs: [
    'หากเปรียบถึงพื้นที่หรือพื้นที่ทั้งหมดที่มีของ กรุงเทพมหานคร เราถึงจะสามารถใส่พื้นที่สีเขียวเข้าไปเป็นขนาดใหญ่ๆ ได้เพียงไม่กี่ก้อนจะเห็นดังเปรียบเสมือนสวนที่กรุงเทพฯมีอยู่แล้วในตอนนี้',
    'หากจะเพิ่มพื้นที่สีเขียว ด้วยวิธีการสร้างพื้นที่สีเขียวขนาดใหญ่แบบที่เคยทำมาอาจจะไม่สอดคล้องกับสภาพแวดล้อมของกรุงเทพในตอนนี้',
    'นโยบายสวน 15 นาที จึงไม่ใช่การสร้างขนาดใหญ่แต่เป็นการจัดสรรพื้นที่ไม่ว่าจะไปเป็นพื้นที่รกร้าง, จุดจอดใต้โครงสร้างพื้นฐาน, พื้นที่ว่างหน้าอาคารราชการและเอกชน เข้ามาสร้างแทรกสอดไปในตัวเมืองโดยมีข้อเสนอจูงใจให้เอกชนเข้าร่วมกับทางภาครัฐ',
  ],
  diagramAriaLabel:
    'แผนภาพวงกลมเปรียบเทียบสวนขนาดใหญ่กับสวนขนาดเล็กที่กระจายตัวแทรกในพื้นที่ว่างของเมือง',
  circles: [
    // Large existing parks
    { cx: 122, cy: 118, r: 88, tone: 'green' },
    { cx: 282, cy: 222, r: 98, tone: 'green' },
    { cx: 116, cy: 306, r: 84, tone: 'green' },
    // Medium-small infill pocket parks
    { cx: 250, cy: 84, r: 34, tone: 'dark' },
    { cx: 326, cy: 96, r: 24, tone: 'light' },
    { cx: 212, cy: 166, r: 20, tone: 'light' },
    { cx: 348, cy: 138, r: 14, tone: 'dark' },
    { cx: 184, cy: 218, r: 16, tone: 'dark' },
    { cx: 222, cy: 350, r: 26, tone: 'dark' },
    { cx: 282, cy: 356, r: 22, tone: 'light' },
    { cx: 342, cy: 342, r: 18, tone: 'dark' },
    { cx: 56, cy: 216, r: 14, tone: 'light' },
    { cx: 294, cy: 48, r: 15, tone: 'dark' },
    { cx: 364, cy: 306, r: 12, tone: 'light' },
  ] satisfies ConceptCircle[],
} as const

export const conceptCircleFills: Record<ConceptCircleTone, string> = {
  green: '#2c926a',
  dark: '#0d2c11',
  light: '#eaf4ab',
}
