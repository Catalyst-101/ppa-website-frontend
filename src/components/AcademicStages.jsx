import { useRef, useState } from "react";
import { moveTab } from "../hooks/moveTab.js";
export default function AcademicStages() {
  const [active, setActive] = useState("early");
  const refs = useRef([]);
  const keys = ["early", "primary", "secondary"];
  return (
    <>
      <div
        className="academic-tabs"
        role="tablist"
        aria-label="Academic learning stages"
      >
        <button
          className="academic-tab"
          role="tab"
          id="academic-tab-early"
          aria-controls="academic-panel-early"
          data-academic="early"
          aria-selected={active === "early"}
          tabIndex={active === "early" ? 0 : -1}
          onClick={() => setActive("early")}
          ref={(el) => (refs.current[0] = el)}
          onKeyDown={(e) => moveTab(e, 0, keys, refs, setActive)}
        >
          Early years
        </button>
        <button
          className="academic-tab"
          role="tab"
          id="academic-tab-primary"
          aria-controls="academic-panel-primary"
          data-academic="primary"
          aria-selected={active === "primary"}
          tabIndex={active === "primary" ? 0 : -1}
          onClick={() => setActive("primary")}
          ref={(el) => (refs.current[1] = el)}
          onKeyDown={(e) => moveTab(e, 1, keys, refs, setActive)}
        >
          Primary
        </button>
        <button
          className="academic-tab"
          role="tab"
          id="academic-tab-secondary"
          aria-controls="academic-panel-secondary"
          data-academic="secondary"
          aria-selected={active === "secondary"}
          tabIndex={active === "secondary" ? 0 : -1}
          onClick={() => setActive("secondary")}
          ref={(el) => (refs.current[2] = el)}
          onKeyDown={(e) => moveTab(e, 2, keys, refs, setActive)}
        >
          Secondary
        </button>
      </div>
      <div
        id="academic-panel-early"
        className="academic-panel"
        role="tabpanel"
        aria-labelledby="academic-tab-early"
        tabIndex="0"
        hidden={active !== "early"}
      >
        <img
          className="academic-photo"
          src="/assets/artist.jpg"
          alt="Illustrative early learning activity"
          width="550"
          height="410"
          loading="lazy"
        />
        <div>
          <span className="chip bg-honey/20 mb-5">AGES 2–6</span>
          <h3>
            A happy start.
            <br />A lifetime of curiosity.
          </h3>
          <p>
            Through sensory play, stories, movement, and make-believe, little
            learners explore their world and begin finding their voice.
          </p>
          <div className="subject-list">
            <span className="subject-pill">Play &amp; discovery</span>
            <span className="subject-pill">Stories &amp; sounds</span>
            <span className="subject-pill">Early numbers</span>
            <span className="subject-pill">Creative expression</span>
          </div>
          <ul className="learning-list">
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Sensory and imaginative play</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Language and communication</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Friendship and independence</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Movement and coordination</span>
            </li>
          </ul>
        </div>
      </div>
      <div
        id="academic-panel-primary"
        className="academic-panel"
        role="tabpanel"
        aria-labelledby="academic-tab-primary"
        tabIndex="0"
        hidden={active !== "primary"}
      >
        <img
          className="academic-photo"
          src="/assets/classroom.jpg"
          alt="Illustrative primary learning activity"
          width="550"
          height="410"
          loading="lazy"
        />
        <div>
          <span className="chip bg-honey/20 mb-5">GRADES 1–5</span>
          <h3>
            Big questions.
            <br />
            Brave little thinkers.
          </h3>
          <p>
            A strong foundation grows through meaningful practice and hands-on
            discovery. Learners connect reading, numbers, science, and creative
            thinking to everyday life.
          </p>
          <div className="subject-list">
            <span className="subject-pill">Languages</span>
            <span className="subject-pill">Mathematics</span>
            <span className="subject-pill">Science</span>
            <span className="subject-pill">Arts &amp; movement</span>
          </div>
          <ul className="learning-list">
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Reading with understanding</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Confident number sense</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Asking and investigating</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Sharing ideas and working together</span>
            </li>
          </ul>
        </div>
      </div>
      <div
        id="academic-panel-secondary"
        className="academic-panel"
        role="tabpanel"
        aria-labelledby="academic-tab-secondary"
        tabIndex="0"
        hidden={active !== "secondary"}
      >
        <img
          className="academic-photo"
          src="/assets/learning.jpg"
          alt="Illustrative secondary learning activity"
          width="550"
          height="410"
          loading="lazy"
        />
        <div>
          <span className="chip bg-honey/20 mb-5">GRADES 6–10</span>
          <h3>
            Deeper thinking.
            <br />
            Wider possibilities.
          </h3>
          <p>
            Students build subject knowledge while practising independent
            thought, purposeful study, and thoughtful collaboration. The next
            chapter becomes something they help shape.
          </p>
          <div className="subject-list">
            <span className="subject-pill">Languages</span>
            <span className="subject-pill">Mathematics</span>
            <span className="subject-pill">Sciences</span>
            <span className="subject-pill">Humanities</span>
          </div>
          <ul className="learning-list">
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Reasoning and subject mastery</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Projects and research skills</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Study routines and reflection</span>
            </li>
            <li>
              <svg className="icon" aria-hidden="true">
                <use href="#check"></use>
              </svg>
              <span>Preparation for the next stage</span>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
