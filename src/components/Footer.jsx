import { Link } from "react-router-dom";
import { useSchool } from "../context/SchoolContext.jsx";
import SunnyMascot from "./SunnyMascot.jsx";
export default function Footer() {
  const { openVisit, motion, toggleMotion } = useSchool();
  return (
    <>
      <footer className="overflow-hidden bg-navy pb-7 pt-12 text-paper">
        <div className="wrap">
          <div className="flex items-center justify-between gap-6 border-b border-paper/20 pb-10">
            <p className="max-w-[245px] font-display text-2xl leading-tight">
              A little school.
              <br />A whole world of wonder.
            </p>
            <SunnyMascot />
          </div>
          <div className="grid grid-cols-2 gap-9 py-10 md:grid-cols-4">
            <div>
              <h3 className="mb-4 text-xl text-honey">Come on in</h3>
              <p className="text-sm text-paper/75">
                For curious minds,
                <br />
                kind hearts, and
                <br />
                beautiful beginnings.
              </p>
            </div>
            <div>
              <h3 className="mb-4 text-xl text-honey">Our little world</h3>
              <div className="flex flex-col gap-3 text-sm">
                <Link className="hover:text-honey" to="/about.html">
                  Our story
                </Link>
                <Link className="hover:text-honey" to="/academics.html">
                  Our programs
                </Link>
                <Link className="hover:text-honey" to="/student-life.html">
                  Little moments
                </Link>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-xl text-honey">For your family</h3>
              <div className="flex flex-col items-start gap-3 text-sm">
                <Link
                  className="hover:text-honey"
                  to="/admissions.html#questions"
                >
                  Your questions
                </Link>
                <Link
                  className="hover:text-honey"
                  to="/student-life.html#day-title"
                >
                  A day at Pen &amp; Page Academia
                </Link>
                <button
                  data-visit=""
                  className="hover:text-honey"
                  onClick={() => openVisit()}
                >
                  Plan a visit
                </button>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-xl text-honey">Stay curious</h3>
              <div className="flex flex-col items-start gap-3 text-sm">
                <Link className="hover:text-honey" to="/news.html">
                  School news
                </Link>
                <Link className="hover:text-honey" to="/contact.html">
                  Contact us
                </Link>
                <button
                  id="motion-toggle"
                  className="motion-toggle"
                  aria-pressed={!motion}
                  onClick={toggleMotion}
                >
                  {motion ? "Pause animations" : "Play animations"}
                </button>
              </div>
            </div>
          </div>
          <div
            className="footer-word text-center text-honey"
            aria-hidden="true"
          >
            Pen &amp; Page Academia<span className="text-flame">.</span>
          </div>
          <div className="mt-5 flex flex-col justify-between gap-3 border-t border-paper/20 pt-5 text-xs text-paper/65 sm:flex-row">
            <p>
              © <span id="year">{new Date().getFullYear()}</span> Pen &amp;
              Page Academia. A happy place to grow.
            </p>
            <p>
              Website concept · Illustrative school content &amp; sample
              programs
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
