import React from "react";
import PageHero from "../components/PageHero";
import { Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return <>
    <PageHero eyebrow="CONTACT" title="Let's connect." text="Questions, partnership proposals, volunteering or support? Reach out to the Faith Clinic Foundation team." />
    <section className="section">
      <div className="container contact-grid">
        <div className="contact-card"><MapPin/><h3>Our Address</h3><p>200 Aba Owerri Road<br/>Aba, Abia State, Nigeria</p></div>
        <div className="contact-card"><Mail/><h3>Email</h3><p><a href="mailto:admin@faithcfoundation.com">admin@faithcfoundation.com</a><br/><a href="mailto:faithcfoundation@gmail.com">faithcfoundation@gmail.com</a></p></div>
        <div className="contact-card"><MessageCircle/><h3>Start a Conversation</h3><p>Send us an email with your enquiry, partnership idea or volunteer interest.</p><a className="text-link" href="https://wa.me/2348115459455?text=Hello%20Faith%20Clinic%20Foundation" target="_blank" rel="noreferrer">Message on WhatsApp <ArrowUpRight size={16}/></a></div>
      </div>
    </section>

    <section className="section">
      <div className="container narrow center">
        <span className="eyebrow">FOLLOW FCF</span>
        <h2>Connect with Faith Clinic Foundation</h2>
        <p>Follow our pages for community stories, educational initiatives, outreach activities, announcements and opportunities to get involved.</p>
        <div className="social-buttons">
          <a className="social-button" href="https://www.facebook.com/share/1D5cYFZqDC/" target="_blank" rel="noreferrer">Facebook</a>
          <a className="social-button" href="https://www.tiktok.com/@faithclinic2?_r=1&_t=ZS-99b5NAicyRB" target="_blank" rel="noreferrer">TikTok</a>
          <a className="social-button" href="https://www.linkedin.com/company/faith-clinic-foundation/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="social-button" href="https://www.instagram.com/faithclinicfoundation?stkn=MWN6OGZ1eGU0dnFtYg==" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
    </section>
    <section className="section soft">
      <div className="container narrow">
        <h2>Send an enquiry</h2>
        <form className="form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const body = Array.from(data.entries()).map(([key, value]) => `${key}: ${value}`).join("\\n"); window.location.href = `mailto:admin@faithcfoundation.com?subject=${encodeURIComponent(data.get("subject") || "Website enquiry")}&body=${encodeURIComponent(body)}`; }}>
          <label>Name<input name="name" required /></label>
          <label>Email<input type="email" name="email" required /></label>
          <label>Subject<input name="subject" required /></label>
          <label>Message<textarea name="message" rows="6" required></textarea></label>
          <p className="form-note">This opens your email app with your message prepared. Review and send it from your email account.</p><button className="btn btn-primary" type="submit">Continue to email <ArrowUpRight size={16}/></button>
        </form>
      </div>
    </section>
  </>;
}