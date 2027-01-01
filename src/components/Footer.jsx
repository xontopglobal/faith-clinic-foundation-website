import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-donation">
        <div className="container footer-donation-inner">
          <div><span className="eyebrow light">MAKE A DIFFERENCE</span><h3>Help create opportunities that can change lives.</h3><p>Stand with children, women, young people and underserved communities.</p></div>
          <a className="btn btn-primary" href="https://pay.squadco.com/WGTYM8" target="_blank" rel="noopener noreferrer">Support the mission <ArrowUpRight size={17}/></a>
        </div>
      </div>
      <div className="container footer-grid">
        <div className="footer-about">
          <Link to="/" className="brand footer-brand">
            <img className="brand-logo" src="/gallery/fcf-logo.jpg" alt="Faith Clinic Foundation logo"/>
            <span><b>FAITH CLINIC</b><small>FOUNDATION</small></span>
          </Link>
          <p>Serving communities through education, healthcare, empowerment, inclusion and practical community development.</p>
          <p className="footer-registration">Registered NGO · CAC/IT/No: 162293</p>
          <div className="socials">
            <a href="https://www.facebook.com/share/1D5cYFZqDC/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={18}/></a>
            <a href="https://www.instagram.com/faithclinicfoundation/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18}/></a>
            <a href="https://www.linkedin.com/company/faith-clinic-foundation/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href="https://www.tiktok.com/@faithclinic2" target="_blank" rel="noreferrer" aria-label="TikTok" className="tiktok-social">♪</a>
          </div>
        </div>
        <div className="footer-links-col"><h4>Explore</h4><Link to="/about">About the Foundation</Link><Link to="/our-story">The Founder’s Story</Link><Link to="/programs">Our Programmes</Link><Link to="/our-work">Our Work</Link><Link to="/education-project-report">2024–2025 Education Project Report</Link><Link to="/gallery">Impact Gallery</Link><Link to="/team">Our Team</Link><Link to="/our-partners">Our Partners & Teams</Link></div>
        <div className="footer-links-col"><h4>Take Part</h4><Link to="/get-involved">Volunteer with us</Link><Link to="/get-involved">Become a partner</Link><Link to="/donate">Make a donation</Link><Link to="/transparency-governance">Transparency & Governance</Link><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms-of-use">Terms of Use</Link><Link to="/data-deletion">Data Deletion</Link></div>
        <div className="footer-contact"><h4>Contact</h4><p><MapPin size={16}/> 200 Aba Owerri Road, Aba, Abia State, Nigeria</p><p><Mail size={16}/> <a href="mailto:faithcfoundation@gmail.com">faithcfoundation@gmail.com</a></p><p><Mail size={16}/> <a href="mailto:admin@faithclinicfoundation.com">admin@faithclinicfoundation.com</a></p><p><Phone size={16}/> <a href="tel:+2348115459455">+234 811 545 9455</a></p></div>
      </div>
      <div className="copyright"><div className="container copyright-inner"><span>© {new Date().getFullYear()} Faith Clinic Foundation. All rights reserved.</span><span>Compassion in action. Opportunity for all.</span></div></div>
    </footer>
  );
}
