'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const BOTTOM_THRESHOLD_PX = 120;

interface AutoScrollState {
  isAtBottom: boolean;
  scrollToBottom: () => void;
}

function isWindowAtBottom(): boolean {
  const doc = document.documentElement;
  return window.innerHeight + window.scrollY >= doc.scrollHeight - BOTTOM_THRESHOLD_PX;
}

function jumpToBottom() {
  window.scrollTo({ top: document.documentElement.scrollHeight });
}

// Follows new content at the bottom of the page unless the user has scrolled up to read
export function useAutoScroll(contentVersion: number): AutoScrollState {
  const [isAtBottom, setIsAtBottom] = useState(true);
  const isAtBottomRef = useRef(true);

  useEffect(() => {
    function handleScroll() {
      const next = isWindowAtBottom();
      isAtBottomRef.current = next;
      setIsAtBottom(next);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isAtBottomRef.current) return;
    jumpToBottom();
  }, [contentVersion]);

  const scrollToBottom = useCallback(() => {
    isAtBottomRef.current = true;
    setIsAtBottom(true);
    jumpToBottom();
  }, []);

  return { isAtBottom, scrollToBottom };
}
