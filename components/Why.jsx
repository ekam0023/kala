import Reveal from './Reveal';

const REASONS = [
  {
    num: '01',
    title: 'Genuine Brands Only',
    body: 'Every product comes with a real manufacturer warranty — no grey imports, no unsealed boxes.',
  },
  {
    num: '02',
    title: 'Free Delivery & Install',
    body: 'Big appliances arrive at your door and get set up properly, at no extra charge, across the city.',
  },
  {
    num: '03',
    title: 'Easy EMI Available',
    body: 'No-cost EMI on major brands and appliances, sorted at the counter in a few minutes.',
  },
  {
    num: '04',
    title: 'After-Sales, Actually',
    body: 'Our service desk answers the phone after the sale too — repairs, spares and honest advice.',
  },
];

export default function Why() {
  return (
    <section className="why section-pad">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">
          Why Kala
        </Reveal>
        <Reveal as="h2">
          Four reasons regulars
          <br />
          never check anywhere else.
        </Reveal>
        <Reveal className="why-grid" as="div">
          {REASONS.map((r) => (
            <div className="why-item" key={r.num}>
              <span className="num">{r.num}</span>
              <h4>{r.title}</h4>
              <p>{r.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
