import { useCallback, useEffect, useState } from 'react';

interface ScrollPosition {
  x: number;
  y: number;
}

export function useWindowEvent(type: string, listener: EventListener, options?: AddEventListenerOptions) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener(type, listener, options);
      return () => window.removeEventListener(type, listener, options);
    }
  }, [type, listener]);
};

export const useWindowScroll = (): [ScrollPosition, (options: { x?: number; y?: number }) => void] => {
  const [scroll, setScroll] = useState(() => typeof window !== 'undefined' ? { x: window.scrollX, y: window.scrollY } : { x: 0, y: 0 });

  const handleScroll = useCallback(() => {
    setScroll({ x: window.scrollX, y: window.scrollY });
  }, []);

  useWindowEvent('scroll', handleScroll);

  const scrollTo = useCallback((options: {
    x?: number;
    y?: number;
  }) => {
    if (typeof window !== 'undefined') {
      window.scrollTo({
        left: options.x,
        top: options.y,
        behavior: 'smooth',
      });
    }
  }, []);

  return [scroll, scrollTo];
};
