import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Handshake, MapPin, GraduationCap, HeartHandshake, Stethoscope, UsersRound, Megaphone, Wallet, Heart } from "lucide-react";
import PageHero from "../components/PageHero";

const teams = [
  { icon: GraduationCap, title: "Education Empowerment Team", text: "Supports children and schools through learning materials, backpacks, scholarship support, school outreach, and educational awareness." },
  { icon: Heart, title: "Feeding & Humanitarian Support Team", text: "Coordinates food and welfare outreach for vulnerable children, families, widows, older people, and persons living with disabilities." },
  { icon: Stethoscope, title: "Healthcare & Community Support Team", text: "Promotes health awareness, community wellbeing, rural outreach, and practical support for vulnerable individuals and families." },
  { icon: UsersRound, title: "Volunteer & Community Engagement Team", text: "Mobilises volunteers and supports outreach participation, educational activities, event coordination, and community initiatives." },
  { icon: Megaphone, title: "Media & Communications Team", text: "Documents activities and shares the Foundation’s mission and impact through photography, public awareness, storytelling, and digital communications." },
  { icon: Handshake, title: "Partnership & Fundraising Team", text: "Builds relationships with donors, sponsors, organisations, and development partners; coordinates fundraising, sponsorship, grants, and donor engagement." }
];

export default function OurPartners() {
  return <>
    <PageHero eyebrow="OUR PEOPLE · PARTNERSHIPS · COMMUNITY" title="Working together to create lasting impact." text="Faith Clinic Foundation brings together leadership, programme teams, volunteers, community leaders, schools, donors, and development partners to support vulnerable people and strengthen communities." />
    <section className="section">
      <div className="container split">
        <div><span className="eyebrow">OUR SHARED MISSION</span><h2>Partnership makes community transformation possible.</h2></div>
        <div>
          <p className="lead">We welcome passionate individuals, volunteers, organisations, sponsors, and supporters who share our commitment to education, healthcare support, humanitarian service, and community development.</p>
          <p>Our teams work with local people to identify needs, coordinate outreach, support children and families, and build relationships that can sustain progress.</p>
          <Link className="btn btn-primary" to="/get-involved">Partner or volunteer <ArrowRight size={17}/></Link>
        </div>
      </div>
    </section>
    <section className="section soft">
      <div className="container">
        <div className="section-head"><div><span className="eyebrow">OUR BRANCHES</span><h2>Community work across Abia and Imo States</h2></div><p>Our state branches coordinate local programmes and community engagement.</p></div>
        <div className="cards two branch-cards">
          <article className="card branch-card">
            <img className="branch-photo" src="/team/team-outreach-2.jpg" alt="Faith Clinic Foundation volunteers serving in Imo State" loading="lazy" />
            <div className="icon"><MapPin size={25}/></div><span className="eyebrow">IMO STATE BRANCH</span><h3>Supporting rural communities</h3>
            <p>The Imo State branch focuses on humanitarian support, feeding programmes, educational outreach, and assistance for rural families.</p>
            <h4>Focus areas</h4><ul><li>Feeding and welfare outreach</li><li>Educational support initiatives</li><li>Rural community development</li><li>Support for vulnerable children and families</li><li>Volunteer and community engagement</li></ul>
            <p><strong>Communities reached:</strong> Isu Local Government Area, Amadugba Community, and rural communities across Imo State.</p>
            <p><strong>Notable activity:</strong> Educational empowerment at Community Primary School, Amadugba, alongside community feeding and humanitarian support.</p>
          </article>
          <article className="card branch-card">
            <img className="branch-photo" src="/team/team-outreach-1.jpg" alt="Faith Clinic Foundation team members in Abia State" loading="lazy" />
            <div className="icon"><MapPin size={25}/></div><span className="eyebrow">ABIA STATE BRANCH</span><h3>Strengthening local support</h3>
            <p>The Abia State branch coordinates educational empowerment, feeding outreach, healthcare support, and community development.</p>
            <h4>Focus areas</h4><ul><li>Educational empowerment and scholarship support</li><li>School outreach and learning materials</li><li>Feeding and humanitarian assistance</li><li>Volunteer mobilisation and youth engagement</li><li>Community health and welfare support</li></ul>
            <p><strong>Communities reached:</strong> Aba, Obingwa Local Government Area, Umuahia North, Ofeme Community, and other underserved communities across Abia State.</p>
            <p><strong>Notable activities:</strong> Educational outreach at United Evangelical Nursery and Primary School, Umuchichi Aba, and community empowerment in Ofeme and surrounding communities.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="container">
        <div className="section-head"><div><span className="eyebrow">OUR PROGRAMME TEAMS</span><h2>People and teams behind the work</h2></div></div>
        <div className="cards three">
          {teams.map(({icon:Icon,title,text},index)=><article className="card programme-team-card" key={title}>
            <img src={["/team/team-board-member-1.jpg","/team/team-board-member-2.jpg","/team/team-board-member-3.jpg","/team/team-outreach-1.jpg","/team/team-outreach-2.jpg","/team/team-team-member-1.jpg"][index]} alt={title+" at Faith Clinic Foundation"} loading="lazy" />
            <div className="icon"><Icon size={25}/></div><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div>
    </section>
    <section className="section soft">
      <div className="container split">
        <div><span className="eyebrow">GOVERNANCE & LEADERSHIP</span><h2>Clear responsibilities. Shared accountability.</h2></div>
        <div>
          <div className="leadership-photo-grid">
            <figure className="team-card"><img src="/team/team-board-member-4.jpg" alt="Faith Clinic Foundation board leadership" loading="lazy"/><figcaption><strong>Board of Trustees</strong><span>Governance, policy direction and oversight</span></figcaption></figure>
            <figure className="team-card"><img src="/team/team-team-member-1.jpg" alt="Faith Clinic Foundation team representative" loading="lazy"/><figcaption><strong>Executive and Partnership Team</strong><span>Programme leadership and community coordination</span></figcaption></figure>
          </div>
          <h3>Board of Trustees</h3><p>The Board provides governance, policy direction, strategic guidance, and oversight. Its responsibilities include monitoring organisational growth and impact, supporting sustainability, and promoting ethical and transparent operations.</p>
          <h3>Executive Team</h3><p>The Executive Team provides strategic leadership and oversees day-to-day operations, programme planning, supervision, partnership relations, accountability, and community outreach coordination.</p>
          <p>The Abia and Imo State branches work together under the leadership of the Foundation’s founder, Sunday Israel, in collaboration with volunteers, community leaders, schools, teachers, donors, and development partners.</p>
          <Link className="text-link" to="/team">Meet our team <ArrowRight size={17}/></Link>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="container narrow center">
        <span className="eyebrow">JOIN US</span><h2>There is a role for you in this mission.</h2>
        <p>You can contribute through volunteering, educational materials, sponsorship, financial support, professional skills, community advocacy, or a strategic organisational partnership.</p>
        <div className="hero-actions" style={{justifyContent:"center"}}><Link className="btn btn-primary" to="/get-involved">Become a partner <ArrowRight size={17}/></Link><Link className="btn btn-outline-dark" to="/donate">Support our work</Link></div>
      </div>
    </section>
  </>;
}
