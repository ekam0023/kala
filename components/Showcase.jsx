import Reveal from './Reveal';

export default function Showcase() {
  return (
    <section className="section-pad" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal as="div">
          <p className="eyebrow">Take A Look Inside</p>
          <h2
            style={{
              fontSize: 'clamp(28px, 3.4vw, 44px)',
              textTransform: 'uppercase',
              margin: '16px 0 28px',
              maxWidth: '20ch',
            }}
          >
            The shop, not just the shelf.
          </h2>
          <div className="showcase">
            <video
              src="/videos/storefront.mp4"
              autoPlay
              muted
              loop
              playsInline
              controls
              aria-label="A look at the Kala Electrical Store storefront"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
