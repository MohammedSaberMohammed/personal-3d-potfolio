'use client';

import { useEffect, useRef, useState } from 'react';

interface TypewriterCycleProps {
  words: string[];
  typeSpeed?: number;
  holdTime?: number;
  eraseSpeed?: number;
  pauseTime?: number;
  cursorColor?: string;
  className?: string;
}

type Phase = 'typing' | 'holding' | 'erasing' | 'pausing';

export default function TypewriterCycle({
  words,
  typeSpeed = 150,
  holdTime = 3000,
  eraseSpeed = 80,
  pauseTime = 400,
  cursorColor = '#00FF41',
  className = '',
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
          timer = setTimeout(tick, holdTime);
          return;
        }
        timer = setTimeout(tick, typeSpeed);
        return;
      }
      if (phase === 'holding') {
        phaseRef.current = 'erasing';
        timer = setTimeout(tick, eraseSpeed);
        return;
      }
      if (phase === 'erasing') {
        charRef.current -= 1;
        setText(word.slice(0, charRef.current));
        if (charRef.current <= 0) {
          phaseRef.current = 'pausing';
          timer = setTimeout(tick, pauseTime);
          return;
        }
        timer = setTimeout(tick, eraseSpeed);
        return;
      }
      if (phase === 'pausing') {
        indexRef.current = (indexRef.current + 1) % words.length;
        phaseRef.current = 'typing';
        charRef.current = 0;
        timer = setTimeout(tick, typeSpeed);
        return;
      }
    };

    timer = setTimeout(tick, typeSpeed);
    return () => clearTimeout(timer);
  }, [words, typeSpeed, holdTime, eraseSpeed, pauseTime]);

  return (
    <span className={className}>
      {text}
      <span
        className="inline-block w-[2px] ml-[1px] align-bottom"
        style={{
          height: '1em',
          background: cursorColor,
          animation: 'cursorBlink 0.8s step-end infinite',
        }}
        aria-hidden="true"
      />
    </span>
  );
}
