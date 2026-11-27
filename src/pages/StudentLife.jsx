import { Link } from "react-router-dom";
import { useSchool } from "../context/SchoolContext.jsx";
import Gallery from "../components/Gallery.jsx";
import DayTimeline from "../components/DayTimeline.jsx";
import WonderGang from "../components/WonderGang.jsx";

export default function StudentLifePage() {
  const { openVisit, openProgram, openStory } = useSchool();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/index.html">Home</Link>
              <span aria-hidden="true"></span>
              <span aria-current="page">Student life</span>
            </nav>
            <p className="eyebrow text-honey">
              THIS IS WHAT GROWING LOOKS LIKE
            </p>
            <h1 className="page-title">
              Little moments.
              <br />
              <em>A very big life.</em>
            </h1>
            <p className="page-intro">
              New interests, brilliant friendships, and stories they can’t wait
              to tell. There’s a whole world beyond the classroom.
            </p>
          </div>
          <div className="page-hero-art">
            <img
              className="page-hero-photo"
              src="/assets/outdoors.jpg"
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
              Make
              <br />
              memories.
            </span>
          </div>
        </div>
      </section>
      <section className="school-section">
        <div className="wrap">
          <div className="section-heading-row reveal">
            <div>
              <p className="eyebrow text-flame">A LITTLE MORE ROOM TO BE YOU</p>
              <h2 className="section-title">
                Find their spark.
                <br />
                Watch it grow.
              </h2>
            </div>
            <p className="max-w-sm text-base text-navy/70">
              A sample collection of experiences to inspire a rich and joyful
              school life.
            </p>
          </div>
          <div className="activity-grid">
            <article className="activity-card reveal">
              <img
                src="/assets/artist.jpg"
                alt="Illustrative student activity: A little colour. A big idea."
                width="370"
                height="225"
                loading="lazy"
              />
              <div className="activity-content">
                <div className="activity-tag">CREATE &amp; EXPRESS</div>
                <h3>A little colour. A big idea.</h3>
                <p>
                  Art, stories, music, and imaginative play give every learner
                  another way to express themselves.
                </p>
              </div>
            </article>
            <article className="activity-card reveal">
              <img
                src="/assets/outdoors.jpg"
                alt="Illustrative student activity: Fresh air. Fresh discoveries."
                width="370"
                height="225"
                loading="lazy"
              />
              <div className="activity-content">
                <div className="activity-tag">MOVE &amp; EXPLORE</div>
                <h3>Fresh air. Fresh discoveries.</h3>
                <p>
                  Outdoor adventures, movement games, and shared challenges make
                  room for energy and exploration.
                </p>
              </div>
            </article>
            <article className="activity-card reveal">
              <img
                src="/assets/friends.jpg"
                alt="Illustrative student activity: Better, together."
                width="370"
                height="225"
                loading="lazy"
              />
              <div className="activity-content">
                <div className="activity-tag">CONNECT &amp; CONTRIBUTE</div>
                <h3>Better, together.</h3>
                <p>
                  Group projects and kind little actions help children practise
                  belonging and making a difference.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <DayTimeline />

      <section id="wonder-gang" className="school-section">
        <WonderGang />
      </section>
      <section className="school-section soft-section">
        <div className="wrap">
          <div className="text-center reveal">
            <p className="eyebrow text-flame">
              A SCRAPBOOK OF HAPPY LITTLE DAYS
            </p>
            <h2 className="section-title">
              Oh, the memories
              <br />
              we could make.
            </h2>
          </div>
          <Gallery
            items={[
              {
                category: "create",
                src: "/assets/friends.jpg",
                caption: "Better together.",
                label: "Enlarge photo: Better together.",
                alt: "Children exploring a project together",
                className: "gallery-tile reveal",
                width: "370",
                height: "270",
              },
              {
                category: "create",
                src: "/assets/artist.jpg",
                caption: "Made by me!",
                label: "Enlarge photo: Made by me!",
                alt: "A child with a playful painted face",
                className: "gallery-tile reveal",
                width: "370",
                height: "270",
              },
              {
                category: "discover",
                src: "/assets/outdoors.jpg",
                caption: "Out we go.",
                label: "Enlarge photo: Out we go.",
                alt: "A group of little explorers with backpacks",
                className: "gallery-tile reveal",
                width: "370",
                height: "270",
              },
              {
                category: "discover",
                src: "/assets/hero.jpg",
                caption: "Hello, sunshine.",
                label: "Enlarge photo: Hello, sunshine.",
                alt: "A child playing in water and sunshine",
                className: "gallery-tile reveal",
                width: "370",
                height: "270",
              },
              {
                category: "create",
                src: "/assets/classroom.jpg",
                caption: "A curious little mind.",
                label: "Enlarge photo: A curious little mind.",
                alt: "Children learning in a colourful classroom",
                className: "gallery-tile reveal",
                width: "370",
                height: "270",
              },
              {
                category: "discover",
                src: "/assets/learning.jpg",
                caption: "A brand-new discovery.",
                label: "Enlarge photo: A brand-new discovery.",
                alt: "A learner sharing a new idea with an adult",
                className: "gallery-tile reveal",
                width: "370",
                height: "270",
              },
            ]}
            gridClass="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            filterClass="my-8 flex flex-wrap justify-center gap-2"
          />
        </div>
      </section>
      <section className="school-section">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-3">
            <article className="subject-card reveal">
              <svg className="icon" aria-hidden="true">
                <use href="#shield"></use>
              </svg>
              <h3>Belonging comes first</h3>
              <p>
                Friendly routines, thoughtful care, and the confidence to ask
                for help.
              </p>
            </article>
            <article className="subject-card reveal">
              <svg className="icon" aria-hidden="true">
                <use href="#heart"></use>
              </svg>
              <h3>A kind little community</h3>
              <p>
                Including others, listening well, and celebrating what makes
                each person different.
              </p>
            </article>
            <article className="subject-card reveal">
              <svg className="icon" aria-hidden="true">
                <use href="#leaf"></use>
              </svg>
              <h3>Small actions matter</h3>
              <p>
                Caring for shared spaces, noticing our environment, and learning
                to contribute.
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
                Come for a look.
                <br />
                Stay curious.
              </h2>
              <p>Imagine the little moments your child could discover.</p>
            </div>
            <Link
              className="btn bg-navy text-paper hover:bg-[#17366f]"
              to="/contact.html"
            >
              Say hello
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
