import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, HeartPulse, UsersRound, ShieldCheck } from "lucide-react";
import PageHero from "../components/PageHero";

export default function About() {
  return <>
    <PageHero
      eyebrow="ABOUT FAITH CLINIC FOUNDATION"
      title="Restoring hope, empowering communities, changing lives."
      text="Faith Clinic Foundation is a humanitarian and community-focused organisation working to support vulnerable children, families and underserved communities through education, healthcare, empowerment and practical community development."
      background="/gallery/education-empowerment-team.jpg"
    />

    <section className="section">
      <div className="container split">
        <div>
          <span className="eyebrow">WHO WE ARE</span>
          <h2>A mission shaped by compassion and service.</h2>
        </div>
        <div>
          <p className="lead">Faith Clinic Foundation was established from a desire to turn personal experiences of hardship into practical support for people facing vulnerability.</p>
          <p>Our work focuses on creating opportunities for children, families and communities through educational support, humanitarian assistance, healthcare-related outreach, skills development and community engagement.</p>
          <p>We believe sustainable change grows when people, communities, volunteers, donors and partners work together with dignity, responsibility and compassion.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/our-story">Read Our Story <ArrowRight size={17}/></Link>
            <Link className="btn btn-outline-dark" to="/transparency-governance">Transparency & Governance</Link>
          </div>
        </div>
      </div>
    </section>


    <section className="section rural-education-feature">
      <div className="container rural-education-grid">
        <div className="rural-education-copy">
          <span className="eyebrow">EDUCATION THAT REACHES EVERY CHILD</span>
          <h2>Empowering a Child Beyond a School Bag</h2>
          <p className="lead">A school bag can carry books, but it can also carry confidence, dignity, and the promise of a brighter future.</p>
          <p>Faith Clinic Foundation provides logistics support to ensure educational materials reach children directly, including those living in remote and underserved communities. Our volunteers travel long distances to distribute materials and organise educational empowerment programmes in schools and communities that are often forgotten.</p>
          <h3>Taking support where it is needed most</h3>
          <ul className="rural-education-list">
            <li>Reach hard-to-access villages and underserved communities.</li>
            <li>Deliver educational materials safely and directly to children.</li>
            <li>Organise school outreach and educational empowerment events.</li>
            <li>Engage teachers and parents in children’s learning.</li>
            <li>Identify children who need urgent educational support.</li>
          </ul>
          <h3>Building long-term hope for rural children</h3>
          <p>Educational empowerment must be a sustained mission, not a one-time event. We continue to advocate for scholarships for less privileged children, community partnerships, teacher support, volunteer programmes, sustainable educational development, and donations for school materials and feeding support.</p>
          <p>We invite donors, sponsors, volunteers, corporate organisations, community leaders, and international partners to join this work. More children still need school bags, books, uniforms, food support, and access to quality education.</p>
          <p className="rural-education-closing">When a child receives a backpack, writing materials, and encouragement, we help rebuild a future. One child empowered today can transform an entire community tomorrow.</p>
          <a className="btn btn-primary" href="https://pay.squadco.com/WGTYM8" target="_blank" rel="noopener noreferrer">Support children’s education <ArrowRight size={17}/></a>
        </div>
      </div>
    </section>
\n    <section className="section soft">
      <div className="container">
        <div className="section-head"><div><span className="eyebrow">OUR FOCUS</span><h2>People, opportunity and community.</h2></div></div>
        <div className="cards four">
          <article className="card"><div className="icon"><BookOpen/></div><h3>Education</h3><p>School materials, scholarships, educational empowerment and community learning support.</p></article>
          <article className="card"><div className="icon"><HeartPulse/></div><h3>Healthcare & Wellbeing</h3><p>Community health awareness, outreach and practical support that promote healthier families and communities.</p></article>
          <article className="card"><div className="icon"><UsersRound/></div><h3>Community Development</h3><p>Working with local people, schools and partners to identify needs and build sustainable community opportunities.</p></article>
          <article className="card"><div className="icon"><ShieldCheck/></div><h3>Empowerment & Inclusion</h3><p>Skills development, women and youth participation, gender equality and disability inclusion.</p></article>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container story-grid">
        <div className="story-copy">
          <span className="eyebrow">ISSUES THAT MATTER</span>
          <h2>Every child, every family and every community matters.</h2>
          <p>Our programmes are informed by the realities faced by underserved communities, including barriers to education, economic hardship, gender inequality, disability-related exclusion and limited access to essential support.</p>
          <p>We work with communities and local stakeholders to identify needs and deliver practical initiatives that promote opportunity, dignity and participation.</p>
          <Link className="text-link" to="/what-we-do">Explore what we do <ArrowRight size={16}/></Link>
        </div>
        <figure className="story-photo">
          <img src="/backgrounds/outreach-2.jpg" alt="Faith Clinic Foundation educational outreach with children" loading="lazy" />
          <figcaption>Educational empowerment and community engagement are central to the Foundation's mission.</figcaption>
        </figure>
      </div>
    </section>
  </>;
}
