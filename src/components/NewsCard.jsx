import { useSchool } from "../context/SchoolContext.jsx";
export default function NewsCard({ story, hidden = false }) {
  const { openStory } = useSchool();
  return (
    <article
      className="news-card reveal"
      data-news-category={story.filter || undefined}
      hidden={hidden}
    >
      <img
        src={story.image}
        alt={story.alt}
        width="370"
        height="215"
        loading="lazy"
      />
      <div className="news-card-copy">
        <div className="news-meta">
          <span className="news-category">{story.category}</span>
          <span>{story.date}</span>
        </div>
        <h3>{story.title}</h3>
        <p>{story.description}</p>
        <button
          data-story={story.id}
          aria-label={story.buttonLabel || undefined}
          onClick={() => openStory(story.id)}
        >
          {story.buttonText}
        </button>
      </div>
    </article>
  );
}
