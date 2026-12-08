import type { CSSProperties } from "react";
import styles from "./scroll-reveal.module.css";

export function RevealText({ text }: Readonly<{ text: string }>) {
  let index = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, wordIndex) => (
          <span key={`${wordIndex}-${word}`}>
            {wordIndex > 0 ? " " : null}
            <span className={styles.word}>
              {Array.from(word, (letter, letterIndex) => (
                <span
                  className={styles.glyph}
                  key={`${letterIndex}-${letter}`}
                  style={{ "--glyph-delay": `${Math.min(index++, 17) * 18}ms` } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
