import { Link } from "react-router-dom";
import { useSchool } from "../context/SchoolContext.jsx";
import ContactForm from "../components/ContactForm.jsx";

export default function ContactPage() {
  const { openVisit, openProgram, openStory } = useSchool();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/index.html">Home</Link>
              <span aria-hidden="true"></span>
              <span aria-current="page">Contact us</span>
            </nav>
            <p className="eyebrow text-honey">
              EVERY GOOD ADVENTURE STARTS WITH HELLO
            </p>
            <h1 className="page-title">
              Big questions?
              <br />
              <em>Little questions?</em>
              <br />
              We’re all ears.
            </h1>
            <p className="page-intro">
              A first visit, a learning question, or a simple hello. Let’s make
              the next step feel a little easier.
            </p>
          </div>
          <div className="page-hero-art">
            <img
              className="page-hero-photo"
              src="/assets/hero.jpg"
              alt="Illustrative school moment: learning and growing together"
              width="425"
              height="350"
              fetchpriority="high"
            />
            <svg className="page-hero-buddy bob" aria-hidden="true">
              <use href="#buddy-bear"></use>
            </svg>
            <svg className="page-hero-flower" aria-hidden="true">
              <use href="#flower"></use>
            </svg>
            <span className="page-sticker">
              Hello,
              <br />
              you!
            </span>
          </div>
        </div>
      </section>
      <section className="school-section">
        <div className="wrap contact-grid">
          <div className="reveal">
            <p className="eyebrow text-flame">LET’S FIND YOUR NEXT STEP</p>
            <h2 className="section-title">
              Come a little
              <br />
              closer.
            </h2>
            <p className="section-intro">
              There’s space for the practical details here when your school is
              ready to share them.
            </p>
            <div className="contact-card">
              <svg className="icon" aria-hidden="true">
                <use href="#leaf"></use>
              </svg>
              <div>
                <h3>Find our school</h3>
                <p>
                  School address to be added.
                  <br />
                  City and campus directions to be confirmed.
                </p>
              </div>
            </div>
            <div className="contact-card">
              <svg className="icon" aria-hidden="true">
                <use href="#heart"></use>
              </svg>
              <div>
                <h3>A friendly conversation</h3>
                <p>
                  School phone and email to be added.
                  <br />
                  Office hours to be confirmed.
                </p>
              </div>
            </div>
            <div className="contact-card">
              <svg className="icon" aria-hidden="true">
                <use href="#book"></use>
              </svg>
              <div>
                <h3>Admissions enquiries</h3>
                <p>
                  Explore the sample admissions guide and prepare your
                  first-visit questions.
                </p>
                <Link className="text-link mt-3" to="/admissions.html">
                  Visit the admissions page
                </Link>
              </div>
            </div>
            <svg
              className="campus-art"
              viewBox="0 0 500 280"
              role="img"
              aria-label="Illustrative school campus drawing, not a real map"
            >
              <rect width="500" height="280" fill="#EAEFF6"></rect>
              <circle cx="415" cy="48" r="25" fill="#EAAA1F"></circle>
              <path d="M0 219q120-65 235-5t265-8v74H0Z" fill="#D4DCCB"></path>
              <path d="m235 280 15-90h25l45 90" fill="#FFFDF5"></path>
              <rect
                x="133"
                y="96"
                width="230"
                height="120"
                rx="9"
                fill="#FFFDF5"
              ></rect>
              <path d="m115 100 134-70 132 70Z" fill="#F63E02"></path>
              <rect
                x="228"
                y="153"
                width="40"
                height="63"
                rx="14"
                fill="#0C2151"
              ></rect>
              <g fill="#EAAA1F">
                <rect x="156" y="126" width="24" height="30" rx="6"></rect>
                <rect x="192" y="126" width="24" height="30" rx="6"></rect>
                <rect x="282" y="126" width="24" height="30" rx="6"></rect>
                <rect x="318" y="126" width="24" height="30" rx="6"></rect>
                <rect x="156" y="170" width="24" height="28" rx="6"></rect>
                <rect x="318" y="170" width="24" height="28" rx="6"></rect>
              </g>
              <path
                d="M60 216v-65m370 65v-62"
                stroke="#0C2151"
                strokeWidth="8"
              ></path>
              <g fill="#EAAA1F">
                <circle cx="60" cy="141" r="37"></circle>
                <circle cx="430" cy="140" r="33"></circle>
              </g>
              <path
                d="M61 149v-11m-11 2h22m349 8q10 10 20 0"
                fill="none"
                stroke="#0C2151"
                strokeWidth="3"
                strokeLinecap="round"
              ></path>
              <path
                d="M248 32V8l31 9-31 8"
                fill="#EAAA1F"
                stroke="#0C2151"
                strokeWidth="2"
              ></path>
            </svg>
            <p className="contact-aside-label">
              Illustrative campus drawing · real location to be added
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="school-section soft-section">
        <div className="wrap">
          <div className="section-heading-row reveal">
            <div>
              <p className="eyebrow text-flame">NOT SURE WHERE TO START?</p>
              <h2 className="section-title">
                A little nudge
                <br />
                in the right direction.
              </h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Link
              className="subject-card reveal hover:-translate-y-1 transition"
              to="/admissions.html"
            >
              <h3>The first chapter</h3>
              <p>Explore the admissions journey and make a sample checklist.</p>
              <span className="text-link mt-5">Explore admissions</span>
            </Link>
            <Link
              className="subject-card reveal hover:-translate-y-1 transition"
              to="/academics.html"
            >
              <h3>The learning journey</h3>
              <p>
                Discover the sample early years, primary, and secondary stages.
              </p>
              <span className="text-link mt-5">Explore academics</span>
            </Link>
            <Link
              className="subject-card reveal hover:-translate-y-1 transition"
              to="/student-life.html"
            >
              <h3>The everyday magic</h3>
              <p>
                Peek at activities, friendly mascots, and school-day moments.
              </p>
              <span className="text-link mt-5">Explore student life</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
