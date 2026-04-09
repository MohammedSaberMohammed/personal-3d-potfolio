'use client';

/**
 * V6 typewriter cycling text — types/erases through an array of words forever.
 *
 * Per V6 spec timings:
 *   - Type:  150ms / char
 *   - Hold:  3000ms
 *   - Erase: 80ms / char
 *   - Pause between words: 400ms
 *
 * Used as the center text inside HudFrame.
 */

import { useEffect, useRef, useState } from 'react';

interface TypewriterCycleProps {
  words: string[];
  typeMs?: number;
  holdMs?: number;
  eraseMs?: number;
  pauseMs?: number;
  className?: string;
  cursorColor?: string;
}

type Phase = 'typing' | 'holding' | 'erasing' | 'pausing';

export default function TypewriterCycle({
  words,
  typeMs = 150,
  holdMs = 3000,
  eraseMs = 80,
  pauseMs = 400,
  className = '',
  cursorColor = 'currentColor',
}: TypewriterCycleProps) {
  const [text, setText] = useState('');
  const indexRef = useRef(0);
  const phaseRef = useRef<Phase>('typing');
  const charRef = useRef(0);

  useEffect(() => {
    if (words.length === 0) return;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[indexRef.current];
      const phase = phaseRef.current;

      if (phase === 'typing') {
        charRef.current += 1;
        setText(word.slice(0, charRef.current));
        if (charRef.current >= word.length) {
          phaseRef.current = 'holding';
          timer = setTimeout(tick, holdMs);
          return;
        }
        timer = setTimeout(tick, typeMs);
        return;
      }
      if (phase === 'holding') {
        phaseRef.current = 'erasing';
        timer = setTimeout(tick, eraseMs);
        return;
      }
      if (phase === 'erasing') {
        charRef.current -= 1;
        setText(word.slice(0, charRef.current));
        if (charRef.current <= 0) {
          phaseRef.current = 'pausing';
          timer = setTimeout(tick, pauseMs);
          return;
        }
        timer = setTimeout(tick, eraseMs);
        return;
      }
      if (phase === 'pausing') {
        indexRef.current = (indexRef.current + 1) % words.length;
        phaseRef.current = 'typing';
        charRef.current = 0;
        timer = setTimeout(tick, typeMs);
        return;
      }
    };

    timer = setTimeout(tick, typeMs);
    return () => clearTimeout(timer);
  }, [words, typeMs, holdMs, eraseMs, pauseMs]);

  return (
    <span className={className}>
      {text}
      <span
        className="inline-block w-[2px] ml-[1px] align-baseline animate-[blink_0.8s_step-end_infinite]"
        style={{
          height: '1em',
          background: cursorColor,
          boxShadow: `0 0 8px ${cursorColor}`,
        }}
        aria-hidden="true"
      />
    </span>
  );
}
