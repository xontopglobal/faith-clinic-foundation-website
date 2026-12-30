import React from "react";
import PageHero from "../components/PageHero";
import FaithPartnersCircle from "../components/FaithPartnersCircle";
import { Heart, School, Users, Stethoscope, Accessibility, ArrowUpRight, ShieldCheck } from "lucide-react";

const givingOptions = [
  { icon: Heart, title: "General Donation", text: "Contribute to the Foundation's priority programmes and community support activities.", href: "https://pay.squadco.com/WGTYM8", label: "Give to the Foundation" },
  { icon: School, title: "Education Empowerment", text: "Help provide school materials, backpacks, uniforms and educational support for children.", href: "https://pay.squadco.com/5WAEJD", label: "Support education" },
  { icon: Users, title: "Community Development", text: "Support practical initiatives that strengthen families and underserved communities.", href: "https://pay.squadco.com/3SW9NE", label: "Support communities" },
  { icon: Stethoscope, title: "Healthcare Support", text: "Help extend community health awareness, screening and essential care initiatives.", href: "https://pay.squadco.com/JLZQ63", label: "Support healthcare" },
  { icon: Accessibility, title: "Community Impact", text: "Help advance dignity, inclusion and practical assistance for people facing vulnerability.", href: "https://pay.squadco.com/DNRK9E", label: "Support community impact" }
];

export default function Donate() {
  return <>
    <PageHero eyebrow="GIVE WITH PURPOSE" title="Your generosity can open doors." text="Every contribution helps Faith Clinic Foundation support children, families and communities through practical programmes and opportunities." background="/gallery/education-empowerment-group.jpg"/>
    <FaithPartnersCircle />
    <section className="section donation-intro">
      <div className="container donate-layout">
        <div>
          <span className="eyebrow">WHY YOUR SUPPORT MATTERS</span>
          <h2>Turn generosity into practical support.</h2>
          <p className="lead">Your giving can help children stay connected to education, support community wellbeing and create opportunities for women and young people.</p>
          <div className="mini-list">
            <p><School/> Education, scholarships and school essentials</p>
            <p><Stethoscope/> Healthcare and community wellbeing</p>
            <p><Users/> Women and youth empowerment</p>
            <p><Accessibility/> Disability inclusion and humanitarian support</p>
          </div>
          <div className="donation-assurance"><ShieldCheck size={21}/><span>Payments are handled through the Foundation's official Squad payment pages. Please retain your payment confirmation for your records.</span></div>
        </div>
        <aside className="donate-box">
          <span className="eyebrow">YOUR GIFT MAKES A DIFFERENCE</span>
          <h2>Choose where to make an impact.</h2>
          <p>Select a giving option below to continue to the secure payment page.</p>
          <div className="donation-links">
            <article className="donation-option quickteller-option">
              <span className="donation-option-icon"><Heart size={21}/></span>
              <div><strong>Donate with Quickteller</strong><p>Continue to the Foundation's Quickteller payment page.</p><a href="https://business.quickteller.com/link/pay/FaithClyHpM1" target="_blank" rel="noopener noreferrer">Donate via Quickteller <ArrowUpRight size={15}/></a></div>
            </article>
            {givingOptions.map(({icon:Icon,title,text,href,label}) => <article className="donation-option" key={title}>
              <span className="donation-option-icon"><Icon size={21}/></span>
              <div><strong>{title}</strong><p>{text}</p><a href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={15}/></a></div>
            </article>)}
          </div>
          <div className="donation-contact"><strong>Need help with a donation?</strong><p>Email <a href="mailto:faithcfoundation@gmail.com">faithcfoundation@gmail.com</a> or call <a href="tel:+2348115459455">+234 811 545 9455</a>.</p></div>
        </aside>
      </div>
    </section>
    <section className="section soft"><div className="container narrow center"><span className="eyebrow">THANK YOU FOR STANDING WITH US</span><h2>Every act of generosity helps move the mission forward.</h2><p>Faith Clinic Foundation welcomes individuals, businesses, institutions and organisations who share our commitment to dignity, opportunity and community development.</p></div></section>
  </>;
}
