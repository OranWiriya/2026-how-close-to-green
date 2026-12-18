export interface FooterNavItem {
  label: string
  href: string
}

export interface FooterSocialItem {
  label: string
  title: string
  href?: string
}

export const footer = {
  aboutTitle: 'เกี่ยวกับผู้จัดทำ',
  avatarAriaLabel: 'ภาพโปรไฟล์ผู้จัดทำ (Mockup)',
  bio: 'สวัสดี ผมชื่อ โอคาร วิริยะ ปัจจุบันทำงานแล้ว สนใจด้านเมืองสังคม ชอบเดินเก็บ ชอบเรื่องราวที่เกี่ยวกับการนำข้อมูล จากโลกจริงมาเรียบเรียงผ่านงานอินโฟกราฟิก ชื่นชอบงานสถาปัตย์ UXUI coding ต่างๆ',
  navTitle: 'หัวข้อ',
  navAriaLabel: 'สารบัญหัวข้อ',
  navItems: [
    { label: 'จากป่าคอนกรีต', href: '#concrete-jungle' },
    { label: 'สวนมาแล้ว', href: '#policy-intro' },
    { label: 'ความหมาย', href: '#concept' },
    { label: 'จากนโยบาย', href: '#progress' },
    { label: 'สวนเพิ่ม คนใช้งานเพิ่ม?', href: '#pivot' },
    { label: '800 เมตร อุดมคติ', href: '#challenge' },
    { label: 'กทม. ไม่นิ่งนอนใจ', href: '#response' },
    { label: 'กรุงเทพที่ดีเป็นอย่างไร', href: '#synthesis' },
    { label: 'ที่มาข้อมูล', href: '#references' },
  ] as FooterNavItem[],
  socialTitle: 'social media',
  socialItems: [
    { label: 'Github', title: 'รอใส่ลิงก์ GitHub จริง' },
    { label: 'Facebook', title: 'รอใส่ลิงก์ Facebook จริง' },
    { label: 'Line', title: 'รอใส่ลิงก์ Line จริง' },
  ] as FooterSocialItem[],
  scrollTop: {
    label: 'Scroll to top',
    href: '#hero',
  },
}
