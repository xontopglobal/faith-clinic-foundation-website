import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function BecheveProject() {
  return <div className="impact-story-page becheve-project-page">
    <section className="page-hero impact-page-hero">
      <div className="container narrow">
        <span className="eyebrow light">FAITH CLINIC FOUNDATION · GIRL-CHILD PROTECTION</span>
        <h1>Becheve: Where Girls Are Sold Into Marriage for Debt Settlement</h1>
        <p className="impact-story-subtitle">Protecting girls’ childhood, dignity, education and right to choose their future.</p>
      </div>
    </section>
    <section className="section">
      <div className="container impact-article">
        <figure className="impact-article-photo">
          <img src="/gallery/becheve-project.jpg" alt="Children connected to the Becheve girl-child protection initiative" />
          <figcaption>Every girl deserves safety, dignity, education and the opportunity to shape her own future.</figcaption>
        </figure>
        <article className="impact-article-copy">
          <p>In rural communities of Cross River State, Nigeria, a deeply rooted practice known as Becheve has been described as a system in which families burdened by poverty or debt give their daughters in marriage as a form of repayment. Girls may be very young and are placed in unions they have not freely chosen.</p>
          <p>What may be presented as tradition can expose girls to exploitation and take away their opportunity to learn, grow and make decisions about their own lives. The money-woman tradition in Obanliku, Cross River State, is part of the concern highlighted by this initiative.</p>

          <h2>The Hidden Cost of Becheve</h2>
          <p><strong>Lost education:</strong> Girls may be withdrawn from school, limiting their opportunities to become educated and economically independent.</p>
          <p><strong>Lost childhood:</strong> Girls can be pushed into adult responsibilities before they are ready.</p>
          <p><strong>Health risks:</strong> Early pregnancy can expose girls to serious health complications.</p>
          <p><strong>Emotional harm:</strong> Forced unions can bring fear, isolation and lasting emotional distress.</p>
          <p>When a girl is denied education and choice, the effects can continue across generations. Becheve is therefore not only a cultural concern; it is also connected to poverty, limited opportunity and the protection of children's rights.</p>

          <h2>Why the Practice Persists</h2>
          <p>Poverty and debt can leave families feeling they have few alternatives. Limited awareness, cultural pressure and a lack of accessible education or livelihood opportunities can also make harmful practices difficult to challenge. Lasting change must address these underlying pressures while keeping girls’ safety and rights at the centre.</p>

          <h2>Faith Clinic Foundation: A Voice for the Voiceless</h2>
          <p>Faith Clinic Foundation is committed to working at the grassroots level to challenge harmful practices and support practical alternatives for girls and their families. The initiative focuses on education, family empowerment, community engagement and protection advocacy.</p>

          <h2>Education as a Shield</h2>
          <p>Through education sponsorship and school support, the foundation aims to help vulnerable girls remain in school and build pathways towards a more independent future. Support may include school fees, learning materials, uniforms and mentorship.</p>

          <h2>Empowering Families</h2>
          <p>Families need sustainable alternatives. Skill-acquisition opportunities, small-business support and economic empowerment for mothers and guardians can help reduce the financial pressures that make girls vulnerable to exploitation.</p>

          <h2>Community Engagement and Advocacy</h2>
          <p>Working with community leaders, parents, young people and other local stakeholders, the foundation seeks to encourage dialogue, promote the value of girl-child education, strengthen awareness of children's rights and support community alignment with protections against child marriage and exploitation.</p>

          <h2>A Long-Term Project Requiring Collective Financial Support</h2>
          <p>Ending Becheve is not a one-time intervention. It requires sustained effort, careful planning and consistent financial support. Harmful practices linked to poverty cannot be replaced overnight; families and communities need lasting opportunities and support.</p>

          <h2>Our Long-Term Strategy</h2>
          <p><strong>Continuous education support:</strong> We aim to support vulnerable girls from primary through secondary education and, where possible, higher education. This includes school fees, learning materials, uniforms and mentorship.</p>
          <p><strong>Community transformation:</strong> Continued community dialogues, awareness campaigns and engagement with traditional and religious leaders can help build understanding and support for girls’ rights.</p>
          <p><strong>Economic empowerment:</strong> Skills training, small-business support and empowerment for mothers and guardians can address some of the economic pressures affecting families.</p>
          <p><strong>Rescue and rehabilitation support:</strong> The long-term plan includes identifying and supporting girls already affected, with appropriate counselling, reintegration assistance and help to return to school or learn a skill, working with qualified local partners where needed.</p>

          <h2>Why Collective Financial Support Matters</h2>
          <p>This initiative requires shared responsibility from individuals, churches and religious bodies, corporate organisations, government institutions, NGOs and international donors. Every contribution can help sustain education, family support and community engagement.</p>

          <h2>Transparency and Accountability</h2>
          <p>Faith Clinic Foundation is committed to proper documentation of funds, regular impact reporting and clear communication with donors and partners. Support should be tracked and communicated responsibly so that partners can understand how contributions are used and what the project is working to achieve.</p>

          <h2>How You Can Partner for Change</h2>
          <p>You can help by donating to support girls’ education, sponsoring a child, volunteering your time or professional skills, supporting family livelihood programmes, or sharing awareness about Becheve and the importance of protecting girls from forced marriage.</p>
          <ul className="report-list">
            <li>Help keep a vulnerable girl in school.</li>
            <li>Support a family with income-generating skills.</li>
            <li>Help fund community awareness and dialogue.</li>
            <li>Partner with the foundation for sustained child-protection and education work.</li>
          </ul>

          <h2>Hope for the Future</h2>
          <p>A future without Becheve is possible: a future where girls are not treated as debt repayment, but are supported to become leaders, professionals and change-makers. Every girl deserves the right to choose her future, access quality education and live free from forced marriage.</p>
          <p className="impact-story-closing">Together, we can replace harmful practices with opportunity, restore dignity and build stronger, educated communities. Let us give every girl the future she deserves.</p>

          <div className="hero-actions sustainable-support-action">
            <Link className="btn btn-primary" to="/donate">Support the Becheve project <ArrowRight size={17}/></Link>
            <Link className="btn btn-dark" to="/get-involved">Volunteer or partner</Link>
          </div>
          <div className="hero-actions">
            <Link className="text-link" to="/"><ArrowLeft size={16}/> Back to homepage</Link>
          </div>
        </article>
      </div>
    </section>
  </div>;
}
