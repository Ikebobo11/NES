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
        <Link to="/" onClick={closeMenu}>
          <img
            style={{ width: "120px", height: "auto", cursor: "pointer" }}
            src={Logo}
            alt="Neze"
          />
        </Link>
        <nav className="hide-link" >
          <div className="pel">
          <Link className="at1" to="/#work" onClick={closeMenu}>
            WORK
          </Link>
          <Link className="at1" to="/#services" onClick={closeMenu}>
            SERVICES
          </Link>
          <Link className="at1" to="/about" onClick={closeMenu}>
            ABOUT
          </Link>
          <Link className="at1" to="/contact" onClick={closeMenu}>
            CONTACT
          </Link>
          </div>
        </nav>

        <Link className="hire" to="/#contact" onClick={closeMenu}>
          HIRE ME
        </Link>

        <div className="allmenu" onClick={toggleMenu}>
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
          <Link className="mobile-link" to="/#work" onClick={closeMenu}>
            WORK
          </Link>
          <Link className="mobile-link" to="/#services" onClick={closeMenu}>
            SERVICES
          </Link>
          <Link className="mobile-link" to="/about" onClick={closeMenu}>
            About
          </Link>
          <Link className="mobile-link" to="/contact" onClick={closeMenu}>
            Contact
          </Link>
          <Link className="mobile-hire" to="/#contact" onClick={closeMenu}>
            HIRE ME
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
