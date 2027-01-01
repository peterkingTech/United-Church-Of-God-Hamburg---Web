import type { CSSProperties, ElementType } from "react";
import { cx } from "@/lib/cx";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Delay before the first word, in ms. */
  delay?: number;
  /** Reveal on load instead of on scroll (hero headlines). */
  immediate?: boolean;
  id?: string;
};

/**
 * A headline whose words rise from a mask one after another.
 * Wrap words in _underscores_ to set them in the italic serif accent. The full sentence is exposed
 * once to assistive technology (aria-label); the word spans are hidden from it.
 */
export function Words({ text, as: Tag = "h2", className, delay = 0, immediate, id }: Props) {
  const plain = text.replace(/_/g, "");
  const tokens = splitWords(text);
  // A <span> cannot carry an accessible name; the caller then provides sr-only text and this stays hidden.
  const inline = Tag === "span";

  return (
    <Tag
      id={id}
      className={cx("words", className)}
      data-words=""
      data-immediate={immediate ? "" : undefined}
      aria-label={inline ? undefined : plain}
      aria-hidden={inline ? true : undefined}
      style={{ "--base": `${delay}ms` } as CSSProperties}
    >
      {tokens.map(({ word, italic: isItalic }, i) => {
        return (
          <span key={i} aria-hidden="true">
            <span className="word" style={{ "--i": i } as CSSProperties}>
              <span className={isItalic ? "t-serif" : undefined}>{word}</span>
            </span>
            {i < tokens.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}

/** Splits on spaces and marks words inside _underscores_ as italic. */
function splitWords(text: string): { word: string; italic: boolean }[] {
  const out: { word: string; italic: boolean }[] = [];
  let open = false;
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    const opens = raw.startsWith("_");
    const closes = raw.endsWith("_") && (raw.length > 1 || !opens);
    if (opens) open = true;
    out.push({ word: raw.replace(/_/g, ""), italic: open });
    if (closes) open = false;
  }
  return out;
}
