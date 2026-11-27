import { Link } from "react-router-dom";
import { useSchool } from "../context/SchoolContext.jsx";

export default function AboutPage() {
  const { openVisit, openProgram, openStory } = useSchool();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/index.html">Home</Link>
              <span aria-hidden="true"></span>
              <span aria-current="page">About</span>
            </nav>
            <p className="eyebrow text-honey">
              SMALL PEOPLE. BIG POSSIBILITIES.
            </p>
            <h1 className="page-title">
              A school with
              <br />
              <em>heart, soul</em>
              <br />
              &amp; a little wonder.
            </h1>
            <p className="page-intro">
              For every curious mind and every kind heart. A welcoming place to
              discover who you are, and who you could become.
            </p>
          </div>
          <div className="page-hero-art">
            <img
              className="page-hero-photo"
              src="/assets/classroom.jpg"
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
              Rooted
              <br />
              in care.
            </span>
          </div>
        </div>
      </section>
      <section className="school-section">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative reveal">
            <img
              className="rounded-photo"
              src="/assets/friends.jpg"
              alt="Children exploring ideas at a shared table"
              loading="lazy"
              width="560"
              height="450"
            />
            <span className="photo-label bottom-5 left-5">
              Together is a wonderful place to be.
            </span>
          </div>
          <div className="reveal">
            <p className="eyebrow text-flame">OUR LITTLE WHY</p>
            <h2 className="section-title">
              Growing minds.
              <br />
              Grounded hearts.
            </h2>
            <p className="section-intro">
              We imagine a school where a child’s questions matter as much as
              their answers. Where learning feels like opening a door, and there
              is always someone kind on the other side.
            </p>
            <p className="mt-5 text-base text-navy/70">
              From first friendships to bigger ambitions, the Pen &amp; Page
              Academia approach brings thoughtful teaching, hands-on
              exploration, and a strong sense of belonging together.
            </p>
            <p className="mt-5 text-base text-navy/70">
              Our guiding idea is simple: nurture the person, and give their
              potential room to grow.
            </p>
            <Link className="text-link mt-7" to="/academics.html">
              See how learning comes to life
            </Link>
          </div>
        </div>
      </section>
      <section className="school-section soft-section">
        <div className="wrap">
          <div className="mb-11 text-center reveal">
            <p className="eyebrow text-flame">WHAT WE GROW TOGETHER</p>
            <h2 className="section-title">
              Good roots.
              <br />
              Wonderful possibilities.
            </h2>
          </div>
          <div className="value-grid">
            <article className="value-card">
              <div className="value-icon">
                <svg className="icon" aria-hidden="true">
                  <use href="#heart"></use>
                </svg>
              </div>
              <h3>Kindness first</h3>
              <p>
                Listening, including, and learning to care for the people and
                world around us.
              </p>
            </article>
            <article className="value-card">
              <div className="value-icon">
                <svg className="icon" aria-hidden="true">
                  <use href="#spark"></use>
                </svg>
              </div>
              <h3>Stay curious</h3>
              <p>
                Making space for a better question, another attempt, and a
                completely new idea.
              </p>
            </article>
            <article className="value-card">
              <div className="value-icon">
                <svg className="icon" aria-hidden="true">
                  <use href="#leaf"></use>
                </svg>
              </div>
              <h3>Grow bravely</h3>
              <p>
                Celebrating effort, practising independence, and discovering the
                courage to try.
              </p>
            </article>
            <article className="value-card">
              <div className="value-icon">
                <svg className="icon" aria-hidden="true">
                  <use href="#book"></use>
                </svg>
              </div>
              <h3>Learn together</h3>
              <p>
                Sharing what we know and discovering how much further we can go
                together.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="school-section">
        <div className="wrap">
          <div className="manifesto reveal">
            <blockquote>
              “A happy childhood and a bright future should grow together.”
            </blockquote>
            <p>THE WONDERNEST GUIDING IDEA</p>
            <svg className="icon" aria-hidden="true">
              <use href="#flower"></use>
            </svg>
          </div>
        </div>
      </section>
      <section className="school-section soft-section">
        <div className="wrap">
          <div className="mb-11 text-center reveal">
            <p className="eyebrow text-flame">
              GOOD GUIDES MAKE GREAT ADVENTURES
            </p>
            <h2 className="section-title">Care at every chapter.</h2>
            <p className="section-intro mx-auto">
              Meet the kinds of learning teams that make up our school concept.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <article className="team-card reveal">
              <svg className="team-character bob-late" aria-hidden="true">
                <use href="#buddy-bear"></use>
              </svg>
              <p className="role">EARLY YEARS</p>
              <h3>The gentle encouragers</h3>
              <p>
                Helping small steps turn into confidence through patient care
                and playful discovery.
              </p>
            </article>
            <article className="team-card reveal">
              <svg className="team-character bob-late" aria-hidden="true">
                <use href="#buddy-bunny"></use>
              </svg>
              <p className="role">PRIMARY YEARS</p>
              <h3>The curiosity champions</h3>
              <p>
                Turning questions into investigations, and little interests into
                growing skills.
              </p>
            </article>
            <article className="team-card reveal">
              <svg className="team-character bob-late" aria-hidden="true">
                <use href="#buddy-owl"></use>
              </svg>
              <p className="role">SECONDARY YEARS</p>
              <h3>The possibility builders</h3>
              <p>
                Supporting deeper thinking, personal responsibility, and plans
                for the future.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="school-section pt-0">
        <div className="wrap">
          <div className="cta-inline reveal">
            <div>
              <h2>
                A little hello.
                <br />A world of possibility.
              </h2>
              <p>Let’s find the right next step for your family.</p>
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
