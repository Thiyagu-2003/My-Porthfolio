import React, { useEffect, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-/<=>_';

interface ScrambleTextProps {
  text: string;
  trigger?: boolean;
  durationMs?: number;
  className?: string;
}

const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  trigger = true,
  durationMs = 550,
  className = 'font-mono tabular-nums',
}) => {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (!trigger) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setOutput(text);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const len = Math.max(text.length, 1);
    const perCharWindow = durationMs / len;
    let lastGlyphSwap = 0;
    let currentScrambled = text.split('');

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const shouldSwapGlyphs = now - lastGlyphSwap >= 36;
      if (shouldSwapGlyphs) {
        lastGlyphSwap = now;
      }

      let allSettled = true;
      const nextChars = new Array<string>(text.length);

      for (let i = 0; i < text.length; i++) {
        const targetChar = text[i];
        if (targetChar === ' ') {
          nextChars[i] = ' ';
          continue;
        }

        const settleAt = (i + 1) * perCharWindow;
        if (elapsed >= settleAt) {
          nextChars[i] = targetChar;
        } else {
          allSettled = false;
          if (shouldSwapGlyphs || !currentScrambled[i] || currentScrambled[i] === ' ') {
            nextChars[i] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          } else {
            nextChars[i] = currentScrambled[i];
          }
        }
      }

      currentScrambled = nextChars;
      setOutput(nextChars.join(''));

      if (!allSettled) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        setOutput(text);
      }
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [text, trigger, durationMs]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{output}</span>
    </span>
  );
};

export default ScrambleText;
