import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-section">
        <h2>HireHands</h2>
        <p>Connecting skilled workers with customers quickly and easily.</p>
      </div>

      <div className="footer-section">
        <h3>Quick Links</h3>

        <p>Home</p>
        <p>Workers</p>
        <p>About</p>
        <p>Contact</p>
      </div>

      <div className="footer-section">
        <h3>Contact</h3>

        <p>Email: support@hirehands.com</p>
        <p>Phone: +91 9876543210</p>
      </div>

    </footer>
  );
}

export default Footer;