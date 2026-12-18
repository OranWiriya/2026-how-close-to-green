import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'

export type TabOrientation = 'horizontal' | 'vertical'

/**
 * Accessible roving-tabindex behaviour shared by the horizontal tabs in
 * Section 5 and the vertical menu in Section 9.
 */
export function useTabs(count: number, orientation: TabOrientation = 'horizontal') {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const activate = (index: number, focus: boolean) => {
    setActiveIndex(index)
    if (focus) {
      tabRefs.current[index]?.focus()
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const nextKey = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown'
    const previousKey = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp'

    let target: number | null = null

    switch (event.key) {
      case nextKey:
        target = (index + 1) % count
        break
      case previousKey:
        target = (index - 1 + count) % count
        break
      case 'Home':
        target = 0
        break
      case 'End':
        target = count - 1
        break
      default:
        break
    }

    if (target !== null) {
      event.preventDefault()
      activate(target, true)
    }
  }

  const getTabProps = (index: number) => ({
    ref: (element: HTMLButtonElement | null) => {
      tabRefs.current[index] = element
    },
    role: 'tab' as const,
    'aria-selected': index === activeIndex,
    tabIndex: index === activeIndex ? 0 : -1,
    onClick: () => setActiveIndex(index),
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => handleKeyDown(event, index),
  })

  return { activeIndex, getTabProps }
}
