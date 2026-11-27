import { Link } from "react-router-dom";
import { useSchool } from "../context/SchoolContext.jsx";
import NewsBrowser from "../components/NewsBrowser.jsx";

export default function NewsPage() {
  const { openVisit, openProgram, openStory } = useSchool();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/index.html">Home</Link>
              <span aria-hidden="true"></span>
              <span aria-current="page">News</span>
            </nav>
            <p className="eyebrow text-honey">
              THE LATEST FROM OUR LITTLE WORLD
            </p>
            <h1 className="page-title">
              Good things.
              <br />
              <em>Worth sharing.</em>
            </h1>
            <p className="page-intro">
              A little window into the ideas, adventures, and everyday moments
              that make a school feel alive.
            </p>
          </div>
          <div className="page-hero-art">
            <img
              className="page-hero-photo"
              src="/assets/friends.jpg"
              alt="Illustrative school moment: learning and growing together"
              width="425"
              height="350"
              fetchpriority="high"
            />
            <svg className="page-hero-buddy bob" aria-hidden="true">
              <use href="#buddy-pencil"></use>
            </svg>
            <svg className="page-hero-flower" aria-hidden="true">
              <use href="#flower"></use>
            </svg>
            <span className="page-sticker">
              Read.
              <br />
              Smile. Share.
            </span>
          </div>
        </div>
      </section>
      <section className="school-section">
        <div className="wrap">
          <div className="section-heading-row reveal">
            <div>
              <p className="eyebrow text-flame">
                FROM THE WONDERNEST SCRAPBOOK
              </p>
              <h2 className="section-title">
                Little stories.
                <br />
                Big smiles.
              </h2>
            </div>
            <span className="mini-label">
              Sample stories &amp; illustrative dates
            </span>
          </div>
          <article className="featured-story reveal">
            <img
              src="/assets/friends.jpg"
              alt="Children sharing an activity at a school table"
              width="680"
              height="390"
              loading="lazy"
            />
            <div className="featured-story-copy">
              <div className="news-meta">
                <span className="news-category">FEATURED STORY</span>
                <span>20 Nov 2026</span>
              </div>
              <h3>
                Small acts.
                <br />
                Really big kindness.
              </h3>
              <p>
                Sometimes, the smallest thing we do can leave the biggest smile.
                A little story about caring, connecting, and being a good
                friend.
              </p>
              <button
                data-story="kindness"
                onClick={() => openStory("kindness")}
              >
                Read the sample story
              </button>
            </div>
          </article>
          <NewsBrowser />
        </div>
      </section>
      <section className="school-section pt-0">
        <div className="wrap">
          <div className="cta-inline reveal">
            <div>
              <h2>
                Don’t just read
                <br />
                about the wonder.
              </h2>
              <p>Come and imagine their own little adventure.</p>
            </div>
            <Link
              className="btn bg-navy text-paper hover:bg-[#17366f]"
              to="/student-life.html"
            >
              Explore student life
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
