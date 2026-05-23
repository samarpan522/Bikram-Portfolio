import { useState, useEffect, useRef } from "react";

/** Returns true once the element enters the viewport */
export function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (options.once !== false) obs.disconnect();
        }
      },
      { threshold: options.threshold || 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [options.once, options.threshold]);

  return { ref, inView };
}

/** Tracks window scroll position */
export function useScrollY() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return scrollY;
}
