import { Fragment } from 'react'

export interface LineBreakTextProps {
  lines: readonly string[]
}

/** Renders an array of lines separated by <br /> without extra wrappers. */
export function LineBreakText({ lines }: LineBreakTextProps) {
  return (
    <>
      {lines.map((line, index) => (
        <Fragment key={`${line}-${index}`}>
          {line}
          {index < lines.length - 1 ? <br /> : null}
        </Fragment>
      ))}
    </>
  )
}
