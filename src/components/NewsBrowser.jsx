import { useState } from "react";
import { newsCards } from "../data/newsCards.js";
import NewsCard from "./NewsCard.jsx";
const filters = [
  ["all", "All stories"],
  ["school", "School news"],
  ["events", "Events"],
  ["learning", "Learning"],
];
export default function NewsBrowser() {
  const [category, setCategory] = useState("all"),
    [query, setQuery] = useState("");
  const matches = (story) =>
    (category === "all" || category === story.filter) &&
    `${story.title} ${story.description} ${story.category} ${story.date}`
      .toLowerCase()
      .includes(query.trim().toLowerCase());
  const count = newsCards.filter(matches).length;
  function clear() {
    setQuery("");
    setCategory("all");
  }
  return (
    <>
      <div className="news-toolbar">
        <div className="news-filters" role="group" aria-label="Filter news">
          {filters.map(([key, label]) => (
            <button
              className="news-filter"
              key={key}
              data-newsfilter={key}
              aria-pressed={category === key}
              onClick={() => setCategory(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="news-search">
          <label className="sr-only" htmlFor="news-search">
            Search stories
          </label>
          <input
            className="form-field"
            type="search"
            id="news-search"
            placeholder="Find a little story…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="news-grid" id="news-grid">
        {newsCards.map((story) => (
          <NewsCard key={story.id} story={story} hidden={!matches(story)} />
        ))}
      </div>
      <div id="news-empty" className="news-empty" hidden={count !== 0}>
        <h3>No little stories found.</h3>
        <p>Try another word or explore all our sample stories.</p>
        <button id="news-clear" className="btn btn-honey" onClick={clear}>
          Show all stories
        </button>
      </div>
      <p id="news-count" className="news-result-count" role="status">
        Showing {count} of 6 sample stories.
      </p>
    </>
  );
}
