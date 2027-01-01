import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, BookOpen, HeartPulse, UsersRound, HandHeart, GraduationCap, Stethoscope } from "lucide-react";
import FaithPartnersCircle from "../components/FaithPartnersCircle";

const pillars = [
  { icon: GraduationCap, title: "Education for every child", text: "Scholarships, schoolbags, learning materials and support that help children stay in school." },
  { icon: HeartPulse, title: "Healthier communities", text: "Health awareness, community screening and practical support for family wellbeing." },
  { icon: UsersRound, title: "Stronger communities", text: "Working with local people to respond to needs and build lasting community solutions." },
  { icon: HandHeart, title: "Empowerment & inclusion", text: "Skills, entrepreneurship and inclusive opportunities for women, youth and people with disabilities." }
];
const scholarshipSlides = [
  { image: "/gallery/education-empowerment-banner.jpg", title: "Providing school essentials", caption: "Helping children begin the school journey with confidence." },
  { image: "/gallery/educational-empowerment-1.jpg", title: "Learning together", caption: "Supporting pupils and teachers in the classroom." },
  { image: "/gallery/education-empowerment-team.jpg", title: "Community partnership", caption: "Working with families and local leaders to strengthen education." },
  { image: "/gallery/educational-empowerment-2.jpg", title: "Education in action", caption: "Creating practical opportunities for children to learn and grow." },
  { image: "/gallery/fcf-school-outreach-1.jpg", title: "Back-to-school support", caption: "Equipping pupils with the materials they need for school." },
  { image: "/gallery/back-to-school-1.jpg", title: "A brighter school year", caption: "Every child deserves the tools and encouragement to thrive." }
];
const stories = [
  { image: "/gallery/education-outreach.jpg", title: "Equipping children for school", tag: "EDUCATION", text: "Schoolbags and learning essentials help children approach each school day with confidence." },
  { image: "/gallery/community-outreach-aug-2026.jpg", title: "Working with local communities", tag: "COMMUNITY DEVELOPMENT", text: "We work alongside families, educators and community leaders to identify needs and support progress." },
  { image: "/gallery/student-award-1.jpg", title: "Celebrating learners", tag: "INCLUSION", text: "We believe every person deserves the opportunity to participate and thrive." }
];

export default function Home() {
  const storyTrack = useRef(null);
  const [activeScholarshipSlide, setActiveScholarshipSlide] = useState(0);
  const moveScholarshipSlide = (direction) => setActiveScholarshipSlide((current) => (current + direction + scholarshipSlides.length) % scholarshipSlides.length);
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
          <a className="btn btn-outline-light" href="https://pay.squadco.com/link/3SW9NE" target="_blank" rel="noopener noreferrer">Support Amadugba project <ArrowRight size={18}/></a>
        </div>
      </div>
      <div className="hero-photo hero-photo-grid" aria-label="Faith Clinic Foundation education outreach photographs"><img src="/gallery/fcf-school-outreach-1.jpg" alt="Faith Clinic Foundation presenting a schoolbag to a pupil" fetchPriority="high" /><img src="/gallery/back-to-school-1.jpg" alt="Children benefiting from the foundation back-to-school support" /><img src="/gallery/back-to-school-2.jpg" alt="School materials distributed during an education outreach" /><img src="/gallery/educational-empowerment-1.jpg" alt="Pupils participating in the educational empowerment project" /></div>
    </section>

    <section className="welcome-band">
      <div className="container welcome-inner">
        <div><span className="eyebrow">OUR PURPOSE</span><h2>Opportunity should never be out of reach.</h2></div>
        <p>Faith Clinic Foundation is a nonprofit organisation committed to supporting children, families and underserved communities through practical programmes that protect dignity and create opportunity.</p>
        <Link className="text-link" to="/about">Discover our foundation <ArrowRight size={17}/></Link>
      </div>
    </section>

    <section className="section scholarship-home-section">
      <div className="container">
        <div className="scholarship-home-heading">
          <span className="eyebrow">EDUCATION · SCHOLARSHIPS · HOPE</span>
          <h2>Support our scholarship program</h2>
          <p>Help children from underserved communities stay in school with scholarships, school materials and the support they need to build a brighter future.</p>
        </div>
        <div className="scholarship-slider" aria-label="Scholarship and education programme photographs">
          <div className="scholarship-slider-stage">
            <button className="scholarship-slider-arrow scholarship-slider-prev" type="button" onClick={() => moveScholarshipSlide(-1)} aria-label="Previous photograph"><ChevronLeft size={24}/></button>
            <figure className="scholarship-slider-feature" key={scholarshipSlides[activeScholarshipSlide].image}>
              <img src={scholarshipSlides[activeScholarshipSlide].image} alt={scholarshipSlides[activeScholarshipSlide].title} loading="lazy"/>
              <figcaption><span>{scholarshipSlides[activeScholarshipSlide].title}</span><small>{scholarshipSlides[activeScholarshipSlide].caption}</small></figcaption>
            </figure>
            <button className="scholarship-slider-arrow scholarship-slider-next" type="button" onClick={() => moveScholarshipSlide(1)} aria-label="Next photograph"><ChevronRight size={24}/></button>
          </div>
          <div className="scholarship-slider-thumbs" aria-label="Choose a photograph">
            {scholarshipSlides.map((slide,index)=><button className={index===activeScholarshipSlide?"scholarship-thumb is-active":"scholarship-thumb"} type="button" key={slide.image} onClick={()=>setActiveScholarshipSlide(index)} aria-label={`Show photograph ${index+1}: ${slide.title}`} aria-pressed={index===activeScholarshipSlide}>
              <img src={slide.image} alt="" loading="lazy"/>
              <span>{String(index+1).padStart(2,"0")}</span>
            </button>)}
          </div>
          <p className="scholarship-slider-hint">Select a photograph to bring it into view.</p>
        </div>
        <div className="scholarship-home-actions">
          <a className="btn btn-primary" href="https://pay.squadco.com/WGTYM8" target="_blank" rel="noopener noreferrer">Support our scholarship program <ArrowRight size={17}/></a>
        </div>
      </div>
    </section>

    <section className="section impact-teaser-section amadugba-project-section">
      <div className="container impact-teaser amadugba-project">
        <div className="impact-teaser-copy">
          <span className="eyebrow">LONG-TERM EDUCATION PROJECT · AMADUGBA</span>
          <h2>Help Keep Children Learning at Community Primary School, Amadugba</h2>
          <p className="impact-story-subtitle">Sustaining education. Restoring hope. Building brighter futures.</p>
          <p>Faith Clinic Foundation is seeking partners and support to sustain educational empowerment in Amadugba. Continued help with school materials, sponsorship, mentorship and learning resources can improve attendance, reduce school dropout and give vulnerable pupils a safer, more supportive environment in which to learn.</p>
          <p>Every contribution helps keep a child in school and creates opportunities that can benefit the whole community for years to come.</p>
          <a className="btn btn-primary" href="https://pay.squadco.com/link/3SW9NE" target="_blank" rel="noopener noreferrer">Support the Amadugba project <ArrowRight size={17}/></a>
        </div>
      </div>
    </section>

    <section className="section sustainable-home-section">
      <div className="container sustainable-home-card">
        <div className="sustainable-home-photo"><img src="/gallery/fcf-school-outreach-2.jpg" alt="Faith Clinic Foundation supporting children during a school outreach" loading="lazy"/></div>
        <div className="sustainable-home-copy">
          <span className="eyebrow">OUR LONG-TERM COMMITMENT</span>
          <h2><Link to="/sustainable-education">Building Sustainable Pathways to Education, Hope and Dignity</Link></h2>
          <p>Discover how community involvement, strategic partnerships and accountability can help children stay in school and create lasting change.</p>
          <Link className="text-link" to="/sustainable-education">Read the full story <ArrowRight size={17}/></Link>
        </div>
      </div>
    </section>

    <section className="section becheve-home-section">
      <div className="container becheve-home-card">
        <div className="becheve-home-copy">
          <span className="eyebrow">GIRL-CHILD PROTECTION · CROSS RIVER STATE</span>
          <h2><Link to="/becheve">Becheve: Where Girls Are Sold Into Marriage for Debt Settlement</Link></h2>
          <p>Learn about the impact of the Becheve practice and Faith Clinic Foundation’s long-term commitment to protecting vulnerable girls through education, family empowerment, community engagement and advocacy.</p>
          <Link className="text-link" to="/becheve">Read about the Becheve project <ArrowRight size={17}/></Link>
        </div>
      </div>
    </section>

    <section className="section end-poverty-home-section">
      <div className="container end-poverty-home-card">
        <div className="end-poverty-home-copy">
          <span className="eyebrow">COMPASSION · OPPORTUNITY · LASTING IMPACT</span>
          <h2>Building a Future Where No Child Is Left Behind</h2>
          <p>What may seem small to some people can completely transform the future of a child in need.</p>
          <p>A backpack can help a child return to school. A scholarship can keep a young girl from early marriage. A feeding program can help a child concentrate in class. Community support can rescue a boy from life on the streets.</p>
          <p>Small acts of compassion can create lifelong impact.</p>
          <p>Faith Clinic Foundation continues to work toward a future where children in rural communities can access education, healthcare, feeding support, and empowerment opportunities regardless of their background. But this mission cannot be achieved alone.</p>
          <p>The support of volunteers, donors, businesses, organizations, and compassionate individuals is needed now more than ever.</p>
          <h3>Together, we can:</h3>
          <ul className="end-poverty-actions-list">
            <li>Keep children in school</li>
            <li>Protect vulnerable girls from early marriage</li>
            <li>Rescue boys from street life and exploitation</li>
            <li>Support struggling families</li>
            <li>Build stronger communities through education and empowerment</li>
          </ul>
          <p className="end-poverty-closing">Every child deserves the chance to dream, learn, and succeed. And together, we can help make that future possible.</p>
          <Link className="btn btn-primary" to="/donate">Support to End Poverty <ArrowRight size={17}/></Link>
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
        <div className="story-home-photo"><img src="/gallery/educational-empowerment-2.jpg" alt="Faith Clinic Foundation educational empowerment outreach" loading="lazy"/><div className="photo-tag"><span>EDUCATION SUPPORT</span><strong>Helping children move forward</strong></div></div>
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

    <section className="section education-report-home-section" aria-labelledby="education-report-home-title">
      <div className="container education-report-home-wrap">
        <div className="education-report-home-intro">
          <span className="eyebrow light">OUR IMPACT · ACCOUNTABILITY · 2024–2025</span>
          <h2 id="education-report-home-title">Education Empowerment Project Report</h2>
          <p>Transforming rural communities through education. Faith Clinic Foundation supported pupils in two public primary schools in Imo and Abia States through educational materials, student encouragement and mentorship, and community engagement.</p>
        </div>
        <div className="education-report-home-stats" aria-label="Project reach">
          <div><strong>500</strong><span>Pupils empowered</span></div>
          <div><strong>2</strong><span>Public primary schools</span></div>
          <div><strong>2</strong><span>Rural communities</span></div>
        </div>
        <div className="education-report-home-schools">
          <article><span>IMO STATE</span><h3>Amadugba Community Primary School</h3><p><strong>300 pupils</strong> supported in Isu Local Government Area.</p></article>
          <article><span>ABIA STATE</span><h3>Umuezeama Ude-Alaike Ofeme Community Primary School</h3><p><strong>200 pupils</strong> supported in Umuahia North Local Government Area.</p></article>
        </div>
        <div className="education-report-home-details">
          <div><h3>Project activities</h3><ul><li>Distribution of school bags, exercise books, pens, pencils, school supplies and learning support materials.</li><li>Student motivation, educational encouragement and mentorship interactions.</li><li>Engagement with parents, teachers and community leaders to strengthen local support for education.</li></ul></div>
          <div><h3>Impact and continuing needs</h3><p>The report records increased enthusiasm toward learning, improved classroom participation, better access to learning materials, reduced financial pressure on families and stronger community trust.</p><p>Continuing needs include classroom infrastructure, teaching resources, poverty-related attendance barriers and sustained education funding.</p></div>
        </div>
        <div className="education-report-home-next">
          <div><h3>Priorities for the next phase</h3><p>Expand outreach to rural schools, strengthen scholarships and digital learning, support school infrastructure and teachers, and continue annual education programmes.</p></div>
          <Link className="btn btn-report-light" to="/education-project-report">Read the full project report <ArrowRight size={17}/></Link>
        </div>
      </div>
    </section>
  </>;
}