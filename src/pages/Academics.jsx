import { Link } from "react-router-dom";
import { useSchool } from "../context/SchoolContext.jsx";
import AcademicStages from "../components/AcademicStages.jsx";

export default function AcademicsPage() {
  const { openVisit, openProgram, openStory } = useSchool();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/index.html">Home</Link>
              <span aria-hidden="true"></span>
              <span aria-current="page">Academics</span>
            </nav>
            <p className="eyebrow text-honey">LEARNING THAT COMES TO LIFE</p>
            <h1 className="page-title">
              Curious minds.
              <br />
              <em>Brilliant</em>
              <br />
              possibilities.
            </h1>
            <p className="page-intro">
              From the first “why?” to the next “what if?” A learning journey
              for head, heart, and hands.
            </p>
          </div>
          <div className="page-hero-art">
            <img
              className="page-hero-photo"
              src="/assets/learning.jpg"
              alt="Illustrative school moment: learning and growing together"
              width="425"
              height="350"
              fetchpriority="high"
            />
            <svg className="page-hero-buddy bob" aria-hidden="true">
              <use href="#buddy-owl"></use>
            </svg>
            <svg className="page-hero-flower" aria-hidden="true">
              <use href="#flower"></use>
            </svg>
            <span className="page-sticker">
              Think.
              <br />
              Try. Grow.
            </span>
          </div>
        </div>
      </section>
      <section id="learning-stages" className="school-section">
        <div className="wrap">
          <div className="text-center reveal">
            <p className="eyebrow text-flame">A CHAPTER FOR EVERY LEARNER</p>
            <h2 className="section-title">
              Small beginnings.
              <br />
              Ever-growing horizons.
            </h2>
            <p className="section-intro mx-auto">
              Explore the sample learning stages. Each chapter builds
              confidence, connection, and the joy of finding things out.
            </p>
          </div>
          <AcademicStages />
          <p className="mt-8 text-center text-sm text-navy/60">
            Illustrative curriculum structure. Board affiliation, subjects, and
            examination pathways must be confirmed by the school.
          </p>
        </div>
      </section>
      <section className="school-section soft-section">
        <div className="wrap">
          <div className="section-heading-row reveal">
            <div>
              <p className="eyebrow text-flame">MORE THAN A TIMETABLE</p>
              <h2 className="section-title">
                Head. Heart. Hands.
                <br />
                All in the learning.
              </h2>
            </div>
            <p className="max-w-sm text-base text-navy/70">
              Knowledge matters. So does the confidence to use it, the kindness
              to share it, and the curiosity to keep growing.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <article className="subject-card reveal">
              <svg className="icon" aria-hidden="true">
                <use href="#book"></use>
              </svg>
              <h3>Ideas worth exploring</h3>
              <p>
                Stories, scientific questions, and mathematical puzzles that
                make room for careful thought.
              </p>
            </article>
            <article className="subject-card reveal">
              <svg className="icon" aria-hidden="true">
                <use href="#heart"></use>
              </svg>
              <h3>People worth knowing</h3>
              <p>
                Communication, empathy, and shared responsibility grow alongside
                academic skills.
              </p>
            </article>
            <article className="subject-card reveal">
              <svg className="icon" aria-hidden="true">
                <use href="#spark"></use>
              </svg>
              <h3>Things worth trying</h3>
              <p>
                Projects, creative work, and practical investigation connect
                ideas to the world.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="school-section">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <p className="eyebrow text-flame">
              ROOM FOR DIFFERENT WAYS TO GROW
            </p>
            <h2 className="section-title">
              Progress with
              <br />
              encouragement.
            </h2>
            <p className="section-intro">
              Helpful feedback and small, achievable goals make the next step
              feel possible. A conversation about learning should leave a
              student knowing what to try next.
            </p>
          </div>
          <div className="space-y-5">
            <div className="note-box reveal">
              <h3>Notice the whole learner</h3>
              <p>
                Look at understanding, effort, independence, and the ability to
                work with others. A single result tells only part of a story.
              </p>
            </div>
            <div className="note-box reveal">
              <h3>Keep families in the conversation</h3>
              <p>
                Clear, thoughtful updates help families understand what a
                learner is working towards and how to support them.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="school-section pt-0">
        <div className="wrap">
          <div className="cta-inline reveal">
            <div>
              <h2>
                Ready to find
                <br />
                their next chapter?
              </h2>
              <p>There’s a learning journey for every growing mind.</p>
            </div>
            <Link
              className="btn bg-navy text-paper hover:bg-[#17366f]"
              to="/admissions.html"
            >
              Explore admissions
            </Link>
            <svg className="icon" aria-hidden="true">
              <use href="#flower"></use>
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}
