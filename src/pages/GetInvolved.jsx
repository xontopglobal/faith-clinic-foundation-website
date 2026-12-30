import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, HeartHandshake, HandHeart, Users, Megaphone } from "lucide-react";
import PageHero from "../components/PageHero";

const ways = [
  [HeartHandshake, "Become a Faith Partner", "Support the mission with a recurring or one-time contribution."],
  [Users, "Volunteer", "Offer your time, professional skills or field support to community programmes."],
  [HandHeart, "Partner With Us", "Organisations and institutions can collaborate on projects and community initiatives."],
  [Megaphone, "Share the Mission", "Help more people discover the work by sharing our campaigns and stories."]
];

export default function GetInvolved() {
  return <>
    <PageHero eyebrow="GET INVOLVED" title="Become a voice of hope." text="Your time, skills, resources and voice can help strengthen educational, humanitarian and community development programmes." background="/gallery/education-empowerment-team.jpg" />
    <section className="section">
      <div className="container cards four">
        {ways.map(([Icon,title,text]) => <article className="card" key={title}><div className="icon"><Icon/></div><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>
    <section className="section soft" id="volunteer-form">
      <div className="container split">
        <div>
          <span className="eyebrow">VOLUNTEER APPLICATION</span>
          <h2>Tell us how you would like to serve.</h2>
          <p className="lead">Share your interests and experience. Our team can review your application and contact you about suitable opportunities.</p>
          <p>Volunteer opportunities may include education outreach, community development, humanitarian support, healthcare awareness, youth mentorship, administration, media and event support.</p>
          <p className="form-note">Your application is prepared in your email app. You can review it before sending; this website does not store the form submission.</p>
        </div>
        <form className="form card" name="volunteer-application" onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const body = Array.from(data.entries()).map(([key, value]) => key + ": " + value).join("\n");
          window.location.href = "mailto:faithcfoundation@gmail.com?subject=" + encodeURIComponent("Volunteer application - Faith Clinic Foundation") + "&body=" + encodeURIComponent(body);
        }}>
          <label>Full Name<input type="text" name="name" placeholder="Your full name" autoComplete="name" required /></label>
          <label>Email Address<input type="email" name="email" placeholder="you@example.com" autoComplete="email" required /></label>
          <label>Phone / WhatsApp<input type="tel" name="phone" placeholder="Your phone number" autoComplete="tel" required /></label>
          <label>Location<input type="text" name="location" placeholder="City / State / Country" autoComplete="address-level2" required /></label>
          <label>Area of Interest<select name="interest" defaultValue="" required><option value="" disabled>Select an area</option><option>Education & School Outreach</option><option>Community Development</option><option>Humanitarian & Feeding Support</option><option>Healthcare Awareness</option><option>Youth & Women Empowerment</option><option>Disability Inclusion</option><option>Media & Communications</option><option>Administration & Events</option><option>Other</option></select></label>
          <label>Skills / Experience<textarea name="skills" rows="4" placeholder="Tell us briefly about your skills or experience" required /></label>
          <label>How would you like to contribute?<textarea name="message" rows="4" placeholder="Tell us how you would like to support FCF" required /></label>
          <label className="checkbox-label"><input type="checkbox" name="consent" value="yes" required /> I agree that Faith Clinic Foundation may contact me regarding volunteer opportunities.</label>
          <button className="btn btn-primary full" type="submit">Continue to email application <ArrowRight size={17}/></button>
        </form>
      </div>
    </section>
    <section className="section">
      <div className="container narrow center">
        <span className="eyebrow">STAY CONNECTED</span>
        <h2>Follow the journey and hear about new opportunities.</h2>
        <p>For programme updates, community stories and volunteer opportunities, contact our team and ask to join the mailing list.</p>
        <a className="btn btn-outline-dark" href="mailto:faithcfoundation@gmail.com?subject=FCF%20Updates%20Mailing%20List">Request email updates</a>
      </div>
    </section>
  </>;
}
