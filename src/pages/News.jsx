import { Link } from "react-router-dom";
import NewsBrowser from "../components/NewsBrowser.jsx";
import { contactLinks } from "../data/contactLinks.js";

export default function NewsPage() {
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
              alt="Children learning together"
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
                STAY CONNECTED
              </p>
              <h2 className="section-title">
                School updates.
                <br />
                Shared with you.
              </h2>
            </div>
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
                <span className="news-category">PEN &amp; PAGE ACADEMIA</span>
              </div>
              <h3>
                Stay close to
                <br />
                our school community.
              </h3>
              <p>
                For current announcements and school moments, visit our official
                social media pages or contact us directly.
              </p>
              <a
                className="mt-6 self-start border-b-2 border-honey pb-1 font-black"
                href={contactLinks.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Facebook
              </a>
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
