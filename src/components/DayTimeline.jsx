import { useRef, useState } from "react";
import { moments } from "../data/moments.js";
import { moveTab } from "../hooks/moveTab.js";
export default function DayTimeline() {
  const [active, setActive] = useState("welcome");
  const refs = useRef([]);
  const keys = ["welcome", "create", "explore"];
  const moment = moments[active];
  const onTabKey = (e, index) => moveTab(e, index, keys, refs, setActive);
  return (
    <>
      <section
        className="bg-[#F4F0E4] py-20 md:py-24"
        aria-labelledby="day-title"
      >
        <div className="wrap grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="eyebrow text-flame">A RHYTHM FOR HAPPY LITTLE DAYS</p>
            <h2 id="day-title" className="section-title">
              A day full of
              <br />
              <span className="text-flame">
                “Can we do
                <br />
                that again?”
              </span>
            </h2>
            <p className="my-6 max-w-sm text-base text-navy/70">
              A peek at how a Pen &amp; Page Academia day could unfold. Tap a
              moment to step inside.
            </p>
            <div
              className="space-y-3"
              role="tablist"
              aria-label="Sample school day"
              aria-orientation="vertical"
            >
              <button
                id="tab-welcome"
                className="timeline-tab"
                role="tab"
                aria-controls="day-panel"
                data-day="welcome"
                aria-selected={active === "welcome"}
                tabIndex={active === "welcome" ? 0 : -1}
                onClick={() => setActive("welcome")}
                ref={(el) => (refs.current[0] = el)}
                onKeyDown={(e) => onTabKey(e, 0)}
              >
                <span className="w-12 text-sm font-extrabold">09:00</span>
                <span className="font-display text-xl">
                  Hello, happy morning!
                </span>
                <svg className="ml-auto h-5 w-5 text-honey" aria-hidden="true">
                  <use href="#sun"></use>
                </svg>
              </button>
              <button
                id="tab-create"
                className="timeline-tab"
                role="tab"
                aria-controls="day-panel"
                data-day="create"
                aria-selected={active === "create"}
                tabIndex={active === "create" ? 0 : -1}
                onClick={() => setActive("create")}
                ref={(el) => (refs.current[1] = el)}
                onKeyDown={(e) => onTabKey(e, 1)}
              >
                <span className="w-12 text-sm font-extrabold">10:00</span>
                <span className="font-display text-xl">
                  Let’s make a little magic
                </span>
                <svg className="ml-auto h-5 w-5 text-flame" aria-hidden="true">
                  <use href="#spark"></use>
                </svg>
              </button>
              <button
                id="tab-explore"
                className="timeline-tab"
                role="tab"
                aria-controls="day-panel"
                data-day="explore"
                aria-selected={active === "explore"}
                tabIndex={active === "explore" ? 0 : -1}
                onClick={() => setActive("explore")}
                ref={(el) => (refs.current[2] = el)}
                onKeyDown={(e) => onTabKey(e, 2)}
              >
                <span className="w-12 text-sm font-extrabold">11:00</span>
                <span className="font-display text-xl">
                  Big world, little explorers
                </span>
                <svg className="ml-auto h-5 w-5 text-flame" aria-hidden="true">
                  <use href="#leaf"></use>
                </svg>
              </button>
            </div>
          </div>
          <div
            id="day-panel"
            className="relative"
            role="tabpanel"
            tabIndex="0"
            aria-labelledby={`tab-${active}`}
          >
            <img
              id="day-photo"
              className="day-image"
              width="600"
              height="390"
              loading="lazy"
              src={moment.image}
              alt={moment.alt}
            />
            <div className="tab-panel-copy">
              <p
                id="day-kicker"
                className="mb-2 text-xs font-extrabold uppercase tracking-[.13em] text-flame"
              >
                {moment.kicker}
              </p>
              <h3 id="day-heading" className="text-[28px] leading-tight">
                {moment.heading}
              </h3>
              <p id="day-description" className="mt-2 text-base text-navy/75">
                {moment.description}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
