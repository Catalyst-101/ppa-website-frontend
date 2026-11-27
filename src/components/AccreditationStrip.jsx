import { useState } from "react";
export default function AccreditationStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <section
        aria-labelledby="accreditation-title"
        className={`accreditation-section${paused ? " pause-ticker" : ""}`}
      >
        <div className="wrap">
          <div className="accreditation-head">
            <h2 id="accreditation-title">Accredited &amp; registered with</h2>
            <div className="ticker-controls">
              <span className="mini-label">Affiliation placeholders</span>
              <button
                className="ticker-pause"
                id="ticker-pause"
                aria-pressed={paused}
                onClick={() => setPaused((v) => !v)}
                aria-label={
                  paused
                    ? "Resume affiliation scrolling"
                    : "Pause affiliation scrolling"
                }
              >
                {paused ? "▶" : "Ⅱ"}
              </button>
            </div>
          </div>
        </div>
        <div
          className="ticker-window"
          tabIndex="0"
          aria-label="Sample accreditation and registration placeholders"
        >
          <div className="ticker-track">
            <div className="ticker-group">
              <div className="partner-mark">
                <svg aria-hidden="true">
                  <use href="#shield"></use>
                </svg>
                <div>
                  <strong>Education Authority</strong>
                  <small>Registration placeholder</small>
                </div>
              </div>
              <div className="partner-mark">
                <svg aria-hidden="true">
                  <use href="#book"></use>
                </svg>
                <div>
                  <strong>Examination Board</strong>
                  <small>Affiliation placeholder</small>
                </div>
              </div>
              <div className="partner-mark">
                <svg aria-hidden="true">
                  <use href="#spark"></use>
                </svg>
                <div>
                  <strong>Quality Council</strong>
                  <small>Accreditation placeholder</small>
                </div>
              </div>
              <div className="partner-mark">
                <svg aria-hidden="true">
                  <use href="#leaf"></use>
                </svg>
                <div>
                  <strong>Learning Network</strong>
                  <small>Membership placeholder</small>
                </div>
              </div>
              <div className="partner-mark">
                <svg aria-hidden="true">
                  <use href="#heart"></use>
                </svg>
                <div>
                  <strong>School Association</strong>
                  <small>Registration placeholder</small>
                </div>
              </div>
            </div>
            <div className="ticker-group" aria-hidden="true">
              <div className="partner-mark">
                <svg aria-hidden="true">
                  <use href="#shield"></use>
                </svg>
                <div>
                  <strong>Education Authority</strong>
                  <small>Registration placeholder</small>
                </div>
              </div>
              <div className="partner-mark">
                <svg aria-hidden="true">
                  <use href="#book"></use>
                </svg>
                <div>
                  <strong>Examination Board</strong>
                  <small>Affiliation placeholder</small>
                </div>
              </div>
              <div className="partner-mark">
                <svg aria-hidden="true">
                  <use href="#spark"></use>
                </svg>
                <div>
                  <strong>Quality Council</strong>
                  <small>Accreditation placeholder</small>
                </div>
              </div>
              <div className="partner-mark">
                <svg aria-hidden="true">
                  <use href="#leaf"></use>
                </svg>
                <div>
                  <strong>Learning Network</strong>
                  <small>Membership placeholder</small>
                </div>
              </div>
              <div className="partner-mark">
                <svg aria-hidden="true">
                  <use href="#heart"></use>
                </svg>
                <div>
                  <strong>School Association</strong>
                  <small>Registration placeholder</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
