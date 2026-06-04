import { useState } from 'react';
import './Header.css';

export const Header = ({ sticky = true }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className={`header ${sticky ? 'header-sticky' : ''}`}>
      <div className="section-container">
        <nav className="header-nav">
          <div className="header-logo">
            <a href="/" className="logo-link">
              <span className="logo-icon">⚡</span>
              <span className="logo-text">AI-web</span>
            </a>
          </div>

          <div className={`header-menu ${mobileMenuOpen ? 'active' : ''}`}>
            <a href="#features" className="nav-link">
              Features
            </a>
            <a href="#pricing" className="nav-link">
              Pricing
            </a>
            <a href="/about" className="nav-link">
              About
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </div>

          <button
            className={`mobile-menu-btn ${mobileMenuOpen ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </div>
    </header>
  );
};
