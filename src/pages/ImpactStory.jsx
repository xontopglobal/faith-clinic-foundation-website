import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

const DONATION_URL = "https://pay.squadco.com/WGTYM8";

export default function ImpactStory() {
  return <div className="impact-story-page">
    <section className="page-hero impact-page-hero">
      <div className="container narrow">
        <span className="eyebrow light">FAITH CLINIC FOUNDATION · OUR IMPACT</span>
        <h1>Impact and Urgent Call for Support at United Evangelical Nursing and Primary School</h1>
        <p className="impact-story-subtitle">Supporting pupils, strengthening teachers and building a better future through education.</p>
      </div>
    </section>
    <section className="section">
      <div className="container impact-article">
        <figure className="impact-article-photo">
          <img src="/gallery/fcf-school-outreach-2.jpg" alt="Faith Clinic Foundation volunteers supporting pupils during a school outreach" />
          <figcaption>Faith Clinic Foundation's school outreach brings educational materials and encouragement directly to children.</figcaption>
        </figure>
        <article className="impact-article-copy">
          <p>Education remains one of the most powerful tools for breaking the cycle of poverty, restoring dignity, and creating sustainable development within communities. At Faith Clinic Foundation, we strongly believe that every child deserves access to quality education, a safe learning environment, and the opportunity to pursue a brighter future regardless of their economic background.</p>
          <p>As part of our commitment to educational empowerment and community development, Faith Clinic Foundation carried out an outreach program at United Evangelical Nursing and Primary School. What began as a mission to support pupils with educational materials became a deeper revelation of the severe challenges facing many children, parents, and teachers within the community. Our team witnessed firsthand the realities of educational hardship that continue to affect vulnerable children in underserved areas. While the outreach provided encouragement and temporary relief, it also highlighted the urgent need for sustainable intervention, long-term partnerships, and increased support from donors, sponsors, and compassionate individuals.</p>

          <h2>The Reality We Encountered</h2>
          <p>During our visit and interaction with students, teachers, and community members, several critical issues became evident.</p>

          <h3>Poor and Unconducive Learning Environment</h3>
          <p>One of the major concerns observed was the condition of the learning environment available to many of the pupils. A healthy and supportive educational environment is essential for effective teaching and learning, yet many students continue to study under difficult conditions that affect concentration, confidence, motivation, and academic performance.</p>
          <p>Children learn best in environments where they feel safe, encouraged, and valued. Unfortunately, in many underserved communities, educational infrastructure and resources remain inadequate. This challenge contributes significantly to poor educational outcomes and limits opportunities for children to reach their full potential.</p>
          <p>Faith Clinic Foundation recognizes that improving educational conditions is not merely about providing materials — it is about restoring dignity and creating an atmosphere where children can dream, grow, and succeed.</p>

          <h3>Financial Hardship Facing Families</h3>
          <p>Another painful reality discovered during the outreach was the level of financial hardship affecting many parents and guardians within the community.</p>
          <p>Several families struggle daily to meet basic needs and are unable to consistently afford:</p>
          <ul>
            <li>School fees</li><li>Exercise books and writing materials</li><li>School uniforms</li><li>Transportation costs</li><li>Healthcare support for their children</li><li>Other educational expenses</li>
          </ul>
          <p>As a result, some children face irregular school attendance, poor academic performance, and the increasing risk of dropping out of school entirely.</p>
          <p>In many communities across Nigeria, poverty continues to deny children access to quality education. Some students are forced to abandon their education at an early stage, while others struggle emotionally because they lack the basic tools needed to participate fully in school activities.</p>
          <p>At Faith Clinic Foundation, we believe that no child should lose the opportunity to learn simply because of poverty.</p>

          <h3>The Need to Support and Empower Teachers</h3>
          <p>Teachers remain one of the most important pillars of educational development. During our engagement at United Evangelical Nursing and Primary School, it became evident that teachers also require greater support, encouragement, and empowerment to continue impacting young lives effectively.</p>
          <p>Despite difficult working conditions and limited resources, many teachers remain committed to shaping the future of the children under their care. However, sustainable educational transformation cannot happen without investing in educators.</p>
          <p>There is a growing need for:</p>
          <ul>
            <li>Teacher empowerment programs</li><li>Training and capacity development</li><li>Improved teaching resources</li><li>Educational support systems</li><li>Better classroom infrastructure</li>
          </ul>
          <p>Supporting teachers ultimately strengthens the entire educational system and improves learning outcomes for students.</p>

          <h2>Our Outreach Brought Hope — But More Needs to Be Done</h2>
          <p>Faith Clinic Foundation provided educational materials and support during the outreach as part of our mission to encourage and empower vulnerable children. The outreach brought smiles, hope, and motivation to many pupils who were excited to receive learning materials and encouragement.</p>
          <p>However, the reality on the ground revealed that the needs of the school and surrounding community are far greater than the available resources at the time of the outreach.</p>
          <p>Many children still require:</p>
          <ul>
            <li>Educational sponsorship</li><li>School fee assistance</li><li>Writing materials</li><li>School bags and uniforms</li><li>Feeding support</li><li>Healthcare assistance</li><li>Improved learning facilities</li>
          </ul>
          <p>While the outreach made a meaningful impact, it was only a beginning. Sustainable progress will require continuous intervention and long-term commitment from individuals and organizations willing to invest in the future of vulnerable children.</p>

          <h2>Why Sustainable Support Matters</h2>
          <p>At Faith Clinic Foundation, we believe sustainable impact goes beyond one-time donations. Real transformation happens when communities receive continuous support that addresses the root causes of poverty and educational inequality.</p>
          <p>Our vision is to establish long-term educational support systems that will:</p>
          <ul>
            <li>Keep vulnerable children in school</li><li>Reduce dropout rates</li><li>Improve learning environments</li><li>Support struggling families</li><li>Empower teachers</li><li>Promote equal access to education</li><li>Build stronger and self-sustaining communities</li>
          </ul>
          <p>Education is not only an investment in a child — it is an investment in the future of society.</p>

          <p className="impact-story-closing">Every child deserves the chance to learn, every teacher deserves the tools to teach, and every community deserves the opportunity to build a stronger future.</p>
          <div className="impact-donation-cta">
            <span className="eyebrow">HELP KEEP CHILDREN LEARNING</span>
            <h2>Support Children’s Education</h2>
            <p>Your contribution can help provide school bags, books, uniforms, learning materials and continued educational support for children who need it most.</p>
            <a className="btn btn-primary" href={DONATION_URL} target="_blank" rel="noopener noreferrer">Support the Children <ArrowRight size={17}/></a>
          </div>
          <div className="hero-actions">
            <Link className="text-link" to="/our-work">Learn more about our work <ArrowRight size={16}/></Link>
            <Link className="text-link" to="/"> <ArrowLeft size={16}/> Back to homepage</Link>
          </div>
        </article>
      </div>
    </section>
  </div>;
}
