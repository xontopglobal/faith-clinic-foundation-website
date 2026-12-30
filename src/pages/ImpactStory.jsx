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
          <p>During a recent school outreach visit to Amadugba community, the foundation witnessed a significant transformation. Following engagement with school authorities, teachers, and parents, there was a noticeable increase in student enrollment. Many parents who previously could not afford school fees were encouraged and supported to register their children back into school. The headmistress of the school also confirmed improved attendance and expressed appreciation for the foundation’s intervention, while also appealing for continued support through follow-up visits.</p>
          <p>In another community engagement, Faith Clinic Foundation identified a critical challenge where some children were engaged in street hawking during school hours due to extreme poverty. Through sensitization and community advocacy, several parents made the decision to withdraw their children from street trading and re-enroll them in school. This shift has helped restore hope to families and reinforced the foundation’s commitment to protecting the rights of every child to education.</p>
          <p>Beyond education, the foundation continues to support vulnerable households with basic welfare interventions, skill development awareness, and healthcare sensitization. However, the needs remain far greater than current resources, and continued support from donors and partners is essential to expand the reach and sustainability of these programs.</p>
          <p>Despite challenges, including limited funding, the impact so far has been encouraging. Communities are responding positively, children are returning to school, and families are beginning to see a better future for their children.</p>
          <p>Faith Clinic Foundation remains committed to its vision of building a society where every child has access to education, healthcare, and the opportunity to become relevant and productive in their community.</p>
          <h2>Why Sustained Educational Support Matters</h2>
          <p>Children need more than a one-time intervention to remain in school. They need continuing access to the basic necessities required for learning, encouragement from their communities, and practical support when families face financial hardship.</p>
          <p>Sustaining this initiative can help improve school attendance and retention, reduce the number of children dropping out, encourage better academic performance, support vulnerable and disadvantaged children, create safer and more supportive learning environments, and strengthen community confidence in education. Long-term educational support also helps communities nurture future leaders who can contribute positively to society and address challenges associated with poverty and illiteracy.</p>
          <h2>The Need for Collective Support</h2>
          <p>Faith Clinic Foundation understands that sustainable community transformation requires collaboration. The Foundation welcomes governments, private organisations, development agencies, philanthropists and individuals who can partner in expanding this initiative.</p>
          <p>Support may include educational sponsorship, donations of school materials and learning resources, volunteer mentorship, community development partnerships, and financial contributions towards long-term sustainability. Every contribution, no matter how small, can help keep a child in school and open the door to a brighter future.</p>
          <h2>Building Hope Beyond the Classroom</h2>
          <p>Educational empowerment is connected to broader community development. When children have access to education, communities can benefit from reduced poverty, greater awareness and social development, better health outcomes, improved economic opportunities, greater gender equality and stronger future leadership.</p>
          <p>Faith Clinic Foundation envisions a society where every child, regardless of social or economic background, has the opportunity to learn, grow and contribute meaningfully.</p>
          <h2>A Future Worth Investing In</h2>
          <p>The pupils of Community Primary School, Amadugba are filled with potential. With the right support, encouragement and educational opportunities, they can become future professionals, innovators and change-makers who positively transform their communities and Nigeria.</p>
          <p>The Foundation's commitment to sustaining this educational empowerment initiative is a reminder that lasting change begins when communities choose not to give up on their children. Their future should not be limited by poverty or circumstance; it should be strengthened through collective action, compassion and continuous investment in education.</p>
          <p className="impact-story-closing">Because every child deserves the opportunity to learn. Every child deserves hope. And every child deserves a future.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="https://pay.squadco.com/link/3SW9NE" target="_blank" rel="noopener noreferrer">Support the Amadugba project <ArrowRight size={17}/></a>
          </div>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/donate">Support our mission <ArrowRight size={17}/></Link>
            <Link className="text-link" to="/"> <ArrowLeft size={16}/> Back to homepage</Link>
          </div>
        </article>
      </div>
    </section>
  </div>;
}
