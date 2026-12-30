import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ImpactStory() {
  return <div className="impact-story-page">
    <section className="page-hero impact-page-hero">
      <div className="container narrow">
        <span className="eyebrow light">FAITH CLINIC FOUNDATION · OUR IMPACT</span>
        <h1>The Impacts and Success Story</h1>
        <p className="impact-story-subtitle">Transforming Lives Beyond the Classroom</p>
      </div>
    </section>
    <section className="section">
      <div className="container impact-article">
        <figure className="impact-article-photo">
          <img src="/gallery/fcf-school-outreach-2.jpg" alt="Faith Clinic Foundation team presenting a school backpack to a pupil during a community outreach" />
          <figcaption>Supporting children with school materials and encouragement to continue their education.</figcaption>
        </figure>
        <article className="impact-article-copy">
          <p>Faith Clinic Foundation was established during the challenging period of the COVID-19 pandemic with a clear mission: to ensure that vulnerable children and families across Nigeria have access to basic necessities such as education, healthcare, food, and empowerment opportunities. Since its official registration in 2021, the foundation has continued to grow steadily under the guidance of its Board of Trustees and through the support of volunteers, donors, and community partners.</p>
          <p>Over the years, the foundation has made meaningful impact in underserved communities, particularly in rural and low-income areas where access to education and basic welfare is limited. One of the most remarkable outcomes of its outreach programs has been the visible improvement in school enrollment and community awareness about the importance of education.</p>
          <p>During a recent school outreach visit to Amandugba community, the foundation witnessed a significant transformation. Following engagement with school authorities, teachers, and parents, there was a noticeable increase in student enrollment. Many parents who previously could not afford school fees were encouraged and supported to register their children back into school. The headmistress of the school also confirmed improved attendance and expressed appreciation for the foundation’s intervention, while also appealing for continued support through follow-up visits.</p>
          <p>In another community engagement, Faith Clinic Foundation identified a critical challenge where some children were engaged in street hawking during school hours due to extreme poverty. Through sensitization and community advocacy, several parents made the decision to withdraw their children from street trading and re-enroll them in school. This shift has helped restore hope to families and reinforced the foundation’s commitment to protecting the rights of every child to education.</p>
          <p>Beyond education, the foundation continues to support vulnerable households with basic welfare interventions, skill development awareness, and healthcare sensitization. However, the needs remain far greater than current resources, and continued support from donors and partners is essential to expand the reach and sustainability of these programs.</p>
          <p>Despite challenges, including limited funding, the impact so far has been encouraging. Communities are responding positively, children are returning to school, and families are beginning to see a better future for their children.</p>
          <p>Faith Clinic Foundation remains committed to its vision of building a society where every child has access to education, healthcare, and the opportunity to become relevant and productive in their community.</p>
          <p className="impact-story-closing">The journey continues—and with greater partnership and support, even more lives will be transformed.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/donate">Support our mission <ArrowRight size={17}/></Link>
            <Link className="text-link" to="/"> <ArrowLeft size={16}/> Back to homepage</Link>
          </div>
        </article>
      </div>
    </section>
  </div>;
}
