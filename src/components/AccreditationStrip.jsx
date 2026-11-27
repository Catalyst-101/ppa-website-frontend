const partners = [
  { icon: "shield", name: "Education Authority", detail: "Registration placeholder" },
  { icon: "book", name: "Examination Board", detail: "Affiliation placeholder" },
  { icon: "spark", name: "Quality Council", detail: "Accreditation placeholder" },
  { icon: "leaf", name: "Learning Network", detail: "Membership placeholder" },
  { icon: "heart", name: "School Association", detail: "Registration placeholder" },
];

export default function AccreditationStrip() {
  return (
    <section aria-labelledby="accreditation-title" className="accreditation-section">
      <div className="wrap">
        <div className="accreditation-head">
          <h2 id="accreditation-title">Accredited &amp; registered with</h2>
        </div>
      </div>
      <div className="ticker-window" tabIndex="0" aria-label="Sample accreditation and registration placeholders">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
              {partners.map(({ icon, name, detail }) => (
                <div className="partner-mark" key={name}>
                  <svg aria-hidden="true"><use href={`#${icon}`} /></svg>
                  <div><strong>{name}</strong><small>{detail}</small></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
