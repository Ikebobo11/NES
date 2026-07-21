import { useState } from "react";
import "../App.css";
import Logo from "../assets/Neze Logo.png";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <main className="header-main">
        <Link to="/" onClick={closeMenu} className="animate-fade-left init-hidden">
          <img
            style={{ width: "120px", height: "auto", cursor: "pointer" }}
            src={Logo}
            alt="Neze"
          />
        </Link>
        <nav className="hide-link" >
          <div className="pel">
          <Link className="at1 link-slide" to="/#work" onClick={closeMenu}>
            WORK
          </Link>
          <Link className="at1 link-slide" to="/#services" onClick={closeMenu}>
            SERVICES
          </Link>
          <Link className="at1 link-slide" to="/about" onClick={closeMenu}>
            ABOUT
          </Link>
          <Link className="at1 link-slide" to="/contact" onClick={closeMenu}>
            CONTACT
          </Link>
          </div>
        </nav>

        <Link className="hire btn-pulse" to="/#contact" onClick={closeMenu}>
          HIRE ME
        </Link>

        <div className="allmenu animate-fade-right init-hidden" onClick={toggleMenu}>
          {menuOpen ? (
          <FaTimes
              id="close"
              style={{ width: "30px", height: "30px", color: "#DEE5FF" }}
            />
          ) : (
            <FaBars
              id="menu"
              style={{ width: "30px", height: "30px", color: "#DEE5FF" }}
            />
          )}
        </div>
      </main>

      {/* Mobile Menu Panel */}
      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
        <nav className="mobile-nav">
          <Link className="mobile-link link-slide" to="/#work" onClick={closeMenu}>
            WORK
          </Link>
          <Link className="mobile-link link-slide" to="/#services" onClick={closeMenu}>
            SERVICES
          </Link>
          <Link className="mobile-link link-slide" to="/about" onClick={closeMenu}>
            About
          </Link>
          <Link className="mobile-link link-slide" to="/contact" onClick={closeMenu}>
            Contact
          </Link>
          <Link className="mobile-hire btn-pulse" to="/#contact" onClick={closeMenu}>
            HIRE ME
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Navbar;