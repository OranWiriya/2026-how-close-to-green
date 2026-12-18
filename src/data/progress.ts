export type ProgressVizIcon = 'chart' | 'map' | 'grid'

export interface ProgressTab {
  id: string
  label: string
  copy: string
  highlight?: string
  mockupTag?: string
  viz: {
    icon: ProgressVizIcon
    label: string
    meta: string
    ariaLabel: string
  }
}

export const progress = {
  heading: ['จากนโยบายสู่ผลงานจริง:', 'กรุงเทพฯ เปลี่ยนไปแค่ไหน'],
  tablistLabel: 'ผลลัพธ์โครงการสวน 15 นาที',
  tabs: [
    {
      id: 'green-area',
      label: 'พื้นที่สีเขียวเพิ่มขึ้น',
      copy: 'หลังจากเริ่มต้นขับเคลื่อนนโยบายสวน 15 นาที กรุงเทพมหานครมีความคืบหน้าในการพัฒนาและปรับปรุงพื้นที่สีเขียวอย่างต่อเนื่อง โดยข้อมูลจากเว็บไซต์ Greener Bangkok แสดงจำนวนสวน 15 นาทีสะสมอยู่ที่ 530 แห่ง และมีรายงานการตรวจประเมินของ กทม. เมื่อวันที่ 22 พฤษภาคม พ.ศ. 2569 ระบุว่ามีสวนที่เข้ารับการประเมิน 531 แห่ง และผ่านเกณฑ์',
      highlight: '529 แห่ง',
      viz: {
        icon: 'chart',
        label: 'Data Visualization Slot — พื้นที่สีเขียวเพิ่มขึ้น',
        meta: 'Mockup Placeholder • รอเชื่อมกราฟ/ข้อมูลจริง',
        ariaLabel: 'พื้นที่วางกราฟแสดงการเพิ่มขึ้นของพื้นที่สีเขียว (Mockup)',
      },
    },
    {
      id: 'distribution',
      label: 'สวนกระจายตัวขึ้น',
      copy: 'พื้นที่สำหรับนำเสนอข้อมูลการกระจายตัวของสวน 15 นาทีในแต่ละเขตของกรุงเทพมหานคร เพื่อเปรียบเทียบความครอบคลุมระหว่างพื้นที่ชั้นใน ชั้นกลาง และชั้นนอกของเมือง (สามารถแทนที่ด้วยข้อความและตัวเลขจริงได้ทันทีโดยโครงสร้าง Layout คงเดิม)',
      mockupTag: 'Mockup Content — รอใส่ข้อมูลจริง',
      viz: {
        icon: 'map',
        label: 'Data Visualization Slot — สวนกระจายตัวขึ้น',
        meta: 'Mockup Placeholder • รอเชื่อมกราฟ/แผนที่จริง',
        ariaLabel: 'พื้นที่วางแผนที่หรือกราฟแสดงการกระจายตัวของสวน (Mockup)',
      },
    },
    {
      id: 'efficiency',
      label: 'ประสิทธิภาพมากขึ้น',
      copy: 'พื้นที่สำหรับนำเสนอข้อมูลการพัฒนาที่ดินเดิม พื้นที่รกร้าง และพื้นที่ใต้โครงสร้างพื้นฐาน ให้เกิดประโยชน์สูงสุด รวมถึงความร่วมมือกับภาคเอกชนในการดูแลรักษาพื้นที่สีเขียว (สามารถแทนที่ด้วยข้อความและตัวเลขจริงได้ทันทีโดยโครงสร้าง Layout คงเดิม)',
      mockupTag: 'Mockup Content — รอใส่ข้อมูลจริง',
      viz: {
        icon: 'grid',
        label: 'Data Visualization Slot — ประสิทธิภาพมากขึ้น',
        meta: 'Mockup Placeholder • รอเชื่อมกราฟ/ข้อมูลจริง',
        ariaLabel: 'พื้นที่วางกราฟแสดงประสิทธิภาพการใช้พื้นที่ (Mockup)',
      },
    },
  ] as ProgressTab[],
}
