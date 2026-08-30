const ITEMS = [
  'Televisions',
  'Air Conditioners',
  'Kitchen Appliances',
  'Wiring & Switchgear',
  'Fans & Lighting',
  'Speakers & Audio',
  'Mobiles & Accessories',
  'Home Appliances',
];

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track animate-scroll-left" style={{ width: 'max-content' }}>
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
