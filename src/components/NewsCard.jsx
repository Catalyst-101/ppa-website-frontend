export default function NewsCard({ story, hidden = false }) {
  return (
    <article className="news-card reveal" hidden={hidden}>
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
        </div>
        <h3>{story.title}</h3>
        <p>{story.description}</p>
        <a
          className="mt-auto self-start border-b-2 border-honey pb-1 text-sm font-black"
          href={story.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {story.buttonText}
        </a>
      </div>
    </article>
  );
}
