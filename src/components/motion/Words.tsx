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

/**
 * Splits on spaces and marks words inside _underscores_ as italic. An italic phrase is kept as one
 * unbreakable unit (words joined by a no-break space), so a name like "Grace Arena" never splits
 * across two lines.
 */
function splitWords(text: string): { word: string; italic: boolean }[] {
  const out: { word: string; italic: boolean }[] = [];
  let phrase: string[] | null = null;
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    const opens = raw.startsWith("_");
    const closes = raw.endsWith("_") && (raw.length > 1 || !opens);
    const word = raw.replace(/_/g, "");
    if (opens) phrase = [];
    if (phrase) {
      phrase.push(word);
      if (closes) {
        out.push({ word: phrase.join("\u00a0"), italic: true });
        phrase = null;
      }
    } else {
      out.push({ word, italic: false });
    }
  }
  if (phrase) out.push({ word: phrase.join("\u00a0"), italic: true });
  return out;
}
