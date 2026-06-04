import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="section-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4 className="footer-title">AI-web</h4>
            <p className="footer-description">
              The AI-powered platform transforming how teams collaborate and innovate.
            </p>
          </div>

          <div className="footer-section">
            <h5 className="footer-heading">Product</h5>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#">Roadmap</a>
            <a href="#">Security</a>
          </div>

          <div className="footer-section">
            <h5 className="footer-heading">Company</h5>
            <a href="/about">About Us</a>
            <a href="#">Blog</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
          </div>

          <div className="footer-section">
            <h5 className="footer-heading">Legal</h5>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
            <a href="#">Support</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; 2026 AI-web
          </p>
        </div>
      </div>
    </footer>
  );
};
