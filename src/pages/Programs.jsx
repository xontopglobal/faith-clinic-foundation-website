import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";
import { programs } from "../data";

export default function Programs() {
  return <>
    <PageHero
      eyebrow="OUR PROGRAMMES"
      title="Practical support. Sustainable opportunity."
      text="Our programmes focus on education, community health and community development, alongside empowerment and inclusion."
      background="/gallery/education-empowerment-group.jpg"
    />
    <section className="section">
      <div className="container">
        <div className="cards two programme-cards">
          {programs.map((p) => <article className="card program-large" key={p.title}>
            <div className="big-icon" aria-hidden="true">{p.icon}</div>
            <h2>{p.title}</h2>
            <p>{p.text}</p>
            <Link className="text-link" to="/get-involved">Get involved <ArrowRight size={16}/></Link>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section soft">
      <div className="container">
        <div className="section-head">
          <div><span className="eyebrow">WAYS TO GIVE</span><h2>Support a cause close to your heart.</h2></div>
        </div>
        <p className="section-intro">Your generosity helps Faith Clinic Foundation reach children, families and communities with practical support. Choose an area below to make your contribution.</p>
        <div className="cards two donation-campaigns">
          <article className="card donation-campaign"><span className="eyebrow">01 · EDUCATION</span><h3>Education Empowerment</h3><p>Help us provide learning resources and educational support that give children better opportunities to learn and grow.</p><a className="btn btn-primary" href="https://pay.squadco.com/5WAEJD" target="_blank" rel="noreferrer">Support Education Empowerment</a></article>
          <article className="card donation-campaign"><span className="eyebrow">02 · SCHOLARSHIPS</span><h3>Scholarship Support</h3><p>Help deserving children continue their education through scholarship assistance and long-term educational support.</p><a className="btn btn-primary" href="https://pay.squadco.com/WGTYM8" target="_blank" rel="noreferrer">Support Scholarships</a></article>
          <article className="card donation-campaign"><span className="eyebrow">03 · SCHOOL ESSENTIALS</span><h3>Backpacks &amp; School Uniforms</h3><p>Help children receive essential school items such as backpacks, uniforms and learning materials.</p><a className="btn btn-primary" href="https://pay.squadco.com/QM3LB9" target="_blank" rel="noreferrer">Provide School Essentials</a></article>
          <article className="card donation-campaign"><span className="eyebrow">04 · COMMUNITY</span><h3>Community Development</h3><p>Support practical community initiatives designed to strengthen families and build sustainable local opportunities.</p><a className="btn btn-primary" href="https://pay.squadco.com/3SW9NE" target="_blank" rel="noreferrer">Support Community Development</a></article>
          <article className="card donation-campaign"><span className="eyebrow">05 · HEALTHCARE</span><h3>Healthcare Outreach</h3><p>Help extend access to community health awareness, screening and essential support for people who need it most.</p><a className="btn btn-primary" href="https://pay.squadco.com/JLZQ63" target="_blank" rel="noreferrer">Support Healthcare</a></article>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container split">
        <div><span className="eyebrow">EDUCATIONAL EMPOWERMENT</span><h2>Keeping children equipped for learning.</h2></div>
        <div><p>Our education initiatives have included school bags, writing materials, uniforms and other learning support for children in underserved communities.</p><p>We also support longer-term education pathways through scholarship and community partnerships.</p></div>
      </div>
    </section>

    <section className="section education-feature">
      <div className="container education-feature-inner">
        <div><span className="eyebrow">EDUCATION IS A PATHWAY TO POSSIBILITY</span><h2>Help children stay in school and pursue their potential.</h2><p>Support school materials, scholarships, teacher support and community educational outreach that help children and young people pursue opportunity.</p><Link className="btn btn-primary" to="/donate">Support education <ArrowRight size={17}/></Link></div>
        <img src="/work/amandugba/amandugba-4.jpg" alt="Children participating in Faith Clinic Foundation's school empowerment outreach" loading="lazy"/>
      </div>
    </section>
  </>;
}
