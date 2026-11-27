import { Link } from "react-router-dom";
import { useSchool } from "../context/SchoolContext.jsx";
import Gallery from "../components/Gallery.jsx";
import DayTimeline from "../components/DayTimeline.jsx";
import AccreditationStrip from "../components/AccreditationStrip.jsx";
import CountUp from "../components/CountUp.jsx";
import NewsCard from "../components/NewsCard.jsx";
import { homeNewsCards } from "../data/newsCards.js";

export default function HomePage() {
  const { openVisit, openProgram, openStory } = useSchool();
  return (
    <>
      <section
        className="hero bg-navy text-center text-paper"
        aria-labelledby="hero-title"
      >
        <div className="wrap relative">
          <div className="mb-6 inline-flex items-center gap-2.5 text-sm font-bold text-paper/85">
            <svg className="h-4 w-4 text-honey" aria-hidden="true">
              <use href="#spark"></use>
            </svg>{" "}
            A little wonder goes a long way
          </div>
          <h1 id="hero-title" className="hero-title">
            Small steps.
            <br />
            <span className="wonder-word">Wonder-full</span> futures.
          </h1>
          <p className="hero-sub">
            A happy little world for big imaginations. Where play sparks
            discovery, friendships blossom, and every child belongs.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              className="btn btn-honey"
              data-visit=""
              onClick={() => openVisit()}
            >
              Come &amp; explore
            </button>
            <a
              href="#programs"
              className="btn btn-outline border-paper/40 text-paper hover:bg-white/10"
            >
              Find their little adventure
            </a>
          </div>
          <div className="hero-collage">
            <svg className="hero-buddy-left bob" aria-hidden="true">
              <use href="#buddy-bear"></use>
            </svg>
            <svg className="hero-buddy-right bob-late" aria-hidden="true">
              <use href="#buddy-bunny"></use>
            </svg>
            <svg className="orbit-sun" aria-hidden="true">
              <use href="#sun"></use>
            </svg>
            <svg className="orbit-flower" aria-hidden="true">
              <use href="#flower"></use>
            </svg>
            <svg
              className="hero-scribble"
              viewBox="0 0 100 70"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 64C8 9 67-4 73 25c9 41-64 25-38-2C55 2 91 3 93 9m-7-7 9 7-9 7"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
            <div className="hero-photo left">
              <img
                src="/assets/artist.jpg"
                alt="A curious little artist exploring and creating"
                width="226"
                height="242"
              />
              <span className="frame-caption">a little messy.</span>
            </div>
            <div className="hero-photo main">
              <img
                src="/assets/hero.jpg"
                alt="A delighted child playing in the sunshine and water spray"
                width="420"
                height="340"
                fetchpriority="high"
              />
            </div>
            <div className="hero-photo right">
              <img
                src="/assets/outdoors.jpg"
                alt="Children enjoying a day of play and discovery"
                width="220"
                height="234"
              />
              <span className="frame-caption">a lot of magic.</span>
            </div>
            <div className="hero-stamp">
              Big smiles.
              <br />
              Little people.
              <br />
              Endless wonder.
            </div>
          </div>
        </div>
        <svg
          className="hero-cloud"
          viewBox="0 0 1440 50"
          preserveaspectratio="none"
          aria-hidden="true"
        >
          <path
            d="M0 50V28q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0q20-28 40 0q20-21 40 0V50Z"
            fill="#FFFDF5"
          ></path>
        </svg>
      </section>

      <AccreditationStrip />
      <section
        className="stats-section"
        aria-label="Illustrative school statistics"
      >
        <div className="wrap">
          <p className="eyebrow text-flame">
            A LITTLE SNAPSHOT. A LOT OF POTENTIAL.
          </p>
          <div className="stats-grid">
            <div className="stat-block">
              <svg className="stat-spark sway" aria-hidden="true">
                <use href="#spark"></use>
              </svg>
              <CountUp value={1200} suffix="+" />
              <span className="stat-label">Active students</span>
            </div>
            <div className="stat-block">
              <svg className="stat-spark sway" aria-hidden="true">
                <use href="#spark"></use>
              </svg>
              <CountUp value={80} suffix="+" />
              <span className="stat-label">Qualified teachers</span>
            </div>
            <div className="stat-block">
              <svg className="stat-spark sway" aria-hidden="true">
                <use href="#spark"></use>
              </svg>
              <CountUp value={98} suffix="%" />
              <span className="stat-label">Board pass rate</span>
            </div>
            <div className="stat-block">
              <svg className="stat-spark sway" aria-hidden="true">
                <use href="#spark"></use>
              </svg>
              <CountUp value={25} suffix="+" />
              <span className="stat-label">Years of excellence</span>
            </div>
          </div>
          <p className="stats-caption">
            Illustrative figures · replace with verified school data before
            publication as a real school.
          </p>
        </div>
      </section>

      <section id="our-world" className="py-20 md:py-28">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="relative mx-auto w-full max-w-[460px] lg:order-2">
            <div className="about-image about-photo">
              <img
                src="/assets/classroom.jpg"
                alt="A bright, creative classroom made for little learners"
                width="460"
                height="500"
                loading="lazy"
              />
            </div>
            <svg
              className="absolute -left-6 -top-6 h-24 w-24 rotate-[-13deg] text-flame"
              aria-hidden="true"
            >
              <use href="#flower"></use>
            </svg>
            <div className="floating-note">
              More “what if?”
              <br />
              More “I did it!”
            </div>
          </div>
          <div>
            <p className="eyebrow text-flame">WELCOME TO THEIR HAPPY PLACE</p>
            <h2 className="section-title">
              Childhood is a<br />
              wonder.{" "}
              <span className="text-flame">
                Let’s
                <br />
                keep it that way.
              </span>
            </h2>
            <p className="mt-6 max-w-[465px] text-lg text-navy/75">
              The best learning starts with a spark. A question. A puddle. A
              tower that tumbles, then grows a little taller.
            </p>
            <p className="mt-4 max-w-[465px] text-base text-navy/75">
              At Pen &amp; Page Academia, we make space for all of it. Our world
              is built around thoughtful play, caring connections, and the joy
              of discovering things for yourself.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-5">
              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-honey">
                  <svg className="icon" aria-hidden="true">
                    <use href="#spark"></use>
                  </svg>
                </div>
                <h3 className="text-xl">Curiosity, encouraged</h3>
                <p className="mt-1 text-sm text-navy/70">
                  Little questions lead to
                  <br className="hidden sm:block" /> wonderful discoveries.
                </p>
              </div>
              <div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-flame/10 text-flame">
                  <svg className="icon" aria-hidden="true">
                    <use href="#heart"></use>
                  </svg>
                </div>
                <h3 className="text-xl">Every child, celebrated</h3>
                <p className="mt-1 text-sm text-navy/70">
                  Their own pace. Their own
                  <br className="hidden sm:block" /> personality. Their own
                  magic.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="programs" className="bg-[#F4F0E4] py-20 md:py-24">
        <div className="wrap">
          <div className="mb-12 text-center">
            <p className="eyebrow text-flame">A CHAPTER FOR EVERY STAGE</p>
            <h2 className="section-title">
              Big adventures.
              <br />
              Just the right size.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base text-navy/70">
              From first discoveries to bigger ambitions. The same happy feeling
              of being exactly where they belong.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <article className="program-card">
              <div className="relative">
                <img
                  className="program-photo"
                  src="/assets/artist.jpg"
                  alt="A toddler discovering creative play"
                  width="400"
                  height="245"
                  loading="lazy"
                />
                <span className="photo-label left-4 top-4">
                  Early years · Ages 2–6
                </span>
              </div>
              <div className="flex flex-1 flex-col bg-honey/15 p-7">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-[31px]">Little Sprouts</h3>
                  <svg className="h-9 w-9 text-flame" aria-hidden="true">
                    <use href="#leaf"></use>
                  </svg>
                </div>
                <p className="mb-6 text-base text-navy/75">
                  Gentle beginnings, playful discoveries, and those first
                  wonderful friendships.
                </p>
                <div className="mt-auto">
                  <button
                    className="peek"
                    data-program="sprouts"
                    aria-haspopup="dialog"
                    onClick={() => openProgram("sprouts")}
                  >
                    Take a little peek
                  </button>
                </div>
              </div>
            </article>
            <article className="program-card">
              <div className="relative">
                <img
                  className="program-photo"
                  src="/assets/friends.jpg"
                  alt="Young learners sharing a hands-on activity"
                  width="400"
                  height="245"
                  loading="lazy"
                />
                <span className="photo-label left-4 top-4">
                  Primary · Grades 1–5
                </span>
              </div>
              <div className="flex flex-1 flex-col bg-flame/[.07] p-7">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-[31px]">Bright Thinkers</h3>
                  <svg className="h-9 w-9 text-flame" aria-hidden="true">
                    <use href="#spark"></use>
                  </svg>
                </div>
                <p className="mb-6 text-base text-navy/75">
                  Strong foundations, lively questions, and growing confidence
                  in every new idea.
                </p>
                <div className="mt-auto">
                  <button
                    className="peek"
                    data-program="primary"
                    aria-haspopup="dialog"
                    onClick={() => openProgram("primary")}
                  >
                    Take a little peek
                  </button>
                </div>
              </div>
            </article>
            <article className="program-card">
              <div className="relative">
                <img
                  className="program-photo"
                  src="/assets/learning.jpg"
                  alt="Children developing skills through shared learning"
                  width="400"
                  height="245"
                  loading="lazy"
                />
                <span className="photo-label left-4 top-4">
                  Secondary · Grades 6–10
                </span>
              </div>
              <div className="flex flex-1 flex-col bg-mist p-7">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-[31px]">Future Makers</h3>
                  <svg className="h-9 w-9 text-flame" aria-hidden="true">
                    <use href="#book"></use>
                  </svg>
                </div>
                <p className="mb-6 text-base text-navy/75">
                  Deeper thinking, purposeful learning, and the confidence to
                  shape their next chapter.
                </p>
                <div className="mt-auto">
                  <button
                    className="peek"
                    data-program="secondary"
                    aria-haspopup="dialog"
                    onClick={() => openProgram("secondary")}
                  >
                    Take a little peek
                  </button>
                </div>
              </div>
            </article>
          </div>
          <p className="mt-8 text-center text-sm font-bold text-navy/65">
            Want to see the whole journey?{" "}
            <Link
              className="ml-1 border-b border-navy text-navy hover:text-flame"
              to="/academics.html"
            >
              Explore our academics.
            </Link>
          </p>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-navy py-16 text-paper md:py-20"
        aria-labelledby="belong-title"
      >
        <div className="wrap">
          <div className="mb-10 text-center">
            <p className="eyebrow text-honey">
              A SOFT LANDING. A STRONG FOUNDATION.
            </p>
            <h2 id="belong-title" className="section-title">
              Safe to be small.
              <br />
              Free to <span className="text-honey">dream big.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3">
            <div className="safety-card text-center">
              <svg
                className="mx-auto mb-5 h-12 w-12 text-honey"
                aria-hidden="true"
              >
                <use href="#shield"></use>
              </svg>
              <h3 className="text-2xl">A sense of belonging</h3>
              <p className="mx-auto mt-3 max-w-[260px] text-base text-paper/75">
                Warm welcomes, familiar faces, and little routines that help
                children feel at home.
              </p>
            </div>
            <div className="safety-card text-center">
              <svg
                className="mx-auto mb-5 h-12 w-12 text-honey"
                aria-hidden="true"
              >
                <use href="#heart"></use>
              </svg>
              <h3 className="text-2xl">Care in every moment</h3>
              <p className="mx-auto mt-3 max-w-[260px] text-base text-paper/75">
                Patient encouragement and thoughtful spaces that put little
                people at the centre.
              </p>
            </div>
            <div className="safety-card text-center">
              <svg
                className="mx-auto mb-5 h-12 w-12 text-honey"
                aria-hidden="true"
              >
                <use href="#leaf"></use>
              </svg>
              <h3 className="text-2xl">Space to discover</h3>
              <p className="mx-auto mt-3 max-w-[260px] text-base text-paper/75">
                Open-ended materials, fresh-air adventures, and room for
                imagination to roam.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="little-moments" className="py-20 md:py-24">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-flame">
                THE WONDER IS IN THE EVERYDAY
              </p>
              <h2 className="section-title">
                Little moments.
                <br />
                Really big magic.
              </h2>
            </div>
            <p className="max-w-[320px] text-base text-navy/70">
              Paint-covered fingers. A brand-new friend. That proud “look what I
              made!” feeling.
            </p>
          </div>
          <Gallery
            items={[
              {
                category: "create",
                src: "/assets/friends.jpg",
                caption: "Better when we make it together",
                label: "Enlarge photo: Better when we make it together",
                alt: "Children getting creative together",
                className: "gallery-tile big",
                width: "580",
                height: "290",
              },
              {
                category: "create",
                src: "/assets/artist.jpg",
                caption: "A little messy. A lot of imagination.",
                label: "Enlarge photo: A little messy, a lot of imagination",
                alt: "A child discovering something new through creative play",
                className: "gallery-tile",
                width: "280",
                height: "290",
              },
              {
                category: "discover",
                src: "/assets/outdoors.jpg",
                caption: "Every day is a little adventure",
                label: "Enlarge photo: Every day is a little adventure",
                alt: "Little explorers enjoying their surroundings",
                className: "gallery-tile",
                width: "280",
                height: "290",
              },
            ]}
            gridClass="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            filterClass="my-8 flex flex-wrap gap-2"
          />
        </div>
      </section>

      <DayTimeline />

      <section id="parents" className="py-20 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="eyebrow text-flame">FOR THE BIG PEOPLE, TOO</p>
            <h2 className="section-title">
              Little questions.
              <br />
              Helpful answers.
            </h2>
            <p className="mt-5 max-w-xs text-base text-navy/70">
              Choosing their first school is a big little decision. Here’s a
              place to start.
            </p>
            <svg
              className="mt-7 h-24 w-24 rotate-[-12deg] text-honey"
              aria-hidden="true"
            >
              <use href="#sun"></use>
            </svg>
          </div>
          <div className="faq">
            <details open>
              <summary>What does learning through play look like?</summary>
              <p>
                Think counting blocks while building a tower, telling stories
                with puppets, or mixing colours at the art table. Play gives
                children meaningful ways to practise language, solve problems,
                and connect with others.
              </p>
            </details>
            <details>
              <summary>How do you help little ones settle in?</summary>
              <p>
                Our approach starts gently: getting to know a child, building
                familiar routines, and taking small steps together with their
                family. A visit is a lovely chance to talk about what helps your
                child feel comfortable.
              </p>
            </details>
            <details>
              <summary>Which program would suit my child?</summary>
              <p>
                Our sample structure includes early years for ages 2–6, primary
                for Grades 1–5, and secondary for Grades 6–10. These are sample
                programs; the right fit also depends on a child’s interests and
                readiness.
              </p>
            </details>
            <details>
              <summary>Can we have a look around first?</summary>
              <p>
                Of course. Use “Plan a visit” to explore the visit-planning
                form. This is a website concept, so the form saves a sample plan
                on your device and does not book an actual appointment.
              </p>
            </details>
            <details>
              <summary>What should we bring for a happy day?</summary>
              <p>
                Comfortable clothes for active play, a labelled water bottle, a
                spare outfit, and a sun hat are a useful starting point. A real
                school would share its own full list, including food and allergy
                guidance.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="school-section soft-section">
        <div className="wrap">
          <div className="section-heading-row reveal">
            <div>
              <p className="eyebrow text-flame">FROM OUR LITTLE WORLD</p>
              <h2 className="section-title">
                Good things.
                <br />
                Worth sharing.
              </h2>
            </div>
            <Link className="text-link" to="/news.html">
              All the little stories
            </Link>
          </div>
          <div className="news-grid">
            {homeNewsCards.map((story) => (
              <NewsCard key={story.id} story={story} />
            ))}
          </div>
          <p className="mt-5 text-sm text-navy/60">
            Sample editorial content and dates.
          </p>
        </div>
      </section>
      <section className="pb-20 md:pb-24">
        <div className="wrap">
          <div className="cta-shell px-7 py-12 md:px-16 md:py-16">
            <div className="relative z-10 max-w-[650px]">
              <p className="eyebrow">THEIR NEXT CHAPTER STARTS WITH HELLO</p>
              <h2 className="section-title max-w-xl">
                A little visit.
                <br />A <span className="text-flame">big happy</span> feeling.
              </h2>
              <p className="mt-5 max-w-sm text-lg text-navy/80">
                Come for a peek. Stay for the possibilities.
                <br />
                Let’s imagine their first little adventure.
              </p>
              <button
                className="btn mt-7 bg-navy text-paper hover:bg-[#17366f]"
                data-visit=""
                onClick={() => openVisit()}
              >
                Plan a visit
              </button>
            </div>
            <svg className="cta-flower" aria-hidden="true">
              <use href="#flower"></use>
            </svg>
            <svg
              className="absolute right-[19%] top-10 hidden h-12 w-12 rotate-12 text-flame md:block"
              aria-hidden="true"
            >
              <use href="#spark"></use>
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}
