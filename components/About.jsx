import Reveal from './Reveal';

const STATS = [
  { value: '25+', label: 'Years Trading' },
  { value: '60+', label: 'Brands Stocked' },
  { value: '12k+', label: 'Homes Served' },
  { value: '7', label: 'Days A Week*' },
];

export default function About() {
  return (
    <section className="section-pad" id="about">
      <div className="wrap about">
        <Reveal>
          <p className="eyebrow">Our Story</p>
          <h2>
            Built counter by
            <br />
            counter, customer
            <br />
            by customer.
          </h2>
          <p>
            Kala Electrical Store opened as a single shopfront stocking switches, wire and
            bulbs. Three decades on, the boxes stacked outside on delivery day tell the real
            story — televisions, air conditioners, mixers and speakers, arriving faster than we
            can unpack them.
          </p>
          <p>
            What hasn&apos;t changed is who&apos;s behind the counter. Ask a question about
            voltage, warranty or which fan actually moves air in a room this size — you&apos;ll
            get a straight answer, not a script.
          </p>
        </Reveal>
        <Reveal className="stat-grid" as="div">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
