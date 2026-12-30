import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, BookOpen, HeartPulse, UsersRound, HandHeart,
  Accessibility, GraduationCap, ShieldCheck
} from "lucide-react";
import { programs } from "../data";

const fieldStories = [
  {
    image: "/work/umuchichi/umuchichi-6.jpg",
    alt: "Faith Clinic Foundation team supporting pupils during an education outreach",
    label: "EDUCATION OUTREACH",
    title: "Taking learning support into communities",
    text: "Our school outreach work brings children, educators, community leaders and volunteers together around practical learning support."
  },
  {
    image: "/work/amandugba/amandugba-9.jpg",
    alt: "A pupil receiving a school backpack through Faith Clinic Foundation",
    label: "SCHOOL ESSENTIALS",
    title: "Giving children the tools to learn",
    text: "Backpacks, writing materials and other school essentials can help remove everyday barriers that keep children from learning."
  },
  {
    image: "/work/inclusion/disability-inclusion-outreach.jpg",
    alt: "Faith Clinic Foundation disability inclusion and community support programme",
    label: "INCLUSION",
    title: "Building communities where everyone belongs",
    text: "We promote dignity, participation and practical support for people facing disability-related and other forms of exclusion."
  }
];

const pillars = [
  { icon: GraduationCap, title: "Education support", text: "Scholarships, school materials, uniforms, backpacks and learning opportunities." },
  { icon: HeartPulse, title: "Healthcare support", text: "Community health awareness, screening and practical support for wellbeing." },
  { icon: Accessibility, title: "Disability inclusion", text: "Advancing dignity, access and participation for people with disabilities." },
  { icon: UsersRound, title: "Women & youth empowerment", text: "Skills development, entrepreneurship and pathways to economic opportunity." }
];

export default function Home() {
  return (
    <>
      <section className="hero hero-home">
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="eyebrow light hero-kicker">FAITH CLINIC FOUNDATION INTERNATIONAL</span>
          <h1>Helping communities thrive. <em>Changing lives.</em></h1>
          <p>We work alongside underserved communities in Nigeria to expand access to education, healthcare, inclusion and opportunities for women and young people.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/donate">Support our mission <ArrowRight size={18}/></Link>
            <Link className="btn btn-outline-light" to="/our-work">See our work</Link>
          </div>
          <div className="hero-trust">
            <span><ShieldCheck size={17}/> Community-centred programmes</span>
            <span><HandHeart size={17}/> Built on compassion and partnership</span>
          </div>
        </div>
        <div className="hero-side-note"><strong>Hope in action</strong><span>Education • Health • Empowerment • Inclusion</span></div>
      </section>

      <section className="welcome-band">
        <div className="container welcome-inner">
          <div><span className="eyebrow">OUR PURPOSE</span><h2>Opportunity should not depend on circumstance.</h2></div>
          <p>Faith Clinic Foundation is a nonprofit organisation committed to helping children, women, young people and vulnerable families access practical support and build brighter futures.</p>
          <Link className="text-link" to="/about">Discover the Foundation <ArrowRight size={17}/></Link>
        </div>
      </section>

      <section className="section focus-section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">WHAT WE DO</span><h2>Four connected areas of impact.</h2></div>
            <p>We listen to community needs and work with partners to deliver support that makes a meaningful difference.</p>
          </div>
          <div className="cards four focus-cards">
            {pillars.map(({icon:Icon,title,text}) => (
              <article className="card focus-card" key={title}>
                <div className="icon"><Icon size={25}/></div>
                <h3>{title}</h3><p>{text}</p>
                <Link className="card-arrow" to="/programs" aria-label={`Learn about ${title}`}><ArrowRight size={18}/></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section story-section">
        <div className="container story-home-grid">
          <div className="story-home-photo">
            <img src="/backgrounds/outreach-2.jpg" alt="Faith Clinic Foundation team engaging with children during community education outreach" loading="lazy"/>
            <div className="photo-tag"><span>FAITH CLINIC FOUNDATION</span><strong>Serving with compassion</strong></div>
          </div>
          <div className="story-home-copy">
            <span className="eyebrow">WHY WE EXIST</span>
            <h2>Every child deserves a chance to learn, grow and dream.</h2>
            <p className="lead">We believe that small, practical acts of support can open the door to lasting opportunity.</p>
            <p>From education outreach and school essentials to community health, disability inclusion and livelihood support, our work is grounded in dignity, partnership and service.</p>
            <ul className="check-list">
              <li><BookOpen size={18}/> Supporting children’s access to education</li>
              <li><HeartPulse size={18}/> Promoting healthier communities</li>
              <li><UsersRound size={18}/> Expanding opportunity and participation</li>
            </ul>
            <Link className="btn btn-dark" to="/our-story">Read our story <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>

      <section className="section field-section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">FROM THE FIELD</span><h2>Real work. Real communities.</h2></div>
            <Link className="text-link" to="/gallery">Explore the gallery <ArrowRight size={17}/></Link>
          </div>
          <div className="cards three field-cards">
            {fieldStories.map((story) => (
              <article className="card field-card" key={story.title}>
                <div className="field-image"><img src={story.image} alt={story.alt} loading="lazy"/></div>
                <div className="field-copy"><span className="eyebrow">{story.label}</span><h3>{story.title}</h3><p>{story.text}</p><Link className="text-link" to="/our-work">Explore our work <ArrowRight size={16}/></Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container programme-cta">
          <div>
            <span className="eyebrow">OUR PROGRAMMES</span>
            <h2>Working together for stronger communities.</h2>
            <p>Our programmes bring education, healthcare, empowerment, humanitarian support and inclusion together in one community-focused mission.</p>
            <Link className="btn btn-primary" to="/programs">Explore all programmes <ArrowRight size={17}/></Link>
          </div>
          <div className="programme-list">
            {programs.slice(0,4).map((program,index) => <div className="programme-list-item" key={program.title}><span>0{index+1}</span><div><strong>{program.title}</strong><p>{program.text}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="cta cta-home">
        <div className="container cta-inner">
          <div><span className="eyebrow light">BE PART OF THE CHANGE</span><h2>Your support can help create a brighter future.</h2><p>Give, volunteer, partner with us or help share the mission.</p></div>
          <div className="hero-actions"><Link className="btn btn-primary" to="/donate">Make a donation <ArrowRight size={17}/></Link><Link className="btn btn-outline-light" to="/get-involved">Get involved</Link></div>
        </div>
      </section>
    </>
  );
}
