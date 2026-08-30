import Image from 'next/image';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Image
        src="/images/hero.jpg"
        alt="Kala Electrical Store storefront"
        fill
        priority
        sizes="100vw"
        className="hero-img animate-kenburns"
      />
      <div className="hero-content">
        <p className="eyebrow">Electricals · Electronics · Since 1998</p>
        <h1>
          KALA
          <br />
          ELECTRICAL
          <br />
          <span>STORE</span>
        </h1>
        <p className="hero-sub">
          The neighbourhood shop for everything that plugs in, switches on, or lights up — from
          a single fuse to a full home theatre. Genuine brands. Honest prices. Real people
          behind the counter.
        </p>
        <div className="hero-ctas">
          <a href="#shop" className="btn pink">
            Browse Categories
          </a>
          <a href="#visit" className="btn">
            Get Directions
          </a>
        </div>
      </div>
      <div className="scroll-cue">
        <span>Scroll</span>
        <span className="line" />
      </div>
    </section>
  );
}
