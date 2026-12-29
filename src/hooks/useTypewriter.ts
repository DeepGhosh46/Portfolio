'use client';

import { useEffect, useState } from 'react';

interface UseTypewriterOptions {
  strings: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  enabled?: boolean;
}

export function useTypewriter({
  strings,
  typingSpeed = 55,
  deletingSpeed = 30,
  pauseDuration = 1800,
  enabled = true,
}: UseTypewriterOptions) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!enabled || strings.length === 0) return;

    const current = strings[index % strings.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % strings.length);
    } else {
      timeout = setTimeout(() => {
        const nextText = isDeleting
          ? current.substring(0, text.length - 1)
          : current.substring(0, text.length + 1);
        setText(nextText);
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index, strings, typingSpeed, deletingSpeed, pauseDuration, enabled]);

  return text;
}
