import { useState } from "react";
import { useSchool } from "../context/SchoolContext.jsx";
const filters = [
  ["all", "All the magic"],
  ["create", "Make & create"],
  ["discover", "Explore & discover"],
];
export default function Gallery({ items, gridClass, filterClass }) {
  const [filter, setFilter] = useState("all");
  const { openPhoto } = useSchool();
  const count = items.filter(
    (item) => filter === "all" || item.category === filter,
  ).length;
  return (
    <>
      <div
        className={filterClass}
        role="group"
        aria-label="Filter school moments"
      >
        {filters.map(([key, label]) => (
          <button
            key={key}
            className="gallery-filter"
            data-filter={key}
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <div id="gallery" className={gridClass}>
        {items.map((item) => (
          <button
            key={item.src}
            className={item.className}
            data-category={item.category}
            hidden={filter !== "all" && item.category !== filter}
            aria-label={item.label}
            onClick={() => openPhoto(item)}
          >
            <img
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              loading="lazy"
            />
            <span className="gallery-caption">{item.caption}</span>
          </button>
        ))}
      </div>
      <p id="gallery-status" className="sr-only" aria-live="polite">
        Showing {count} school moments:{" "}
        {filters.find(([key]) => key === filter)[1]}
      </p>
    </>
  );
}
