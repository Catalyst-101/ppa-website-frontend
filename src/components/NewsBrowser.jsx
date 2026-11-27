import { useState } from "react";
import { newsCards } from "../data/newsCards.js";
import NewsCard from "./NewsCard.jsx";

const filters = [
  ["all", "All channels"],
  ["facebook", "Facebook"],
  ["instagram", "Instagram"],
  ["tiktok", "TikTok"],
];

export default function NewsBrowser() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const matches = (card) =>
    (category === "all" || category === card.filter) &&
    `${card.title} ${card.description} ${card.category}`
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
        <div className="news-filters" role="group" aria-label="Filter channels">
          {filters.map(([key, label]) => (
            <button
              className="news-filter"
              key={key}
              aria-pressed={category === key}
              onClick={() => setCategory(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="news-search">
          <label className="sr-only" htmlFor="news-search">
            Search channels
          </label>
          <input
            className="form-field"
            type="search"
            id="news-search"
            placeholder="Search channels"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>
      <div className="news-grid" id="news-grid">
        {newsCards.map((card) => (
          <NewsCard key={card.id} story={card} hidden={!matches(card)} />
        ))}
      </div>
      <div className="news-empty" hidden={count !== 0}>
        <h3>No channels found.</h3>
        <p>Try another search or view all platforms.</p>
        <button className="btn btn-honey" onClick={clear}>
          Show all channels
        </button>
      </div>
      <p className="news-result-count" role="status">
        Showing {count} of {newsCards.length} channels.
      </p>
    </>
  );
}
