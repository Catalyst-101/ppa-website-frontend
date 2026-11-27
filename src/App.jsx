import { useEffect, useRef } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import DecorativeSymbols from "./components/DecorativeSymbols.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Dialogs from "./components/Dialogs.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Admissions from "./pages/Admissions.jsx";
import Academics from "./pages/Academics.jsx";
import StudentLife from "./pages/StudentLife.jsx";
import News from "./pages/News.jsx";
import Contact from "./pages/Contact.jsx";
import { routes, schoolName } from "./data/routes.js";
import { useReveal } from "./hooks/useReveal.js";
function NotFound() {
  return (
    <section className="school-section">
      <div className="wrap text-center">
        <h1 className="section-title">A little detour.</h1>
        <p className="mt-6">Let’s get you back to a familiar place.</p>
        <Link className="btn btn-honey mt-6" to="/">
          Go home
        </Link>
      </div>
    </section>
  );
}
export default function App() {
  const location = useLocation(),
    main = useRef(null);
  useReveal(main, location.pathname);
  useEffect(() => {
    const path = location.pathname === "/" ? "/index.html" : location.pathname;
    const title =
      routes.find((route) => route.path === path)?.title || "Page not found";
    document.title = `${title} · ${schoolName}`;
    document.body.dataset.page = path.slice(1).replace(".html", "");
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute(
      "content",
      `${title} at ${schoolName}. A playful school website for curious minds, kind hearts, and big little adventures.`,
    );
    const frame = requestAnimationFrame(() => {
      if (location.hash) {
        document
          .getElementById(decodeURIComponent(location.hash.slice(1)))
          ?.scrollIntoView();
      } else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, location.key]);
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-honey focus:p-4"
      >
        Skip to content
      </a>
      <DecorativeSymbols />
      <ScrollProgress />
      <Header />
      <main id="main" ref={main}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/index.html" element={<Home />} />
          <Route path="/about.html" element={<About />} />
          <Route path="/admissions.html" element={<Admissions />} />
          <Route path="/academics.html" element={<Academics />} />
          <Route path="/student-life.html" element={<StudentLife />} />
          <Route path="/news.html" element={<News />} />
          <Route path="/contact.html" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Dialogs />
    </>
  );
}
