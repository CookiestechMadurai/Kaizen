import { useEffect, useState } from 'react';

export function useHeroSlider(total: number, delay = 5000) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (total <= 1) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, delay);

    return () => window.clearInterval(timer);
  }, [delay, total]);

  return { activeIndex, setActiveIndex };
}
