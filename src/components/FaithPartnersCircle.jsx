import React from "react";
import { ArrowUpRight, HeartHandshake } from "lucide-react";

export default function FaithPartnersCircle() {
  return (
    <section className="faith-partners-section" aria-labelledby="faith-partners-title">
      <div className="container faith-partners-wrap">
        <article className="faith-partners-card">
          <div className="faith-partners-image">
            <img
              src="/gallery/education-empowerment-group.jpg"
              alt="Children receiving school backpacks and educational materials during a Faith Clinic Foundation outreach"
              loading="lazy"
            />
            <span className="faith-partners-image-label"><HeartHandshake size={16}/> FAITH PARTNERS CIRCLE</span>
          </div>
          <div className="faith-partners-content">
            <span className="eyebrow">BECOME PART OF THE CHANGE</span>
            <h2 id="faith-partners-title">Faith Partners Circle</h2>
            <p className="faith-partners-lead">Not just making a donation — you are becoming part of a growing community of changemakers committed to building a better future for vulnerable children and families across Nigeria.</p>
            <p>Your monthly support provides hope where there is hardship, opportunity where there is limitation, and strength where there is struggle.</p>
            <p>Together, we can give more children access to education, help more families receive care and support, and build communities where everyone has the opportunity to thrive.</p>
            <div className="faith-partners-promise">
              <span><HeartHandshake size={19}/></span>
              <p><strong>Join the Faith Partners Circle Today</strong><br/>Become a monthly supporter and help us continue changing lives through compassion, education, healthcare, empowerment, and hope.</p>
            </div>
            <a className="btn btn-primary faith-partners-button" href="https://pay.squadco.com/link/W76KPN" target="_blank" rel="noopener noreferrer">
              Become a Faith Partner <ArrowUpRight size={18}/>
            </a>
            <small className="faith-partners-note">You will continue to the Foundation's Squad payment page to complete your support.</small>
          </div>
        </article>
      </div>
    </section>
  );
}
