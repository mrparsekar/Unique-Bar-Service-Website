import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "../../styles/layout.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { to: "/", label: "Home", hash: "#home" },
    { to: "/#our-story", label: "Our Story", hash: "#our-story" },
    { to: "/#gallery", label: "Gallery", hash: "#gallery" },
    { to: "/#contact", label: "Contact", hash: "#contact" },
  ];

  const handleNavClick = (e, link) => {
    if (location.pathname === "/" && link.hash) {
      e.preventDefault();
      const element = document.querySelector(link.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar__container">
        <Link to="/" className="navbar__logo">
          <img src="/uniquebarservcelogo.jpg" alt="Unique Bar Service" className="navbar__logo-img" />
          <span className="navbar__logo-text">Unique Bar Service</span>
        </Link>          {/* Desktop Navigation */}
          <div className="navbar__nav">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`navbar__link ${location.pathname === link.to ? "active" : ""}`}
                onClick={(e) => handleNavClick(e, link)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/admin/login"
              className="navbar__link navbar__link--admin"
              title="Admin Login"
            >
              🔐 Admin
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`hamburger ${isOpen ? "open" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span className="hamburger__line"></span>
            <span className="hamburger__line"></span>
            <span className="hamburger__line"></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`navbar__mobile-menu ${isOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`navbar__mobile-link ${location.pathname === link.to ? "active" : ""}`}
            onClick={(e) => {
              handleNavClick(e, link);
              setIsOpen(false);
            }}
          >
            {link.label}
          </Link>
        ))}
        <Link
          to="/admin/login"
          className="navbar__mobile-link navbar__mobile-link--admin"
          onClick={() => setIsOpen(false)}
        >
          🔐 Admin Login
        </Link>
      </div>

      {/* Mobile Overlay */}
      <div
        className={`navbar__overlay ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(false)}
      ></div>
    </>
  );
}
