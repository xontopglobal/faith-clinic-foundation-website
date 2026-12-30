import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function SustainableEducation() {
  return <div className="impact-story-page">
    <section className="page-hero impact-page-hero">
      <div className="container narrow">
        <span className="eyebrow light">FAITH CLINIC FOUNDATION · OUR COMMITMENT</span>
        <h1>Building Sustainable Pathways to Education, Hope and Dignity</h1>
        <p className="impact-story-subtitle">Creating lasting change through community action, partnerships and accountability.</p>
      </div>
    </section>
    <section className="section">
      <div className="container impact-article">
        <figure className="impact-article-photo">
          <img src="/gallery/fcf-school-outreach-2.jpg" alt="Faith Clinic Foundation supporting children with school materials during an education outreach" />
          <figcaption>Working alongside children, families and communities to keep education within reach.</figcaption>
        </figure>
        <article className="impact-article-copy">
          <p>We believe education is not the responsibility of one organisation alone. Communities must be involved. Sustainable progress happens when families, schools, local leaders and partners work together to identify vulnerable children early and support them consistently.</p>

          <h2>Community Involvement and Shared Responsibility</h2>
          <p>We work with community leaders, school authorities, local volunteers, and religious and social groups. This shared responsibility helps communities recognise children at risk of missing school and connect them with support before their education is interrupted.</p>

          <h2>Strategic Partnerships for Long-Term Impact</h2>
          <p>No single organisation can solve education poverty alone. Sustainability requires collaboration and long-term commitment. We actively seek monthly donors and long-term partners, corporate social responsibility (CSR) collaborations, educational support organisations, volunteer networks and community champions.</p>
          <p>These partnerships help strengthen continuity, even when funding is limited, and make it possible to plan support around the needs of children and their communities.</p>

          <h2>Accountability and Impact Tracking</h2>
          <p>Sustainability also depends on trust. Donors and supporters deserve to understand how support is used and what it achieves. We prioritise transparent reporting of funds and support, tracking children supported over time, documenting school retention, and listening to regular community feedback.</p>
          <p>These practices build confidence, help us learn from our work and guide improvements to our programmes.</p>

          <h2>The Bigger Vision: Breaking the Cycle of Poverty</h2>
          <p>Our long-term vision is not just to send children to school—it is to help break the cycle of poverty. A sustainable system should enable children to stay in school without interruption, help parents gradually become more financially stable, reduce community dependence on emergency aid and make education an expectation rather than a struggle.</p>
          <p>When sustainability is achieved, charity becomes transformation. Real change does not happen through one-time donations alone. It grows through committed partnerships, consistent giving and a shared vision.</p>

          <h2>Become Part of a Sustainable Solution</h2>
          <p>We invite individuals, organisations and community partners to join us through monthly support for continuous education, partnerships with schools and communities, sponsorship of vulnerable children, and support for family empowerment programmes.</p>
          <p>Because when support is consistent, impact can last for generations.</p>

          <p>Sustainability is not about doing everything at once. It is about doing the right things consistently, with structure, accountability and a long-term vision.</p>
          <p>At Faith Clinic Foundation, we are committed to building a future where no child’s education is interrupted by poverty, and where every support given today continues to produce impact for years to come.</p>
          <p className="impact-story-closing">Faith Clinic Foundation – Creating Sustainable Pathways to Education, Hope, and Dignity.</p>
          <div className="hero-actions sustainable-support-action">
            <Link className="btn btn-primary" to="/donate">Support Community Development <ArrowRight size={17}/></Link>
          </div>
          <div className="hero-actions">
            <Link className="text-link" to="/"><ArrowLeft size={16}/> Back to homepage</Link>
          </div>
        </article>
      </div>
    </section>
  </div>;
}
