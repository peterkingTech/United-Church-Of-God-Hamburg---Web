import { Fragment, type ReactNode } from "react";

/**
 * Running text where hyphenated words (e.g. "pre-eminence") never split across lines. Uses a no-wrap
 * span rather than U+2011, which the site's fonts do not contain.
 */
export function keepHyphenated(text: string): ReactNode {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    /\S+-\S+/.test(part) ? (
      <span key={i} className="nowrap">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
