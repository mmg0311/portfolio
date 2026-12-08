import React, { useEffect, useState } from "react";
import Logo from "../../assets/images/logo.svg";
import { Link } from "react-scroll";

const navItems = [
  ["home", "fas fa-home", "Home"],
  ["about", "fas fa-user", "About"],
  ["skills", "fas fa-heart", "Skills"],
  ["experience", "fas fa-graduation-cap", "Experience"],
  ["projects", "fas fa-cogs", "Project"],
  ["contact", "fas fa-address-card", "Contact"],
];

const Sidebar = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const updateActiveSection = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 8;
      if (atBottom) {
        setActiveSection("contact");
        return;
      }

      const current = navItems.reduce((active, [id]) => {
        const section = document.getElementById(id);
        return section && section.offsetTop <= window.scrollY + 160 ? id : active;
      }, "home");
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <div className="sidebar">
      <div className="sidebar__contents">
        <center>
          <img src={Logo} alt="Mohak Gadge logo" />
          <h3>
            MOHAK <span>GADGE</span>
          </h3>
        </center>
        <div className="sidebar__links">
          {navItems.map(([id, icon, label]) => (
            <Link
              key={id}
              to={id}
              smooth="easeInOutCubic"
              duration={100}
              offset={id === "contact" ? 0 : 0}
              className={activeSection === id ? "active" : ""}
            >
              <i className={icon} aria-hidden="true"></i> {label}
            </Link>
          ))}
        </div>
      </div>
      <div className="sidebar__contact">
        <a href="https://www.linkedin.com/in/mohakgadge/" target="_blank" rel="noreferrer" data-tip="LinkedIn Profile">
          <i className="fab fa-linkedin-in fa-lg" aria-hidden="true"></i>
        </a>
        <a href="mailto:mohakgadge@gmail.com" data-tip="Email ID">
          <i className="fas fa-envelope fa-lg" aria-hidden="true"></i>
        </a>
        <a href="tel:+917798750281" data-tip="Whatsapp Number">
          <i className="fab fa-whatsapp fa-lg" aria-hidden="true"></i>
        </a>
        <a href="https://www.instagram.com/mohakgadge/" target="_blank" rel="noreferrer" data-tip="Instagram Profile">
          <i className="fab fa-instagram fa-lg" aria-hidden="true"></i>
        </a>
        <a href="https://www.facebook.com/mohak.gadge" target="_blank" rel="noreferrer" data-tip="Facebook Profile">
          <i className="fab fa-facebook fa-lg" aria-hidden="true"></i>
        </a>
      </div>
    </div>
  );
};

export default Sidebar;
