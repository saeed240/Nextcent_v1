//external import
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

//internal import
import headImage from "../../images/header.png";
import "./styles.scss";

function Navbar({ formRef }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);

    if (id === "register" && formRef?.current) {
      formRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    scrollToSection(id);
  };

  const scrollToSection = (id) => {
    const sectionId = document.getElementById(id);
    if (sectionId) {
      const headerOffset = 50;
      const elementPosition =
        sectionId.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="header">
      <a href="/" aria-label="Nextcent">
        <div className="logo-items">
          <img src={headImage} alt="nav-logo" />
          <h2 className="head">Nextcent</h2>
        </div>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
      </button>

      <ul className={`navbar ${menuOpen ? "open" : ""}`} id="mobile-menu">
        <li>
          <a href="#home" onClick={(e) => handleClick(e, "home")}>
            Home
          </a>
        </li>

        <li>
          <a href="#features" onClick={(e) => handleClick(e, "features")}>
            Features
          </a>
        </li>

        <li>
          <a href="#community" onClick={(e) => handleClick(e, "community")}>
            Community
          </a>
        </li>

        <li>
          <a href="#blog" onClick={(e) => handleClick(e, "blog")}>
            Blog
          </a>
        </li>

        <li>
          <a href="#pricing" onClick={(e) => handleClick(e, "pricing")}>
            Pricing
          </a>
        </li>

        <li className="register">
          <a href="#register" onClick={(e) => handleClick(e, "register")}>
            Register Now{" "}
            <span>
              <FontAwesomeIcon icon={faArrowRight} />
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
}

export default Navbar;
