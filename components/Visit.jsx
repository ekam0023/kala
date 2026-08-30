import Reveal from './Reveal';

export default function Visit() {
  return (
    <section className="section-pad" id="visit">
      <div className="wrap">
        <Reveal className="visit" as="div">
          <div className="visit-info">
            <p className="eyebrow">Visit The Store</p>
            <h2>
              Come see it
              <br />
              before you buy it.
            </h2>
            <div className="visit-row">
              <div>
                <b>Address</b>Main Market Road, Near Bus Stand, Your City — 141001
              </div>
            </div>
            <div className="visit-row">
              <div>
                <b>Hours</b>Mon – Sat, 9:30 AM – 8:30 PM · Sun, 10:00 AM – 2:00 PM
              </div>
            </div>
            <div className="visit-row">
              <div>
                <b>Phone</b>+91 12345 67890
              </div>
            </div>
          </div>
          <div className="visit-map">
            <div className="pin">
              <div className="pin-mark">
                <span>⚡</span>
              </div>
              KALA ELECTRICAL STORE
              <br />
              Main Market Road
            </div>
            <a
              href="#"
              className="btn"
              style={{ background: 'white', borderColor: 'white', color: '#0F5C93' }}
            >
              Get Directions
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
