import Reveal from './Reveal';

const ICON_PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeWidth: '1.6',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const CATEGORIES = [
  {
    name: 'Televisions',
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="2.5" y="4" width="19" height="13" rx="1.4" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    name: 'Air Conditioners',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 2v20M4.5 4.5l15 15M19.5 4.5l-15 15M2 12h20" />
      </svg>
    ),
  },
  {
    name: 'Kitchen Appliances',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M6 3v4M12 3v4M18 3v4" />
        <rect x="4" y="7" width="16" height="14" rx="2" />
        <path d="M9 21v-5a3 3 0 0 1 6 0v5" />
      </svg>
    ),
  },
  {
    name: 'Wiring & Switchgear',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M4 9h9a3 3 0 1 0-3-3M4 15h9a3 3 0 1 1-3 3M4 12h16" />
      </svg>
    ),
  },
  {
    name: 'Fans & Lighting',
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="2.2" />
        <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
      </svg>
    ),
  },
  {
    name: 'Speakers & Audio',
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="7" y="2" width="10" height="20" rx="4" />
        <circle cx="12" cy="15" r="2.6" />
        <circle cx="12" cy="7" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Mobiles & Accessories',
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.2" />
        <path d="M10.5 18.5h3" />
      </svg>
    ),
  },
  {
    name: 'Home Appliances',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M6 10a6 6 0 1 1 9.8 4.6c-.9.8-1.3 1.6-1.3 2.4v.5H9.5v-.5c0-.8-.4-1.6-1.3-2.4A6 6 0 0 1 6 10Z" />
        <path d="M9.5 20h5M10.2 22h3.6" />
      </svg>
    ),
  },
];

export default function Categories() {
  return (
    <section className="section-pad" id="shop">
      <div className="wrap">
        <Reveal className="cat-head" as="div">
          <div>
            <p className="eyebrow">What We Stock</p>
            <h2>
              Eight aisles.
              <br />
              One counter.
            </h2>
          </div>
          <p>
            If it runs on electricity, there&apos;s a good chance it&apos;s already on our
            shelves — or we can order it in by the weekend.
          </p>
        </Reveal>
        <Reveal className="cat-grid" as="div">
          {CATEGORIES.map((c) => (
            <div className="cat-card" key={c.name}>
              {c.icon}
              <span className="cname">{c.name}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
