import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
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
import PrivacyPolicy from "./pages/PrivacyPolicy";
import DataDeletion from "./pages/DataDeletion";
import WhatWeDo from "./pages/WhatWeDo";
import OurWork from "./pages/OurWork";
import Story from "./pages/Story";
import Transparency from "./pages/Transparency";

const SITE = "https://www.faithcfoundation.com";
const DESCRIPTION = "Faith Clinic Foundation is a Nigerian nonprofit supporting vulnerable children and underserved communities through education, scholarships, healthcare, women and youth empowerment, and community development.";
const PAGE_META = {
  "/": ["Faith Clinic Foundation | Restoring Hope, Building Futures", DESCRIPTION],
  "/about": ["About Faith Clinic Foundation | Our Mission and Values", "Learn about Faith Clinic Foundation, our mission, values and community-focused work supporting children and underserved communities in Nigeria."],
  "/our-story": ["Our Story | Faith Clinic Foundation", "Discover the story and purpose behind Faith Clinic Foundation and our commitment to education, opportunity and community support in Nigeria."],
  "/transparency-governance": ["Transparency and Governance | Faith Clinic Foundation", "Explore Faith Clinic Foundation's commitments to responsible stewardship, safeguarding, accountability and transparent community development."],
  "/programs": ["Our Programs | Education, Healthcare and Empowerment | FCF", "Explore programmes in education, scholarships, healthcare, women and youth empowerment, disability inclusion and community development."],
  "/what-we-do": ["What We Do | Faith Clinic Foundation", "See how Faith Clinic Foundation supports children, women, young people and underserved communities through education, healthcare, skills and inclusion."],
  "/our-work": ["Our Community Work and Impact | Faith Clinic Foundation", "Read about Faith Clinic Foundation's community outreach, school empowerment activities and practical support for children and families in Nigeria."],
  "/gallery": ["Photo Gallery | Faith Clinic Foundation Community Outreach", "View real photos from Faith Clinic Foundation's education programmes, school visits, community outreach and empowerment activities."],
  "/get-involved": ["Volunteer and Get Involved | Faith Clinic Foundation", "Volunteer, partner or contribute your skills to Faith Clinic Foundation's education and community development programmes."],
  "/donate": ["Donate to Support Children and Communities | Faith Clinic Foundation", "Support Faith Clinic Foundation's education, scholarship, healthcare and community development work for vulnerable children and underserved communities."],
  "/contact": ["Contact Faith Clinic Foundation | Nigeria", "Contact Faith Clinic Foundation for donations, volunteering, partnerships and programme enquiries."],
  "/team": ["Board and Leadership Team | Faith Clinic Foundation", "Meet the people and community teams serving with Faith Clinic Foundation across education, empowerment, healthcare and community development."],
  "/privacy-policy": ["Privacy Policy | Faith Clinic Foundation", "Read how Faith Clinic Foundation handles personal information and protects the privacy of website visitors."],
  "/data-deletion": ["Data Deletion Request | Faith Clinic Foundation", "Learn how to request deletion of personal data associated with your engagement with Faith Clinic Foundation."]
};

function setMeta(selector, attribute, key, content) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function PageSEO() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const [title, description] = PAGE_META[path] || [PAGE_META["/"][0], DESCRIPTION];
    const canonical = `${SITE}${path === "/" ? "/" : `${path}/`}`;
    document.title = title;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[name="robots"]', "name", "robots", "index, follow, max-image-preview:large");
    setMeta('meta[property="og:type"]', "property", "og:type", "website");
    setMeta('meta[property="og:site_name"]', "property", "og:site_name", "Faith Clinic Foundation");
    setMeta('meta[property="og:url"]', "property", "og:url", canonical);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:image"]', "property", "og:image", `${SITE}/backgrounds/home-child-bg-clean2.jpg`);
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", `${SITE}/backgrounds/home-child-bg-clean2.jpg`);
    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;
    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "NGO", "@id": `${SITE}/#organization`, name: "Faith Clinic Foundation", url: SITE, description: DESCRIPTION, areaServed: ["Nigeria", "Africa"], knowsAbout: ["Education", "Scholarships", "Healthcare", "Women empowerment", "Youth empowerment", "Community development", "Disability inclusion"] },
        { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Faith Clinic Foundation", publisher: { "@id": `${SITE}/#organization` } },
        { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: title, description, isPartOf: { "@id": `${SITE}/#website` }, about: { "@id": `${SITE}/#organization` } }
      ]
    };
    let jsonLd = document.getElementById("fcf-seo-schema");
    if (!jsonLd) {
      jsonLd = document.createElement("script");
      jsonLd.id = "fcf-seo-schema";
      jsonLd.type = "application/ld+json";
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify(schema);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="app">
      <PageSEO />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/data-deletion" element={<DataDeletion />} />
          <Route path="/about" element={<About />} />
          <Route path="/our-story" element={<Story />} />
          <Route path="/transparency-governance" element={<Transparency />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/our-work" element={<OurWork />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/team" element={<Team />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}