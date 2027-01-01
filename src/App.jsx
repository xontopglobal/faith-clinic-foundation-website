import React from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import Gallery from "./pages/Gallery";
import GetInvolved from "./pages/GetInvolved";
import Donate from "./pages/Donate";
import Contact from "./pages/Contact";
import Team from "./pages/Team";
import OurPartners from "./pages/OurPartners";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import DataDeletion from "./pages/DataDeletion";
import WhatWeDo from "./pages/WhatWeDo";
import OurWork from "./pages/OurWork";
import Story from "./pages/Story";
import Transparency from "./pages/Transparency";
import EducationProjectReport from "./pages/EducationProjectReport";
import ImpactStory from "./pages/ImpactStory";
import SustainableEducation from "./pages/SustainableEducation";
import BecheveProject from "./pages/BecheveProject";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-use" element={<TermsOfUse />} />
          <Route path="/data-deletion" element={<DataDeletion />} />
          <Route path="/about" element={<About />} />
          <Route path="/our-story" element={<Story />} />
          <Route path="/transparency-governance" element={<Transparency />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/our-work" element={<OurWork />} />
          <Route path="/education-project-report" element={<EducationProjectReport />} />
          <Route path="/impact-story" element={<ImpactStory />} />
          <Route path="/sustainable-education" element={<SustainableEducation />} />
          <Route path="/becheve" element={<BecheveProject />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/team" element={<Navigate to="/our-partners" replace />} />
          <Route path="/our-partners" element={<OurPartners />} />
          <Route path="*" element={<section className="page-hero"><div className="container narrow"><span className="eyebrow">PAGE NOT FOUND</span><h1>We could not find that page.</h1><p>The link may have changed, or the page may no longer be available.</p><Link className="btn btn-primary" to="/">Return to the homepage</Link></div></section>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
