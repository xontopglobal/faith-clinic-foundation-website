import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Download, BookOpen, GraduationCap, MapPin, UsersRound, HeartHandshake, PackageCheck } from "lucide-react";
import PageHero from "../components/PageHero";

const outcomes = [
  ["500", "Pupils empowered", "Total across both schools"],
  ["300", "Pupils supported at Amadugba", "Imo State"],
  ["200", "Pupils supported at Ofeme", "Abia State"],
  ["2", "Rural communities reached", "Imo and Abia"]
];

const activities = [
  { title: "Educational materials", text: "Exercise books, pens, pencils, school supplies and learning support materials were distributed to pupils free of charge.", icon: PackageCheck },
  { title: "Student motivation and mentorship", text: "Volunteers encouraged pupils through inspirational talks, educational encouragement and mentorship interactions.", icon: GraduationCap },
  { title: "Community engagement", text: "The Foundation engaged parents, teachers and community leaders to strengthen local support for children's education.", icon: UsersRound }
];

export default function EducationProjectReport() {
  return <>
    <PageHero
      eyebrow="OUR IMPACT · 2024–2025"
      title="Education empowerment project report"
      text="Transforming rural communities through education. A record of Faith Clinic Foundation's school outreach, learning support and community engagement in Imo and Abia States."
      background="/work/amandugba/amandugba-4.jpg"
    />

    <section className="section report-download-strip">
      <div className="container report-download-inner">
        <div><span className="eyebrow">OFFICIAL PROJECT REPORT</span><h2>Keep a copy of our 2024–2025 education impact report.</h2><p>Download or save a PDF copy for your records and sharing with partners.</p></div>
        <button className="btn btn-primary" type="button" onClick={() => window.print()}><Download size={17}/> Download report (PDF)</button>
      </div>
    </section>

    <section className="section report-intro">
      <div className="container report-intro-grid">
        <div>
          <span className="eyebrow">PROJECT OVERVIEW</span>
          <h2>Helping children learn, grow and believe in their future.</h2>
          <p className="lead">Between 2024 and 2025, Faith Clinic Foundation carried out educational empowerment outreaches in underserved rural communities in Imo State and Abia State.</p>
          <p>The initiative supported children in public primary schools with essential educational materials, mentorship and community engagement designed to improve access to learning and reduce barriers created by poverty.</p>
        </div>
        <figure className="report-photo">
          <img src="/work/amandugba/amandugba-9.jpg" alt="A pupil receives a Faith Clinic Foundation school backpack during the Amandugba education outreach" loading="lazy"/>
          <figcaption>Amandugba Community Primary School outreach · Imo State</figcaption>
        </figure>
      </div>
    </section>

    <section className="section soft report-impact">
      <div className="container">
        <div className="section-head"><div><span className="eyebrow">REPORTED PROJECT REACH</span><h2>Education support across two communities.</h2></div><p>Project-wide reach and the two school-level beneficiary figures itemised in the report.</p></div>
        <div className="report-stat-grid">
          {outcomes.map(([number,label,detail])=><article className="report-stat" key={label}><strong>{number}</strong><span>{label}</span><small>{detail}</small></article>)}
        </div>
        <p className="report-data-note"><strong>Beneficiary breakdown:</strong> The Foundation reports a total of 500 pupils empowered through the 2024–2025 education empowerment project: 300 pupils at Amadugba Community Primary School in Imo State and 200 pupils at Umuezeama Ude-Alaike Ofeme Community Primary School in Abia State. The two school-level figures add up to the overall project total of 500 pupils.</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head"><div><span className="eyebrow">PROJECT LOCATIONS</span><h2>Working with local schools and communities.</h2></div></div>
        <div className="report-location-grid">
          <article className="report-location-card">
            <img src="/work/amandugba/amandugba-4.jpg" alt="Children and community members at Amadugba Community Primary School" loading="lazy"/>
            <div><span className="eyebrow">IMO STATE</span><h3>Amadugba Community Primary School</h3><p><MapPin size={16}/> Isu Local Government Area, Imo State</p><strong>300 pupils supported</strong></div>
          </article>
          <article className="report-location-card">
            <img src="/work/ofeme/ofeme-3.jpg" alt="Pupils receiving educational support at Ofeme Community Primary School" loading="lazy"/>
            <div><span className="eyebrow">ABIA STATE</span><h3>Umuezeama Ude-Alaike Ofeme Community Primary School</h3><p><MapPin size={16}/> Umuahia North Local Government Area, Abia State</p><strong>200 pupils supported</strong></div>
          </article>
        </div>
      </div>
    </section>

    <section className="section soft">
      <div className="container">
        <div className="section-head"><div><span className="eyebrow">WHAT THE PROJECT DELIVERED</span><h2>Practical support beyond the classroom.</h2></div></div>
        <div className="report-activity-grid">
          {activities.map(({title,text,icon:Icon})=><article className="report-activity" key={title}><span><Icon size={23}/></span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container report-story-grid">
        <figure className="report-photo report-photo-tall"><img src="/work/ofeme/ofeme-4.jpg" alt="School pupils with backpacks during the Ofeme educational empowerment outreach" loading="lazy"/><figcaption>Learning materials and school support for pupils at Ofeme</figcaption></figure>
        <div><span className="eyebrow">IMPACT AND LEARNING</span><h2>Removing barriers. Encouraging possibility.</h2><p>The report records increased enthusiasm toward learning, improved classroom participation and better access to learning materials. It also describes reduced financial pressure on families and stronger trust between the Foundation and beneficiary communities.</p><p>Challenges remain, including insufficient classroom infrastructure, limited teaching resources, poverty-related attendance barriers and restricted access to education funding. These findings reinforce the need for sustained support.</p><h3>Looking ahead</h3><ul className="report-list"><li>Expand outreach to more rural schools.</li><li>Strengthen scholarship and digital learning support.</li><li>Support school infrastructure and teachers.</li><li>Continue annual educational empowerment programmes.</li></ul></div>
      </div>
    </section>

    <section className="report-cta"><div className="container"><div><span className="eyebrow light">HELP THE WORK CONTINUE</span><h2>Partner with us to keep more children learning.</h2><p>Join donors, volunteers and community partners supporting education and opportunity.</p></div><div className="hero-actions"><Link className="btn btn-primary" to="/donate">Support education <ArrowRight size={17}/></Link><Link className="btn btn-outline-light" to="/get-involved">Get involved</Link></div></div></section>
  </>;
}
