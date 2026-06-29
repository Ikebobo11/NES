import "../App.css";
import Logo from "../assets/Neze Logo.png";
import { Link } from "react-router-dom";
// import Contact from '../pages/Contact.jsx'
// import About from '../pages/About.jsx'

const Navbar = () => {
  return (
    <>
      <main className="header-main">
        <img style={{ width: "120px", height: "auto" }} src={Logo} alt="Neze" />
        <nav className="hide-link">
          <Link className="at1" to="/#work">
            WORK
          </Link>
          <Link className="at1" to="/#services">
            SERVICES
          </Link>
          <Link className="at1" to="/about">
            About
          </Link>
          <Link className="at1" to="/contact">
            Contact
          </Link>
        </nav>

        <Link className="hire" to="/#contact">
          HIRE ME
        </Link>

        <div className="allmenu">
          <i
            className="fa-solid fa-bars"
            id="menu"
            style={{ width: "80px" }}
            //   onClick={seeMenuNav}
          ></i>
          <i
            className="fa-solid fa-x"
            id="close"
            //   onClick={hideMenuNav}
          ></i>
        </div>
      </main>
    </>
  );
};

export default Navbar;
