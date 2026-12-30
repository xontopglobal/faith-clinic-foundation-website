import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, HeartHandshake, ChevronDown } from "lucide-react";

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
    ["/our-work", "Our Work"], ["/gallery", "Gallery"],
    ["/get-involved", "Get Involved"], ["/contact", "Contact"]
  ];
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Faith Clinic Foundation International</span>
          <span className="topbar-right">Serving communities in Nigeria <i/> <a href="mailto:faithcfoundation@gmail.com">faithcfoundation@gmail.com</a></span>
        </div>
      </div>
      <header className="navbar">
        <div className="container nav-inner">
          <Link to="/" className="brand" onClick={close} aria-label="Faith Clinic Foundation home">
            <img className="brand-logo" src="/gallery/fcf-logo.jpg" alt="Faith Clinic Foundation logo"/>
            <span><b>FAITH CLINIC</b><small>FOUNDATION INTERNATIONAL</small></span>
          </Link>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="primary-navigation">
            {open ? <X/> : <Menu/>}
          </button>
          <nav id="primary-navigation" className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
            {links.map(([to,label]) => (
              <NavLink key={to} to={to} end={to === "/"} onClick={close} className={({isActive}) => isActive ? "active" : ""}>{label}</NavLink>
            ))}
            <Link className="nav-donate" to="/donate" onClick={close}><HeartHandshake size={17}/> Donate</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
