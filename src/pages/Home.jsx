import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, BookOpen, HeartPulse, UsersRound, HandHeart, GraduationCap, Stethoscope } from "lucide-react";
import FaithPartnersCircle from "../components/FaithPartnersCircle";

const pillars = [
  { icon: GraduationCap, title: "Education for every child", text: "Scholarships, schoolbags, learning materials and support that help children stay in school." },
  { icon: HeartPulse, title: "Healthier communities", text: "Health awareness, community screening and practical support for family wellbeing." },
  { icon: UsersRound, title: "Stronger communities", text: "Working with local people to respond to needs and build lasting community solutions." },
  { icon: HandHeart, title: "Empowerment & inclusion", text: "Skills, entrepreneurship and inclusive opportunities for women, youth and people with disabilities." }
];
const stories = [
  { image: "/gallery/education-empowerment-group.jpg", title: "Equipping children for school", tag: "EDUCATION", text: "Schoolbags and learning essentials help children approach each school day with confidence." },
  { image: "/gallery/education-empowerment-team.jpg", title: "Working with local communities", tag: "COMMUNITY DEVELOPMENT", text: "We work alongside families, educators and community leaders to identify needs and support progress." },
  { image: "/work/inclusion/disability-inclusion-outreach.jpg", title: "Dignity, access and inclusion", tag: "INCLUSION", text: "We believe every person deserves the opportunity to participate and thrive." }
];

export default function Home() {
  const storyTrack = useRef(null);
  const slideStories = (direction) => storyTrack.current?.scrollBy({ left: direction * Math.max(320, storyTrack.current.clientWidth * 0.78), behavior: "smooth" });
  return <>
    <section className="hero hero-home">
      <div className="container hero-content">
        <span className="eyebrow light hero-kicker">FAITH CLINIC FOUNDATION</span>
        <h1>Help A Child! <em>Build A Dream</em></h1>
        <p className="hero-subtitle">Restoring Hope, Empowering Communities, Changing Lives</p>
        <p>Faith Clinic Foundation is a registered nonprofit organization dedicated to supporting vulnerable children, families, and communities through education, healthcare, skill acquisition, and humanitarian assistance. Together, we can create lasting change and ensure that no child is left behind because of poverty.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/donate">Support our mission <ArrowRight size={18}/></Link>
          <Link className="btn btn-outline-light" to="#impact-success-story">Read our impact story</Link>
        </div>
      </div>
      <div className="hero-photo"><img src="/gallery/back-to-school-1.jpg" alt="Faith Clinic Foundation supporting a student with a school backpack" fetchPriority="high" /></div>
    </section>

    <section className="welcome-band">
      <div className="container welcome-inner">
        <div><span className="eyebrow">OUR PURPOSE</span><h2>Opportunity should never be out of reach.</h2></div>
        <p>Faith Clinic Foundation is a nonprofit organisation committed to supporting children, families and underserved communities through practical programmes that protect dignity and create opportunity.</p>
        <Link className="text-link" to="/about">Discover our foundation <ArrowRight size={17}/></Link>
      </div>
    </section>

    <section className="section impact-story-section" id="impact-success-story">
      <div className="container">
        <div className="impact-story-heading">
          <span className="eyebrow">OUR IMPACT</span>
          <h2>The Impacts and Success Story</h2>
          <p className="impact-story-subtitle">Transforming Lives Beyond the Classroom</p>
        </div>
        <div className="impact-story-layout">
          <figure className="impact-story-photo">
            <img src="/gallery/back-to-school-2.jpg" alt="Faith Clinic Foundation team supporting a child with a school backpack during a community education outreach" loading="lazy"/>
            <figcaption>Education outreach — helping children return to learning with confidence.</figcaption>
          </figure>
          <div className="impact-story-copy">
            <p>Faith Clinic Foundation was established during the challenging period of the COVID-19 pandemic with a clear mission: to ensure that vulnerable children and families across Nigeria have access to basic necessities such as education, healthcare, food, and empowerment opportunities. Since its official registration in 2021, the foundation has continued to grow steadily under the guidance of its Board of Trustees and through the support of volunteers, donors, and community partners.</p>
            <p>Over the years, the foundation has made meaningful impact in underserved communities, particularly in rural and low-income areas where access to education and basic welfare is limited. One of the most remarkable outcomes of its outreach programs has been the visible improvement in school enrollment and community awareness about the importance of education.</p>
            <p>During a recent school outreach visit to Amandugba community, the foundation witnessed a significant transformation. Following engagement with school authorities, teachers, and parents, there was a noticeable increase in student enrollment. Many parents who previously could not afford school fees were encouraged and supported to register their children back into school. The headmistress of the school also confirmed improved attendance and expressed appreciation for the foundation’s intervention, while also appealing for continued support through follow-up visits.</p>
            <p>In another community engagement, Faith Clinic Foundation identified a critical challenge where some children were engaged in street hawking during school hours due to extreme poverty. Through sensitization and community advocacy, several parents made the decision to withdraw their children from street trading and re-enroll them in school. This shift has helped restore hope to families and reinforced the foundation’s commitment to protecting the rights of every child to education.</p>
            <p>Beyond education, the foundation continues to support vulnerable households with basic welfare interventions, skill development awareness, and healthcare sensitization. However, the needs remain far greater than current resources, and continued support from donors and partners is essential to expand the reach and sustainability of these programs.</p>
            <p>Despite challenges, including limited funding, the impact so far has been encouraging. Communities are responding positively, children are returning to school, and families are beginning to see a better future for their children.</p>
            <p>Faith Clinic Foundation remains committed to its vision of building a society where every child has access to education, healthcare, and the opportunity to become relevant and productive in their community.</p>
            <p className="impact-story-closing">The journey continues—and with greater partnership and support, even more lives will be transformed.</p>
            <Link className="btn btn-primary" to="/donate">Support this work <ArrowRight size={17}/></Link>
          </div>
        </div>
      </div>
    </section>

    <section className="section focus-section">
      <div className="container">
        <div className="section-head"><div><span className="eyebrow">OUR CORE AREAS</span><h2>Four pillars. One community mission.</h2></div><p>We focus on practical, people-centred action that can make a lasting difference.</p></div>
        <div className="cards four focus-cards">
          {pillars.map(({icon:Icon,title,text}) => <article className="card focus-card" key={title}><div className="icon"><Icon size={25}/></div><h3>{title}</h3><p>{text}</p><Link className="card-arrow" to="/programs" aria-label={`Learn about ${title}`}><ArrowRight size={18}/></Link></article>)}
        </div>
      </div>
    </section>

    <section className="section story-section">
      <div className="container story-home-grid">
        <div className="story-home-photo"><img src="/gallery/education-empowerment-group.jpg" alt="Children and community members participating in an education support programme" loading="lazy"/><div className="photo-tag"><span>EDUCATION SUPPORT</span><strong>Helping children move forward</strong></div></div>
        <div className="story-home-copy"><span className="eyebrow">WHY WE EXIST</span><h2>Small acts of support can change the direction of a life.</h2><p className="lead">A schoolbag, a scholarship, access to care or a new skill can create possibilities that last for years.</p><p>Our work is rooted in compassion, partnership and the belief that communities thrive when people have access to the support and opportunities they need.</p><ul className="check-list"><li><BookOpen size={18}/> Helping children access education</li><li><Stethoscope size={18}/> Supporting healthier communities</li><li><UsersRound size={18}/> Strengthening families and local opportunity</li></ul><Link className="btn btn-dark" to="/about">Learn about our mission <ArrowRight size={17}/></Link></div>
      </div>
    </section>

    <section className="section field-section">
      <div className="container"><div className="section-head"><div><span className="eyebrow">OUR WORK IN ACTION</span><h2>People. Progress. Possibility.</h2></div><Link className="text-link" to="/gallery">View our gallery <ArrowRight size={17}/></Link></div>
        <div className="field-carousel-shell">
          <div className="field-carousel-controls" aria-label="Story slider controls">
            <button type="button" onClick={() => slideStories(-1)} aria-label="Previous stories"><ChevronLeft size={20}/></button>
            <button type="button" onClick={() => slideStories(1)} aria-label="Next stories"><ChevronRight size={20}/></button>
          </div>
          <div className="field-carousel-track" ref={storyTrack} tabIndex={0} aria-label="Featured foundation stories">
            {stories.map(s=><article className="card field-card" key={s.title}><div className="field-image"><img src={s.image} alt={s.title} loading="lazy"/></div><div className="field-copy"><span className="eyebrow">{s.tag}</span><h3>{s.title}</h3><p>{s.text}</p><Link className="text-link" to="/our-work">Discover more <ArrowRight size={16}/></Link></div></article>)}
          </div>
        </div>
      </div>
    </section>

    <section className="section soft"><div className="container programme-cta"><div><span className="eyebrow">OUR PROGRAMMES</span><h2>Building healthier, educated and more resilient communities.</h2><p>From education support and healthcare outreach to skills development and inclusion, our programmes respond to real community needs.</p><Link className="btn btn-primary" to="/programs">Explore our programmes <ArrowRight size={17}/></Link></div><div className="programme-list"><div className="programme-list-item"><span>01</span><div><strong>Education & scholarships</strong><p>Learning materials, school support and scholarships.</p></div></div><div className="programme-list-item"><span>02</span><div><strong>Community health</strong><p>Health education, screening and wellbeing support.</p></div></div><div className="programme-list-item"><span>03</span><div><strong>Community development</strong><p>Local partnerships and practical community initiatives.</p></div></div><div className="programme-list-item"><span>04</span><div><strong>Women & youth empowerment</strong><p>Skills, entrepreneurship and inclusive opportunities.</p></div></div></div></div></section>

    <FaithPartnersCircle />

    <section className="cta cta-home"><div className="container cta-inner"><div><span className="eyebrow light">BE PART OF THE CHANGE</span><h2>Help a child learn. Help a community thrive.</h2><p>Your donation, time or partnership can help turn hope into practical action.</p></div><div className="hero-actions"><Link className="btn btn-primary" to="/donate">Donate today <ArrowRight size={17}/></Link><Link className="btn btn-outline-light" to="/get-involved">Volunteer or partner</Link></div></div></section>
  </>;
}