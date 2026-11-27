import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSchool } from "../context/SchoolContext.jsx";
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0),
    [visible, setVisible] = useState(false);
  const { motion } = useSchool();
  const { pathname } = useLocation();
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
      setVisible(window.scrollY >= 650);
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);
  return (
    <>
      <div
        className="scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />
      <button
        id="back-top"
        className="back-top"
        aria-label="Back to top"
        hidden={!visible}
        onClick={() =>
          window.scrollTo({ top: 0, behavior: motion ? "smooth" : "instant" })
        }
      >
        <span className="text-sm font-extrabold">Top</span>
      </button>
    </>
  );
}
