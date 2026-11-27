import { useEffect, useRef, useState } from "react";
import { useSchool } from "../context/SchoolContext.jsx";
export default function CountUp({ value, suffix = "" }) {
  const ref = useRef(null),
    done = useRef(false),
    frame = useRef(0);
  const [count, setCount] = useState(value);
  const { motion } = useSchool();
  useEffect(() => {
    if (!motion) {
      setCount(value);
      return;
    }
    if (done.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        done.current = true;
        observer.disconnect();
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / 1600, 1);
          setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame.current = requestAnimationFrame(tick);
        }
        frame.current = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [motion, value]);
  return (
    <span
      ref={ref}
      className="count-number"
      aria-label={`${value.toLocaleString()}${suffix}`}
    >
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
