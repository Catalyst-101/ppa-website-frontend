import { Link } from "react-router-dom";
import { useSchool } from "../context/SchoolContext.jsx";
import AdmissionPlanner from "../components/AdmissionPlanner.jsx";

export default function AdmissionsPage() {
  const { openVisit, openProgram, openStory } = useSchool();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/index.html">Home</Link>
              <span aria-hidden="true"></span>
              <span aria-current="page">Admissions</span>
            </nav>
            <p className="eyebrow text-honey">THEIR NEXT CHAPTER STARTS HERE</p>
            <h1 className="page-title">
              A new adventure.
              <br />
              <em>A warm welcome.</em>
            </h1>
            <p className="page-intro">
              Big decisions are easier with a friendly guide. Explore the
              journey, find their stage, and make a little plan together.
            </p>
          </div>
          <div className="page-hero-art">
            <img
              className="page-hero-photo"
              src="/assets/artist.jpg"
              alt="Illustrative school moment: learning and growing together"
              width="425"
              height="350"
              fetchpriority="high"
            />
            <svg className="page-hero-buddy bob" aria-hidden="true">
              <use href="#buddy-bunny"></use>
            </svg>
            <svg className="page-hero-flower" aria-hidden="true">
              <use href="#flower"></use>
            </svg>
            <span className="page-sticker">
              Let’s
              <br />
              begin!
            </span>
          </div>
        </div>
      </section>
      <section className="school-section">
        <div className="wrap">
          <div className="mb-11 reveal">
            <p className="eyebrow text-flame">ONE LITTLE STEP AT A TIME</p>
            <h2 className="section-title">
              From “hello” to
              <br />
              “I belong here.”
            </h2>
          </div>
          <div className="process-grid">
            <article className="process-step reveal">
              <span className="step-dot">1</span>
              <h3>Come say hello</h3>
              <p>
                Arrange a visit to explore the spaces and talk about what
                matters to your family.
              </p>
            </article>
            <article className="process-step reveal">
              <span className="step-dot">2</span>
              <h3>Find their chapter</h3>
              <p>
                Discuss age, learning interests, and the stage that would suit
                your child.
              </p>
            </article>
            <article className="process-step reveal">
              <span className="step-dot">3</span>
              <h3>Get things together</h3>
              <p>
                Prepare the school’s confirmed documents and ask about the next
                steps.
              </p>
            </article>
            <article className="process-step reveal">
              <span className="step-dot">4</span>
              <h3>Settle in, happily</h3>
              <p>
                Plan a gentle start with familiar faces, helpful routines, and
                plenty of encouragement.
              </p>
            </article>
          </div>
          <p className="mt-7 text-sm text-navy/60">
            Illustrative admissions journey. Actual eligibility, dates, fees,
            and requirements will be supplied by the school.
          </p>
        </div>
      </section>
      <section id="admission-planner" className="school-section soft-section">
        <div className="wrap grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <p className="eyebrow text-flame">A LITTLE LESS GUESSWORK</p>
            <h2 className="section-title">
              Your first-visit
              <br />
              <span className="text-flame">little checklist.</span>
            </h2>
            <p className="section-intro">
              Choose a learning stage and gather the questions you want to ask.
              This sample planner helps you get ready.
            </p>
            <div className="note-box mt-7">
              <h3>Good things to ask</h3>
              <p>
                What does a school day look like? How do you support new
                students? What are the confirmed fees and term dates? Bring
                every little question.
              </p>
            </div>
            <svg className="large-buddy mt-5 sway" aria-hidden="true">
              <use href="#buddy-pencil"></use>
            </svg>
          </div>
          <AdmissionPlanner />
        </div>
      </section>
      <section id="questions" className="school-section">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow text-flame">BECAUSE EVERY QUESTION MATTERS</p>
            <h2 className="section-title">
              A little clarity
              <br />
              goes a long way.
            </h2>
            <p className="section-intro">
              The practical details can be added here when your school’s
              information is ready.
            </p>
          </div>
          <div className="faq">
            <details open>
              <summary>Which ages and stages are shown?</summary>
              <p>
                The sample structure includes early years for ages 2–6, primary
                for Grades 1–5, and secondary for Grades 6–10. A real school
                should confirm its entry ages, curriculum, and available places.
              </p>
            </details>
            <details>
              <summary>Where can I find the fees and dates?</summary>
              <p>
                Confirmed fees, term dates, scholarships, and deadlines have not
                been provided for this concept. The contact page has space for
                the school’s actual contact details and a demo message form.
              </p>
            </details>
            <details>
              <summary>Does this form apply for a school place?</summary>
              <p>
                No. The planner creates a personal checklist in your browser. It
                does not send an application, reserve a place, or make an
                appointment.
              </p>
            </details>
            <details>
              <summary>Can we visit before deciding?</summary>
              <p>
                The sample visit planner lets you explore that flow. Once
                connected to a real booking service, it can become the starting
                point for a campus visit.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="school-section pt-0">
        <div className="wrap">
          <div className="cta-inline reveal">
            <div>
              <h2>
                A question, a visit,
                <br />
                or a little guidance?
              </h2>
              <p>Every family’s journey starts somewhere.</p>
            </div>
            <Link
              className="btn bg-navy text-paper hover:bg-[#17366f]"
              to="/contact.html"
            >
              Let’s talk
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
