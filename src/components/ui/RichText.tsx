import { Fragment } from 'react'

export interface RichTextProps {
  /** Copy where `**highlight**` marks an emphasised phrase. */
  text: string
  highlightClassName?: string
}

/** Renders inline `**highlight**` markers as styled <strong> elements. */
export function RichText({
  text,
  highlightClassName = 'font-semibold',
}: RichTextProps) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean)

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={index} className={highlightClassName}>
              {part.slice(2, -2)}
            </strong>
          )
        }

        return <Fragment key={index}>{part}</Fragment>
      })}
    </>
  )
}
