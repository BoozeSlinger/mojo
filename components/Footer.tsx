export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-wordmark" aria-hidden="true">MOJO</div>

      <div className="footer-cols">
        <div>
          <p className="footer-col-label">Explore</p>
          <ul className="footer-col-links">
            <li><a href="#portfolio">Photography</a></li>
            <li><a href="#vinyl">Vinyl Sets</a></li>
            <li><a href="#gigs">Residencies</a></li>
            <li><a href="#about">About</a></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-label">Find me</p>
          <ul className="footer-col-links">
            <li><a href="#">The Gilded Owl</a></li>
            <li><a href="#">Lowlife Bar</a></li>
            <li><a href="#">Marble</a></li>
            <li><a href="#">Warehouse 9</a></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-label">Studio</p>
          <ul className="footer-col-links">
            <li><a href="#booking">Book a session</a></li>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Mixcloud</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-copyright">
        <span>&copy; {year} Mojo. All rights reserved.</span>
        <span>Shot on light. Played on vinyl.</span>
      </div>
    </footer>
  );
}
