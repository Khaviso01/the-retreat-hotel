// Highlight the guest experience without promising branch-specific facilities.
const features = [
  { title: 'Guest support', detail: 'Thoughtful hospitality' },
  { title: 'Comfortable rooms', detail: 'Space to relax and unwind' },
  { title: 'Beautiful destinations', detail: 'Discover South Africa' },
  { title: 'Easy reservations', detail: 'Find and book your stay' },
];

// Present the signature heading and translucent feature panels over hotel photography.
export function StayFeatures() {
  return (
    <section className="promo stay-features" aria-labelledby="stay-features-title">
      <div className="container">
        <h2 id="stay-features-title">Unforgettable stays across South Africa.</h2>
        <p>Comfort, discovery and thoughtful hospitality — all in one place.</p>
        <div className="stay-feature-grid">
          {features.map(({ title, detail }) => (
            <article className="stay-feature" key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
