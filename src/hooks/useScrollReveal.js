import { useEffect, useRef, useState } from 'react';

/**
 * useScrollReveal — triggers `isVisible` to true once the element
 * enters the viewport. Disconnects the observer after first trigger
 * so the animation only plays once.
 */
const useScrollReveal = ({ threshold = 0.12, rootMargin = '0px 0px -50px 0px' } = {}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isVisible];
};

export default useScrollReveal;
