import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, HeartHandshake } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === "Escape") close(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const links = [
    ["/", "Home"], ["/about", "About"], ["/programs", "Programmes"],
    ["/our-work", "Our Work"], ["/education-project-report", "Project Report"], ["/gallery", "Gallery"],
    ["/our-partners", "Our Partners"], ["/get-involved", "Get Involved"], ["/contact", "Contact"]
  ];
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="navbar">
        <div className="container nav-inner">
          <Link to="/" className="brand" onClick={close} aria-label="Faith Clinic Foundation home">
            <img className="brand-logo" src="/gallery/fcf-logo.jpg" alt="Faith Clinic Foundation logo"/>
            <span><b>FAITH CLINIC</b><small>FOUNDATION</small></span>
          </Link>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="primary-navigation">
            {open ? <X/> : <Menu/>}
          </button>
          <nav id="primary-navigation" className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
            {links.map(([to,label]) => (
              <NavLink key={to} to={to} end={to === "/"} onClick={close} className={({isActive}) => isActive ? "active" : ""}>{label}</NavLink>
            ))}
            <a className="nav-donate" href="https://pay.squadco.com/WGTYM8" target="_blank" rel="noopener noreferrer" onClick={close}><HeartHandshake size={17}/> Donate</a>
          </nav>
        </div>
      </header>
    </>
  );
}
