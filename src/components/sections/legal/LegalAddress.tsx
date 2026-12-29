import { Fragment } from 'react'

type LegalAddressProps = {
  lines: readonly string[]
}

/** Adresse postale, une ligne par élément. */
export function LegalAddress({ lines }: LegalAddressProps) {
  return lines.map((line, index) => (
    <Fragment key={line}>
      {index > 0 && <br />}
      {line}
    </Fragment>
  ))
}
