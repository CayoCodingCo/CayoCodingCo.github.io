import { useEffect, useRef, useState } from 'react';

interface Props {
  text: string;
  className?: string;
  startDelay?: number;
}

export function TypedText({ text, className, startDelay = 450 }: Props) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [count, setCount] = useState(reduced ? text.length : 0);
  const [caretOn, setCaretOn] = useState(!reduced);
  const finished = useRef(reduced);

  useEffect(() => {
    if (finished.current) {
      setCount(text.length);
      setCaretOn(false);
      return;
    }
    setCount(0);
    setCaretOn(true);
    let i = 0;
    let timer = 0;
    const tick = () => {
      i += 1;
      setCount(i);
      if (i < text.length) {
        const base = 45 + Math.random() * 45;
        timer = window.setTimeout(tick, text[i - 1] === ' ' ? base + 40 : base);
      } else {
        finished.current = true;
        timer = window.setTimeout(() => setCaretOn(false), 1800);
      }
    };
    timer = window.setTimeout(tick, startDelay);
    return () => window.clearTimeout(timer);
  }, [text, startDelay]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {caretOn && <span className="cc-caret" />}
        <span style={{ visibility: 'hidden' }}>{text.slice(count)}</span>
      </span>
    </span>
  );
}
