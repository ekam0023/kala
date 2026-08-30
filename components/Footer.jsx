export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <a href="#top" className="brandmark">
            <span className="dot" />
            KALA <span style={{ color: '#B81E38' }}>ELECTRICAL</span>
          </a>
          <div className="footer-cols">
            <div className="footer-col">
              <h5>Shop</h5>
              <a href="#shop">Televisions</a>
              <a href="#shop">Air Conditioners</a>
              <a href="#shop">Speakers &amp; Audio</a>
            </div>
            <div className="footer-col">
              <h5>Store</h5>
              <a href="#about">Our Story</a>
              <a href="#visit">Visit Us</a>
              <a href="tel:+911234567890">Call Us</a>
            </div>
            <div className="footer-col">
              <h5>Follow</h5>
              <a href="#">Instagram</a>
              <a href="#">WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Kala Electrical Store. All rights reserved.</span>
          <span>*Placeholder details — swap in your real address, hours &amp; phone.</span>
        </div>
      </div>
    </footer>
  );
}
