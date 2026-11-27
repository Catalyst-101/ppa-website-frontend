import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSchool } from "../context/SchoolContext.jsx";
import { contactLinks } from "../data/contactLinks.js";
import { FaArrowUp, FaWhatsapp } from "react-icons/fa";
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0),
    [visible, setVisible] = useState(false);
  const scrollingToTop = useRef(false);
  const { motion } = useSchool();
  const { pathname } = useLocation();
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
      if (window.scrollY <= 1) scrollingToTop.current = false;
      setVisible(window.scrollY >= 650 || scrollingToTop.current);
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
        onClick={() => {
          scrollingToTop.current = true;
          window.scrollTo({ top: 0, behavior: motion ? "smooth" : "instant" });
        }}
      >
        <FaArrowUp aria-hidden="true" />
      </button>
      <a className="whatsapp-float" href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Contact Pen & Page Academia on WhatsApp">
        <FaWhatsapp aria-hidden="true" />
      </a>
    </>
  );
}
