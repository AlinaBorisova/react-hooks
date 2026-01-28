import { useState, useEffect, useCallback } from "react";

interface ViewportSize {
  height: number;
  width: number;
}

function useWindowEvent(type: string, listener: EventListener, options?: AddEventListenerOptions) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener(type, listener, options);
      return () => window.removeEventListener(type, listener, options);
    }
  }, [type, listener]);
}

export const useViewportSize = ():ViewportSize => {
  const [height, setHeight] = useState(() => typeof window !== 'undefined' ? window.innerHeight : 0);
  const [width, setWidth] = useState(() => typeof window !== 'undefined' ? window.innerWidth : 0);

  const handleResize = useCallback(() => {
    setHeight(window.innerHeight);
    setWidth(window.innerWidth);
  }, []);

  useWindowEvent('resize', handleResize);


  return {
    height,
    width,
  }
};
