"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ContactBanner from "../../components/ContactBanner";
import {
  MapPin, Phone, Mail, Clock, ArrowRight, CheckCircle2,
  Users, Zap, Globe, ShieldCheck, ChevronRight, Send,
  Layers, TrendingUp, Building2, Leaf, Award, FileText, Star
} from "lucide-react";
import { submitEnquiryAction } from "@/lib/actions/public";

export default function ContactPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeTimeline, setActiveTimeline] = useState<number>(0);
  const [activeIndustry, setActiveIndustry] = useState<number>(0);
  const [hoveredOffice, setHoveredOffice] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    fullName: "", company: "", email: "", phone: "",
    industry: "", service: "", companySize: "", mode: "", message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setServerError("");

    const fd = new FormData();
    fd.append("name", formData.fullName);
    fd.append("email", formData.email);
    if (formData.phone) fd.append("phone", formData.phone);
    if (formData.company) fd.append("company", formData.company);

    const subjectParts = [formData.service, formData.industry].filter(Boolean);
    if (subjectParts.length > 0) {
      fd.append("subject", subjectParts.join(" | "));
    }

    const messageParts = [
      formData.message,
      formData.companySize ? `Company Size: ${formData.companySize}` : null,
      formData.mode ? `Preferred Mode: ${formData.mode}` : null
    ].filter(Boolean);

    fd.append("message", messageParts.join("\n") || "Request Consultation");
    fd.append("sourcePage", "/contact");

    try {
      const res = await submitEnquiryAction(null, fd);
      if (res.ok) {
        setSubmitted(true);
      } else {
        setServerError(res.message || "Failed to submit. Please check fields.");
      }
    } catch {
      setServerError("An error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const offices = [
    {
      city: "Rajkot",
      state: "Gujarat",
      address: "Office No. 527 - Unity Plus, Fieldmarshal Circle (Speedwell Chowk), Mota Mava, Rajkot, Gujarat 360004",
      phone: "+91-7383918294",
      email: "info@greenmindsindia.in",
      hours: "Mon – Sat: 9:00 AM – 6:30 PM",
      mapUrl: "https://maps.google.com/?q=Office+No.+527+Unity+Plus+Mota+Mava+Rajkot+Gujarat+360004",
      isPrimary: true
    },
    {
      city: "Bharuch",
      state: "Gujarat",
      address: "32, Amardeep Complex, Falshruti Nagar, besides Super Market, Bharuch, Gujarat 392001",
      phone: "+91-9016224269",
      email: "info@greenmindsindia.in",
      hours: "Mon – Sat: 9:00 AM – 6:30 PM",
      mapUrl: "https://maps.google.com/?q=32+Amardeep+Complex+Falshruti+Nagar+Bharuch+Gujarat+392001",
      isPrimary: false
    }
  ];

  const whyUs = [
    { icon: <Users size={22} />, title: "Dedicated ESG Experts", desc: "A multidisciplinary team of environmental engineers, ESG analysts, and compliance specialists assigned to your account." },
    { icon: <Zap size={22} />, title: "Fast Response Guarantee", desc: "We acknowledge every inquiry within 24 hours and schedule the first consultation call within 48 hours." },
    { icon: <Layers size={22} />, title: "Industry-Specific Solutions", desc: "No generic templates. We deliver customized ESG and compliance strategies built around your sector's unique challenges." },
    { icon: <Globe size={22} />, title: "Pan India Support", desc: "Operating from Gujarat with a nationwide delivery network for audits, verifications, and on-site support." },
    { icon: <ShieldCheck size={22} />, title: "Technical Compliance Expertise", desc: "Deep technical knowledge across GPCB, SEBI BRSR, ISO standards, EcoVadis, CBAM, and GHG accounting protocols." },
    { icon: <TrendingUp size={22} />, title: "End-to-End Project Guidance", desc: "From gap assessment to certification issuance, we manage every milestone so your team can focus on operations." }
  ];

  const timelineSteps = [
    { step: "01", title: "Submit Inquiry", desc: "Fill out the consultation form with your business details, preferred service, and any specific compliance requirements or deadlines you are working toward." },
    { step: "02", title: "Expert Consultation", desc: "A dedicated Green Minds ESG specialist contacts you within 24–48 hours to understand your business model, regulatory obligations, and sustainability goals." },
    { step: "03", title: "Requirement Assessment", desc: "We conduct a structured gap assessment of your current compliance posture, sustainability data quality, and documentation readiness against target frameworks." },
    { step: "04", title: "Custom Proposal", desc: "We deliver a clear, itemized project proposal covering scope, timeline, deliverables, and engagement fee — with no hidden charges." },
    { step: "05", title: "Project Kickoff", desc: "Upon approval, we assign your dedicated project team, define milestone deadlines, and begin implementation with weekly progress updates." },
    { step: "06", title: "Ongoing Support", desc: "We provide continuous compliance monitoring, data updates, annual reporting support, and certification renewals to keep your business ahead of regulations." }
  ];

  const industries = [
    { name: "Manufacturing", icon: <Building2 size={20} />, desc: "ISO 14001, GPCB consents, carbon footprint assessments, and EMS implementation for process manufacturers." },
    { name: "Chemical Industry", icon: <Layers size={20} />, desc: "Hazardous waste management, ETP compliance, GPCB CTE/CTO consents, and environmental audits." },
    { name: "Engineering & Metallurgy", icon: <Zap size={20} />, desc: "Scope 1, 2 & 3 GHG audits, CBAM embedded carbon reports, and ISO 14064 verifications." },
    { name: "Textile & Apparel", icon: <Star size={20} />, desc: "EcoVadis score improvement, ZLD compliance, chemical management, and supply chain sustainability audits." },
    { name: "Food Processing", icon: <Leaf size={20} />, desc: "GPCB consents, effluent monitoring, waste reduction programs, and sustainability disclosures." },
    { name: "Healthcare & Pharma", icon: <ShieldCheck size={20} />, desc: "HVAC carbon reporting, biomedical waste compliance, GPCB clearances, and ESG disclosures." },
    { name: "Construction & Real Estate", icon: <Building2 size={20} />, desc: "Green building certifications, ESG risk assessments, environmental impact appraisals." },
    { name: "Export Businesses", icon: <Globe size={20} />, desc: "CBAM compliance, embedded carbon calculations, EcoVadis assessments, and ISO 14064 validations." },
    { name: "Automotive", icon: <TrendingUp size={20} />, desc: "Lifecycle emissions assessments, Scope 3 supply chain reporting, and BRSR disclosures for OEMs." },
    { name: "Financial Sector", icon: <Award size={20} />, desc: "ESG risk analysis, green finance eligibility frameworks, BRSR Core reporting for listed entities." }
  ];

  const faqs = [
    { q: "How quickly can Green Minds respond to an inquiry?", a: "We acknowledge every consultation request within 24 business hours. An ESG specialist will schedule a discovery call within 48 hours of form submission." },
    { q: "Do you provide Pan India sustainability consulting?", a: "Yes. While headquartered in Gujarat with offices in Rajkot and Bharuch, we serve clients across India through remote consulting, virtual audits, and on-site visits across major manufacturing and export hubs." },
    { q: "Can consultations be conducted online or virtually?", a: "Absolutely. We offer virtual consultations via video calls, screen sharing, and digital document reviews. On-site visits are available for audits, facility inspections, and regulatory verifications." },
    { q: "Which industries does Green Minds specialize in?", a: "We have active experience in manufacturing, chemicals, textiles, engineering, pharmaceuticals, food processing, real estate, construction, automotive, and export-oriented businesses across India." },
    { q: "How do I request a project proposal from Green Minds?", a: "Submit the consultation form on this page. After the initial call, we will prepare a detailed project proposal covering scope, methodology, deliverables, timeline, and fees — typically within 3–5 business days." },
    { q: "Is the first consultation with Green Minds free?", a: "Yes. We offer a complimentary 30-minute discovery call to understand your requirements, assess alignment with our services, and provide initial guidance before committing to a project." },
    { q: "What documents should I prepare before contacting Green Minds?", a: "For an efficient first meeting, it helps to have utility bills, GPCB consent copies, previous sustainability reports, organizational structure information, and any regulatory notices you have received." },
    { q: "What is the typical project duration for ESG consulting?", a: "Project timelines vary by scope. A GPCB consent renewal takes 4–8 weeks, an EcoVadis scorecard preparation takes 6–10 weeks, and a comprehensive BRSR report typically requires 8–12 weeks." }
  ];

  return (
    <>
      <Header />

      <main style={{ background: "#ffffff", paddingTop: "88px" }}>

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section className="contact-hero">
          <div className="ch-dot-grid" />
          <div className="ch-radial-1" />
          <div className="ch-radial-2" />

          <div className="container contact-hero-inner">

            {/* Left */}
            <div className="ch-left">
              <span className="pill-label">CONTACT GREEN MINDS</span>

              <h1 className="ch-h1">
                Let&apos;s Build a More<br />
                <span className="gradient-heading">Sustainable Business</span><br />
                Together
              </h1>

              <p className="ch-sub">
                Whether you need ESG consulting, Carbon Footprint Assessment, CBAM readiness, EcoVadis support, BRSR reporting, or environmental compliance — our experts are ready to help your business move forward.
              </p>

              <div className="ch-ctas">
                <a href="#consultation-form" className="cta-green">
                  Book Free Consultation <ArrowRight size={15} />
                </a>
                <a href="tel:+917383918294" className="cta-outline">
                  <Phone size={14} /> Call an ESG Expert
                </a>
              </div>

              <div className="trust-badges-row">
                {["ESG Specialists", "ISO Expertise", "CBAM Ready", "BRSR Experts", "Pan India Support"].map(b => (
                  <span key={b} className="trust-badge"><CheckCircle2 size={12} /> {b}</span>
                ))}
              </div>
            </div>

            {/* Right – visual composition */}
            <div className="ch-right">
              <div className="ch-img-stack">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80"
                  alt="ESG consultants meeting"
                  className="ch-img-main"
                />
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=80"
                  alt="Modern sustainable corporate office"
                  className="ch-img-secondary"
                />
                <div className="ch-img-overlay" />
              </div>

              {/* floating glass cards */}
              {[
                { icon: <CheckCircle2 size={13} />, label: "Free Consultation", pos: "fc-1" },
                { icon: <Globe size={13} />, label: "Pan India Support", pos: "fc-2" },
                { icon: <Award size={13} />, label: "10+ Years Experience", pos: "fc-3" },
                { icon: <Zap size={13} />, label: "Fast Response", pos: "fc-4" },
                { icon: <ShieldCheck size={13} />, label: "Compliance Experts", pos: "fc-5" },
              ].map(c => (
                <div key={c.label} className={`ch-float-card ${c.pos}`}>
                  <span className="fc-icon">{c.icon}</span>
                  <span className="fc-text">{c.label}</span>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── FORM + OFFICES ───────────────────────────────────────── */}
        <section id="consultation-form" className="section-form-offices">
          <div className="container fo-grid">

            {/* LEFT – Form */}
            <div className="form-panel">
              <span className="sub-label">START HERE</span>
              <h2 className="panel-heading">Request a Free Consultation</h2>
              <p className="panel-sub">Tell us about your business and compliance requirements. Our experts will respond within 24 hours.</p>

              {submitted ? (
                <div className="form-success-state">
                  <CheckCircle2 size={48} color="#10b981" />
                  <h3>Thank You!</h3>
                  <p>Your consultation request has been received. A Green Minds ESG specialist will contact you within 24 hours.</p>
                </div>
              ) : (
                <form className="consult-form" onSubmit={handleSubmit}>
                  <div className="form-row-2">
                    <div className="field-group">
                      <label>Full Name *</label>
                      <input required name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g. Raj Patel" />
                    </div>
                    <div className="field-group">
                      <label>Company Name *</label>
                      <input required name="company" value={formData.company} onChange={handleChange} placeholder="e.g. Patel Industries Pvt. Ltd." />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="field-group">
                      <label>Business Email *</label>
                      <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@company.com" />
                    </div>
                    <div className="field-group">
                      <label>Phone Number *</label>
                      <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="field-group">
                      <label>Industry / Sector</label>
                      <select name="industry" value={formData.industry} onChange={handleChange}>
                        <option value="">Select Industry</option>
                        {["Manufacturing", "Chemical Processing", "Engineering & Metallurgy", "Textiles & Apparel", "Food Processing", "Healthcare & Pharma", "Construction & Real Estate", "Export Business", "Automotive", "Other"].map(i => (
                          <option key={i} value={i}>{i}</option>
                        ))}
                      </select>
                    </div>
                    <div className="field-group">
                      <label>Services Required</label>
                      <select name="service" value={formData.service} onChange={handleChange}>
                        <option value="">Select Service</option>
                        {["Carbon Footprint Assessment", "ESG Consulting", "CBAM Advisory", "BRSR Reporting", "EcoVadis Consulting", "GPCB Compliance", "ISO Certification", "Net Zero Strategy", "Multiple Services"].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="form-row-2">
                    <div className="field-group">
                      <label>Company Size</label>
                      <select name="companySize" value={formData.companySize} onChange={handleChange}>
                        <option value="">Select Size</option>
                        {["1–50 Employees", "51–200 Employees", "201–500 Employees", "500+ Employees", "Listed Company"].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div className="field-group">
                      <label>Preferred Consultation Mode</label>
                      <select name="mode" value={formData.mode} onChange={handleChange}>
                        <option value="">Select Mode</option>
                        {["Video Call", "Phone Call", "In-Person (Rajkot)", "In-Person (Bharuch)", "Email Exchange"].map(m => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="field-group">
                    <label>Tell Us About Your Requirement</label>
                    <textarea name="message" rows={4} value={formData.message} onChange={handleChange} placeholder="Describe your compliance challenges, specific certifications needed, or any regulatory deadlines..." />
                  </div>
                  {serverError && (
                    <p style={{ color: "#dc2626", fontSize: "14px", fontWeight: 600, margin: "10px 0" }}>
                      {serverError}
                    </p>
                  )}
                  <button type="submit" className="form-submit-btn" disabled={submitting}>
                    {submitting ? "Submitting..." : "Request Consultation"} <Send size={15} />
                  </button>
                  <p className="form-privacy-note">
                    🔒 Your information is secure and will never be shared with third parties. By submitting, you agree to our privacy policy. We typically respond within 24 business hours.
                  </p>
                </form>
              )}
            </div>

            {/* RIGHT – Office Cards */}
            <div className="offices-panel">
              <span className="sub-label">OUR OFFICES</span>
              <h2 className="panel-heading">Visit Us Across Gujarat</h2>
              <p className="panel-sub">We operate from two fully staffed offices in Gujarat, with virtual consultation available pan India.</p>

              <div className="offices-stack">
                {offices.map((o, idx) => (
                  <div
                    key={idx}
                    className={`office-glass-card ${o.isPrimary ? "primary-office" : ""} ${hoveredOffice === idx ? "hovered" : ""}`}
                    onMouseEnter={() => setHoveredOffice(idx)}
                    onMouseLeave={() => setHoveredOffice(null)}
                  >
                    {o.isPrimary && <div className="hq-badge">Headquarters</div>}
                    <div className="office-city-row">
                      <MapPin size={16} className="office-icon" />
                      <div>
                        <h4>{o.city} Office</h4>
                        <span className="office-state">{o.state}, India</span>
                      </div>
                    </div>
                    <div className="office-detail-rows">
                      <div className="odr"><MapPin size={13} /><span>{o.address}</span></div>
                      <div className="odr"><Phone size={13} /><a href={`tel:${o.phone}`}>{o.phone}</a></div>
                      <div className="odr"><Mail size={13} /><a href={`mailto:${o.email}`}>{o.email}</a></div>
                      <div className="odr"><Clock size={13} /><span>{o.hours}</span></div>
                    </div>
                    <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="maps-btn">
                      <MapPin size={13} /> Open in Google Maps
                    </a>
                  </div>
                ))}

                {/* Quick contact strip */}
                <div className="quick-contact-strip">
                  <div className="qc-item">
                    <Phone size={16} />
                    <div>
                      <span className="qc-label">Call Us Now</span>
                      <a href="tel:+917383918294" className="qc-val">+91-7383918294</a>
                    </div>
                  </div>
                  <div className="qc-divider" />
                  <div className="qc-item">
                    <Mail size={16} />
                    <div>
                      <span className="qc-label">Email Us</span>
                      <a href="mailto:info@greenmindsindia.in" className="qc-val">info@greenmindsindia.in</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ── WHY GREEN MINDS ──────────────────────────────────────── */}
        <section className="section-why-gm">
          <div className="ch-radial-1" style={{ opacity: 0.4 }} />
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-label">WHY CHOOSE US</span>
              <h2 className="section-h2">Why 250+ Businesses Trust Green Minds</h2>
              <p className="section-sub-p">India&apos;s leading ESG and environmental compliance consultancy — combining technical depth, global framework expertise, and on-ground execution.</p>
            </div>
            <div className="why-grid">
              {whyUs.map((w, idx) => (
                <div key={idx} className="why-card">
                  <div className="why-icon-box">{w.icon}</div>
                  <h4>{w.title}</h4>
                  <p>{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROCESS TIMELINE ─────────────────────────────────────── */}
        <section className="section-process">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-label">HOW WE WORK</span>
              <h2 className="section-h2">Our Consultation Process</h2>
              <p className="section-sub-p">A transparent, structured engagement model designed to get your business compliant and certified efficiently.</p>
            </div>

            <div className="process-layout">
              {/* Step selector */}
              <div className="process-steps-col">
                {timelineSteps.map((t, idx) => (
                  <button key={idx} onClick={() => setActiveTimeline(idx)} className={`process-step-btn ${activeTimeline === idx ? "active" : ""}`}>
                    <span className="ps-number">{t.step}</span>
                    <span className="ps-title">{t.title}</span>
                    <ChevronRight size={16} className="ps-arrow" />
                  </button>
                ))}
              </div>

              {/* Active step detail */}
              <div className="process-detail-box">
                <div className="pd-step-label">STEP {timelineSteps[activeTimeline].step}</div>
                <h3>{timelineSteps[activeTimeline].title}</h3>
                <p>{timelineSteps[activeTimeline].desc}</p>
                <div className="pd-progress-bar">
                  <div className="pd-progress-fill" style={{ width: `${((activeTimeline + 1) / timelineSteps.length) * 100}%` }} />
                </div>
                <span className="pd-progress-label">{activeTimeline + 1} of {timelineSteps.length} steps</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── INDUSTRIES WE SUPPORT ────────────────────────────────── */}
        <section className="section-industries">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-label">SECTOR COVERAGE</span>
              <h2 className="section-h2">Industries We Support</h2>
              <p className="section-sub-p">Specialized ESG and environmental compliance expertise across India&apos;s most regulated and export-intensive industrial sectors.</p>
            </div>

            <div className="industry-tabs-row">
              {industries.map((ind, idx) => (
                <button key={idx} onClick={() => setActiveIndustry(idx)} className={`ind-tab ${activeIndustry === idx ? "active" : ""}`}>
                  {ind.icon} {ind.name}
                </button>
              ))}
            </div>

            <div className="industry-detail-panel">
              <div className="ind-icon-large">{industries[activeIndustry].icon}</div>
              <div>
                <h4>{industries[activeIndustry].name}</h4>
                <p>{industries[activeIndustry].desc}</p>
              </div>
              <Link href="/contact#consultation-form" className="ind-cta-btn">
                Get Sector-Specific Proposal <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* ── INDIA PRESENCE MAP ───────────────────────────────────── */}
        <section className="section-india-map">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-label">OUR PRESENCE</span>
              <h2 className="section-h2">Serving Businesses Across India</h2>
            </div>

            <div className="map-presence-grid">
              <div className="map-visual-box">
                <div className="india-stylized-map">
                  <svg viewBox="0 0 400 480" fill="none" xmlns="http://www.w3.org/2000/svg" className="india-svg">
                    <path d="M200 30 L310 80 L360 160 L340 250 L290 320 L260 400 L200 450 L140 400 L110 320 L60 250 L40 160 L90 80 Z" fill="rgba(15,89,69,0.06)" stroke="rgba(15,89,69,0.15)" strokeWidth="2"/>
                    {/* Rajkot dot */}
                    <circle cx="135" cy="230" r="10" fill="#0f5945" opacity="0.9">
                      <animate attributeName="r" values="10;14;10" dur="2s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="135" cy="230" r="20" fill="#0f5945" opacity="0.15">
                      <animate attributeName="r" values="20;28;20" dur="2s" repeatCount="indefinite"/>
                    </circle>
                    <text x="148" y="226" fontSize="11" fill="#0f2112" fontWeight="700">Rajkot</text>
                    <text x="148" y="240" fontSize="9" fill="#64748b">HQ Office</text>

                    {/* Bharuch dot */}
                    <circle cx="175" cy="210" r="8" fill="#10b981" opacity="0.9">
                      <animate attributeName="r" values="8;11;8" dur="2.5s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="175" cy="210" r="16" fill="#10b981" opacity="0.12">
                      <animate attributeName="r" values="16;22;16" dur="2.5s" repeatCount="indefinite"/>
                    </circle>
                    <text x="187" y="206" fontSize="11" fill="#0f2112" fontWeight="700">Bharuch</text>
                    <text x="187" y="220" fontSize="9" fill="#64748b">Branch Office</text>

                    {/* Pan-India reach dots */}
                    {[
                      { cx: 240, cy: 140, city: "Delhi" },
                      { cx: 280, cy: 200, city: "Mumbai" },
                      { cx: 240, cy: 310, city: "Chennai" },
                      { cx: 200, cy: 270, city: "Hyderabad" },
                      { cx: 260, cy: 170, city: "Pune" },
                      { cx: 280, cy: 130, city: "Surat" },
                    ].map((d, i) => (
                      <g key={i}>
                        <circle cx={d.cx} cy={d.cy} r="4" fill="#c6f19d" stroke="#0f5945" strokeWidth="1.5" opacity="0.7" />
                        <text x={d.cx + 8} y={d.cy + 4} fontSize="8" fill="#64748b">{d.city}</text>
                      </g>
                    ))}
                  </svg>

                  <div className="map-legend">
                    <div className="legend-item"><span className="legend-dot hq" />Headquarters</div>
                    <div className="legend-item"><span className="legend-dot branch" />Branch Office</div>
                    <div className="legend-item"><span className="legend-dot reach" />Client Locations</div>
                  </div>
                </div>
              </div>

              <div className="map-office-details">
                {offices.map((o, idx) => (
                  <div key={idx} className="map-office-info-card">
                    <div className="moic-header">
                      {o.isPrimary && <span className="hq-tag">HQ</span>}
                      <h4>{o.city}</h4>
                    </div>
                    <p className="moic-addr">{o.address}</p>
                    <div className="moic-contacts">
                      <a href={`tel:${o.phone}`}><Phone size={12} /> {o.phone}</a>
                      <a href={`mailto:${o.email}`}><Mail size={12} /> {o.email}</a>
                    </div>
                    <a href={o.mapUrl} target="_blank" rel="noopener noreferrer" className="moic-map-btn">
                      View on Map <ChevronRight size={13} />
                    </a>
                  </div>
                ))}

                <div className="pan-india-reach-card">
                  <Globe size={24} className="pir-icon" />
                  <h4>Pan India Consulting</h4>
                  <p>Remote and virtual consulting services available across all 28 states and 8 union territories for ESG, BRSR, CBAM, and EcoVadis mandates.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQs ─────────────────────────────────────────────────── */}
        <section className="section-faqs-contact">
          <div className="container" style={{ maxWidth: "820px" }}>
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-label">FAQ</span>
              <h2 className="section-h2">Frequently Asked Questions</h2>
              <p className="section-sub-p">Everything you need to know before reaching out to Green Minds India.</p>
            </div>
            <div className="faq-list">
              {faqs.map((faq, idx) => (
                <div key={idx} className={`faq-item ${activeFaq === idx ? "open" : ""}`}>
                  <button className="faq-trigger" onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}>
                    <span>{faq.q}</span>
                    <span className="faq-plus">{activeFaq === idx ? "−" : "+"}</span>
                  </button>
                  <div className="faq-body">
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA BANNER (same as homepage) ─────────────────────── */}
        <ContactBanner />

        {/* ── FINAL CTA ─────────────────────────────────────────────── */}
        <section className="section-final-cta">
          <div className="fca-bg" />
          <div className="fca-particles">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="fca-particle" style={{
                left: `${(i * 17 + 5) % 100}%`,
                top: `${(i * 29 + 11) % 100}%`,
                animationDelay: `${(i * 0.3) % 4}s`,
                animationDuration: `${3 + ((i * 0.5) % 3)}s`
              }} />
            ))}
          </div>
          <div className="container fca-inner">
            <span className="pill-label-white">START YOUR JOURNEY</span>
            <h2 className="fca-h2">Ready to Start Your Sustainability Journey?</h2>
            <p className="fca-p">Speak with our experts and discover how Green Minds can help your business achieve regulatory compliance, improve ESG performance, and build a sustainable future.</p>
            <div className="fca-ctas">
              <a href="#consultation-form" className="cta-green">Book Free Consultation <ArrowRight size={15} /></a>
              <a href="tel:+917383918294" className="cta-white-outline"><Phone size={14} /> Call Now</a>
            </div>
            <div className="fca-trust-row">
              {["10+ Years", "250+ Projects", "100+ Certifications", "40+ Industries", "Pan India"].map(t => (
                <span key={t} className="fca-trust-chip">{t}</span>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />

      <style jsx global>{`
        /* ── DESIGN TOKENS ── */
        :root {
          --gm-primary: #0f2112;
          --gm-secondary: #0f5945;
          --gm-accent: #c6f19d;
          --gm-border: rgba(15,89,69,0.12);
          --gm-muted: #64748b;
          --gm-shadow: 0 10px 30px rgba(15,33,18,0.05);
          --gm-card-bg: rgba(255,255,255,0.7);
        }
        .container { width: 100%; max-width: 1200px; margin: 0 auto; padding: 0 24px; }

        /* ── HERO ── */
        .contact-hero {
          position: relative; overflow: hidden;
          background: #f8fdf9;
          padding: 80px 0 100px;
          border-bottom: 1px solid var(--gm-border);
        }
        .ch-dot-grid {
          position: absolute; inset: 0; z-index: 0;
          background-image: radial-gradient(circle, rgba(15,89,69,0.08) 1px, transparent 1px);
          background-size: 28px 28px;
        }
        .ch-radial-1 {
          position: absolute; top: -100px; left: -100px; width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(198,241,157,0.18) 0%, transparent 70%);
          z-index: 0; pointer-events: none;
        }
        .ch-radial-2 {
          position: absolute; bottom: -80px; right: -80px; width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(15,89,69,0.06) 0%, transparent 70%);
          z-index: 0; pointer-events: none;
        }
        .contact-hero-inner {
          position: relative; z-index: 2;
          display: grid; grid-template-columns: 1fr;
          gap: 60px; align-items: center;
        }
        @media (min-width: 992px) {
          .contact-hero-inner { grid-template-columns: 1.15fr 0.85fr; }
        }
        .ch-left { display: flex; flex-direction: column; gap: 24px; }
        .pill-label {
          display: inline-block; font-size: 10.5px; font-weight: 800; letter-spacing: 2px;
          text-transform: uppercase; color: var(--gm-secondary);
          background: rgba(15,89,69,0.07); border: 1px solid rgba(15,89,69,0.12);
          border-radius: 9999px; padding: 5px 14px; align-self: flex-start;
        }
        .ch-h1 {
          font-size: clamp(36px, 5.5vw, 56px); font-family: 'Outfit', sans-serif;
          font-weight: 900; line-height: 1.1; letter-spacing: -1.5px;
          color: var(--gm-primary); margin: 0;
        }

        .ch-sub { font-size: 16.5px; line-height: 1.65; color: var(--gm-muted); margin: 0; }
        .ch-ctas { display: flex; gap: 14px; flex-wrap: wrap; }
        .cta-green {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--gm-secondary); color: #fff;
          font-weight: 700; font-size: 14px; padding: 14px 28px;
          border-radius: 9999px; border: 1px solid var(--gm-secondary);
          box-shadow: 0 4px 18px rgba(15,89,69,0.18); transition: all 250ms ease;
          text-decoration: none;
        }
        .cta-green:hover { background: var(--gm-primary); transform: translateY(-2px); }
        .cta-outline {
          display: inline-flex; align-items: center; gap: 8px;
          background: transparent; color: var(--gm-primary);
          font-weight: 700; font-size: 14px; padding: 14px 28px;
          border-radius: 9999px; border: 1px solid var(--gm-border);
          transition: all 250ms ease; text-decoration: none;
        }
        .cta-outline:hover { border-color: var(--gm-secondary); background: rgba(15,89,69,0.03); }
        .trust-badges-row { display: flex; flex-wrap: wrap; gap: 10px; }
        .trust-badge {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 12px; font-weight: 650; color: var(--gm-primary);
          background: #fff; border: 1px solid var(--gm-border);
          padding: 6px 14px; border-radius: 9999px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.03);
        }

        /* Hero right / image composition */
        .ch-right { position: relative; height: 480px; }
        .ch-img-stack { position: absolute; inset: 0; border-radius: 24px; overflow: hidden; }
        .ch-img-main {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; border-radius: 24px;
        }
        .ch-img-secondary {
          position: absolute; right: 16px; bottom: 16px; width: 160px; height: 120px;
          object-fit: cover; border-radius: 14px;
          border: 3px solid #fff; box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }
        .ch-img-overlay {
          position: absolute; inset: 0; border-radius: 24px;
          background: linear-gradient(to top, rgba(15,33,18,0.2), transparent 60%);
        }
        .ch-float-card {
          position: absolute; z-index: 10;
          background: rgba(255,255,255,0.88); backdrop-filter: blur(14px);
          border: 1px solid rgba(198,241,157,0.5); border-radius: 14px;
          padding: 10px 16px; display: flex; align-items: center; gap: 10px;
          box-shadow: 0 6px 24px rgba(15,33,18,0.08);
          animation: floatCard 4s ease-in-out infinite;
        }
        .ch-float-card:nth-child(1) { animation-delay: 0s; }
        .ch-float-card:nth-child(2) { animation-delay: 0.8s; }
        .ch-float-card:nth-child(3) { animation-delay: 1.6s; }
        .ch-float-card:nth-child(4) { animation-delay: 2.4s; }
        .ch-float-card:nth-child(5) { animation-delay: 3.2s; }
        @keyframes floatCard {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .fc-1 { top: 24px; left: -16px; }
        .fc-2 { top: 110px; right: -16px; }
        .fc-3 { top: 200px; left: -16px; }
        .fc-4 { bottom: 120px; right: -16px; }
        .fc-5 { bottom: 36px; left: 40px; }
        .fc-icon { color: #10b981; display: flex; }
        .fc-text { font-size: 12.5px; font-weight: 750; color: var(--gm-primary); white-space: nowrap; }

        /* ── FORM + OFFICES ── */
        .section-form-offices {
          padding: 100px 0;
          background: #ffffff;
          border-bottom: 1px solid var(--gm-border);
        }
        .fo-grid {
          display: grid; grid-template-columns: 1fr; gap: 60px;
        }
        @media (min-width: 992px) {
          .fo-grid { grid-template-columns: 1.2fr 0.8fr; gap: 80px; }
        }
        .sub-label {
          display: block; font-size: 10.5px; font-weight: 800; letter-spacing: 2px;
          text-transform: uppercase; color: var(--gm-secondary); margin-bottom: 8px;
        }
        .panel-heading {
          font-size: clamp(24px, 3.5vw, 32px); font-family: 'Outfit', sans-serif;
          font-weight: 850; color: var(--gm-primary); letter-spacing: -0.5px; margin: 0 0 10px;
        }
        .panel-sub { font-size: 15px; line-height: 1.6; color: var(--gm-muted); margin: 0 0 32px; }

        /* Form */
        .consult-form { display: flex; flex-direction: column; gap: 20px; }
        .form-row-2 { display: grid; grid-template-columns: 1fr; gap: 16px; }
        @media (min-width: 640px) { .form-row-2 { grid-template-columns: 1fr 1fr; } }
        .field-group { display: flex; flex-direction: column; gap: 6px; }
        .field-group label { font-size: 12.5px; font-weight: 750; color: var(--gm-primary); }
        .field-group input, .field-group select, .field-group textarea {
          width: 100%; padding: 12px 16px;
          border: 1.5px solid var(--gm-border); border-radius: 12px;
          font-size: 14px; color: var(--gm-primary); background: #fafafa;
          transition: all 200ms ease; outline: none; font-family: inherit;
          box-sizing: border-box;
        }
        .field-group input:focus, .field-group select:focus, .field-group textarea:focus {
          border-color: var(--gm-secondary); background: #fff;
          box-shadow: 0 0 0 3px rgba(15,89,69,0.08);
        }
        .field-group textarea { resize: vertical; min-height: 100px; }
        .form-submit-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 10px;
          background: var(--gm-secondary); color: #fff; font-weight: 750; font-size: 15px;
          padding: 16px 32px; border-radius: 9999px; border: none; cursor: pointer;
          transition: all 250ms ease; box-shadow: 0 4px 18px rgba(15,89,69,0.2);
        }
        .form-submit-btn:hover { background: var(--gm-primary); transform: translateY(-2px); }
        .form-privacy-note { font-size: 12px; color: var(--gm-muted); line-height: 1.5; }
        .form-success-state {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 16px; padding: 60px 20px; text-align: center;
          background: rgba(16,185,129,0.04); border: 1px dashed rgba(16,185,129,0.3);
          border-radius: 20px; min-height: 320px;
        }
        .form-success-state h3 { font-size: 24px; font-weight: 850; color: var(--gm-primary); margin: 0; }
        .form-success-state p { font-size: 15px; color: var(--gm-muted); max-width: 360px; }

        /* Office Cards */
        .offices-stack { display: flex; flex-direction: column; gap: 20px; }
        .office-glass-card {
          background: #fafafa; border: 1px solid var(--gm-border); border-radius: 20px;
          padding: 28px; transition: all 300ms ease; position: relative; overflow: hidden;
        }
        .office-glass-card.hovered {
          border-color: rgba(15,89,69,0.3); transform: translateY(-3px);
          box-shadow: var(--gm-shadow); background: #fff;
        }
        .office-glass-card.primary-office { border-color: rgba(15,89,69,0.2); }
        .hq-badge {
          position: absolute; top: 16px; right: 16px;
          font-size: 9.5px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px;
          color: var(--gm-secondary); background: rgba(15,89,69,0.07);
          padding: 4px 10px; border-radius: 9999px;
        }
        .office-city-row { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 16px; }
        .office-icon { color: var(--gm-secondary); flex-shrink: 0; margin-top: 2px; }
        .office-city-row h4 { font-size: 17px; font-weight: 850; color: var(--gm-primary); margin: 0 0 2px; }
        .office-state { font-size: 12px; font-weight: 650; color: var(--gm-muted); }
        .office-detail-rows { display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px; }
        .odr {
          display: flex; align-items: flex-start; gap: 10px;
          font-size: 13px; color: var(--gm-muted); line-height: 1.5;
        }
        .odr svg { flex-shrink: 0; color: var(--gm-secondary); margin-top: 2px; }
        .odr a { color: var(--gm-secondary); font-weight: 650; text-decoration: none; }
        .odr a:hover { color: var(--gm-primary); }
        .maps-btn {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 12.5px; font-weight: 750; color: var(--gm-secondary);
          background: rgba(15,89,69,0.06); border: 1px solid rgba(15,89,69,0.12);
          padding: 8px 16px; border-radius: 9999px; transition: all 200ms ease;
          text-decoration: none;
        }
        .maps-btn:hover { background: rgba(15,89,69,0.12); color: var(--gm-primary); }
        .quick-contact-strip {
          display: flex; align-items: center; gap: 0;
          background: var(--gm-primary); border-radius: 16px; padding: 20px 24px;
        }
        .qc-item { display: flex; align-items: center; gap: 12px; flex: 1; }
        .qc-item svg { color: var(--gm-accent); flex-shrink: 0; }
        .qc-label { display: block; font-size: 10px; font-weight: 700; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 1px; }
        .qc-val { display: block; font-size: 13.5px; font-weight: 750; color: #fff; text-decoration: none; }
        .qc-val:hover { color: var(--gm-accent); }
        .qc-divider { width: 1px; height: 40px; background: rgba(255,255,255,0.12); margin: 0 24px; }

        /* ── WHY SECTION ── */
        .section-why-gm {
          padding: 100px 0;
          background: radial-gradient(circle at 50% 50%, rgba(198,241,157,0.07) 0%, transparent 70%), #fafafa;
          border-bottom: 1px solid var(--gm-border);
          position: relative; overflow: hidden;
        }
        .section-h2 {
          font-size: clamp(26px, 4vw, 38px); font-family: 'Outfit', sans-serif;
          font-weight: 850; color: var(--gm-primary); letter-spacing: -0.5px; margin: 0 0 12px;
        }
        .section-sub-p { font-size: 16px; line-height: 1.65; color: var(--gm-muted); max-width: 680px; margin: 0 auto; }
        .why-grid {
          display: grid; grid-template-columns: 1fr; gap: 20px;
        }
        @media (min-width: 768px) { .why-grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 992px) { .why-grid { grid-template-columns: 1fr 1fr 1fr; } }
        .why-card {
          background: #fff; border: 1px solid var(--gm-border); border-radius: 20px;
          padding: 28px; transition: all 300ms ease; position: relative; overflow: hidden;
        }
        .why-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, var(--gm-secondary), var(--gm-accent));
          opacity: 0; transition: opacity 300ms ease;
        }
        .why-card:hover { transform: translateY(-4px); box-shadow: var(--gm-shadow); border-color: rgba(15,89,69,0.25); }
        .why-card:hover::before { opacity: 1; }
        .why-icon-box {
          width: 48px; height: 48px; border-radius: 14px;
          background: rgba(15,89,69,0.07); color: var(--gm-secondary);
          display: flex; align-items: center; justify-content: center; margin-bottom: 16px;
          transition: all 300ms ease;
        }
        .why-card:hover .why-icon-box { background: var(--gm-secondary); color: #fff; }
        .why-card h4 { font-size: 17px; font-weight: 850; color: var(--gm-primary); margin: 0 0 10px; font-family: 'Outfit', sans-serif; }
        .why-card p { font-size: 14px; line-height: 1.6; color: var(--gm-muted); margin: 0; }

        /* ── PROCESS ── */
        .section-process {
          padding: 100px 0; background: #ffffff;
          border-bottom: 1px solid var(--gm-border);
        }
        .process-layout {
          display: grid; grid-template-columns: 1fr; gap: 40px;
        }
        @media (min-width: 992px) { .process-layout { grid-template-columns: 0.85fr 1.15fr; gap: 60px; align-items: start; } }
        .process-steps-col { display: flex; flex-direction: column; gap: 8px; }
        .process-step-btn {
          display: flex; align-items: center; gap: 16px;
          background: #fafafa; border: 1px solid var(--gm-border); border-radius: 14px;
          padding: 18px 20px; cursor: pointer; text-align: left;
          transition: all 250ms ease; outline: none; width: 100%;
        }
        .process-step-btn:hover { border-color: rgba(15,89,69,0.3); background: #fff; }
        .process-step-btn.active {
          background: var(--gm-secondary); border-color: var(--gm-secondary);
          box-shadow: 0 4px 18px rgba(15,89,69,0.2);
        }
        .ps-number {
          font-size: 13px; font-weight: 900; color: var(--gm-secondary);
          transition: color 200ms ease; flex-shrink: 0;
        }
        .process-step-btn.active .ps-number { color: rgba(255,255,255,0.6); }
        .ps-title { font-size: 14.5px; font-weight: 750; color: var(--gm-primary); flex: 1; transition: color 200ms ease; }
        .process-step-btn.active .ps-title { color: #fff; }
        .ps-arrow { color: var(--gm-muted); transition: all 200ms ease; }
        .process-step-btn.active .ps-arrow { color: rgba(255,255,255,0.5); }
        .process-detail-box {
          background: #fafafa; border: 1px solid var(--gm-border); border-radius: 24px;
          padding: 40px; position: sticky; top: 100px;
        }
        .pd-step-label { font-size: 10px; font-weight: 850; color: var(--gm-secondary); letter-spacing: 2px; margin-bottom: 12px; }
        .process-detail-box h3 { font-size: 22px; font-weight: 850; color: var(--gm-primary); margin: 0 0 16px; font-family: 'Outfit', sans-serif; }
        .process-detail-box p { font-size: 15.5px; line-height: 1.7; color: var(--gm-muted); margin: 0 0 28px; }
        .pd-progress-bar { width: 100%; height: 5px; background: rgba(15,89,69,0.1); border-radius: 9999px; overflow: hidden; margin-bottom: 10px; }
        .pd-progress-fill { height: 100%; background: linear-gradient(90deg, var(--gm-secondary), #10b981); border-radius: 9999px; transition: width 400ms ease; }
        .pd-progress-label { font-size: 11.5px; color: var(--gm-muted); font-weight: 650; }

        /* ── INDUSTRIES ── */
        .section-industries {
          padding: 100px 0;
          background: radial-gradient(circle at 0% 50%, rgba(16,185,129,0.05) 0%, transparent 50%), #fafafa;
          border-bottom: 1px solid var(--gm-border);
        }
        .industry-tabs-row {
          display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-bottom: 40px;
        }
        .ind-tab {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 13px; font-weight: 700; color: var(--gm-primary);
          background: #fff; border: 1px solid var(--gm-border); border-radius: 9999px;
          padding: 10px 20px; cursor: pointer; transition: all 200ms ease;
        }
        .ind-tab:hover { border-color: rgba(15,89,69,0.3); }
        .ind-tab.active { background: var(--gm-secondary); color: #fff; border-color: var(--gm-secondary); box-shadow: 0 4px 14px rgba(15,89,69,0.18); }
        .ind-tab svg { opacity: 0.7; }
        .ind-tab.active svg { opacity: 1; }
        .industry-detail-panel {
          background: #fff; border: 1px solid var(--gm-border); border-radius: 24px;
          padding: 40px; display: flex; flex-wrap: wrap; align-items: center; gap: 24px;
          box-shadow: var(--gm-shadow);
        }
        .ind-icon-large {
          width: 64px; height: 64px; border-radius: 18px;
          background: rgba(15,89,69,0.07); color: var(--gm-secondary);
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .industry-detail-panel h4 { font-size: 20px; font-weight: 850; color: var(--gm-primary); margin: 0 0 8px; font-family: 'Outfit', sans-serif; }
        .industry-detail-panel p { font-size: 15px; line-height: 1.6; color: var(--gm-muted); margin: 0; }
        .ind-cta-btn {
          display: inline-flex; align-items: center; gap: 8px; margin-left: auto;
          font-size: 13.5px; font-weight: 750; color: var(--gm-secondary);
          background: rgba(15,89,69,0.06); border: 1px solid rgba(15,89,69,0.15);
          padding: 12px 22px; border-radius: 9999px; transition: all 200ms ease;
          text-decoration: none; white-space: nowrap;
        }
        .ind-cta-btn:hover { background: var(--gm-secondary); color: #fff; }

        /* ── INDIA MAP ── */
        .section-india-map {
          padding: 100px 0; background: #ffffff;
          border-bottom: 1px solid var(--gm-border);
        }
        .map-presence-grid {
          display: grid; grid-template-columns: 1fr; gap: 60px; align-items: start;
        }
        @media (min-width: 992px) { .map-presence-grid { grid-template-columns: 1fr 1fr; } }
        .map-visual-box {
          background: #fafafa; border: 1px solid var(--gm-border); border-radius: 24px;
          padding: 40px; display: flex; justify-content: center;
        }
        .india-stylized-map { position: relative; width: 100%; max-width: 400px; }
        .india-svg { width: 100%; height: auto; }
        .map-legend {
          display: flex; flex-wrap: wrap; gap: 16px; margin-top: 24px; justify-content: center;
        }
        .legend-item { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 650; color: var(--gm-muted); }
        .legend-dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
        .legend-dot.hq { background: #0f5945; }
        .legend-dot.branch { background: #10b981; }
        .legend-dot.reach { background: #c6f19d; border: 1px solid #0f5945; }
        .map-office-details { display: flex; flex-direction: column; gap: 20px; }
        .map-office-info-card {
          background: #fafafa; border: 1px solid var(--gm-border); border-radius: 20px;
          padding: 24px; transition: all 300ms ease;
        }
        .map-office-info-card:hover { border-color: rgba(15,89,69,0.3); box-shadow: var(--gm-shadow); }
        .moic-header { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
        .hq-tag {
          font-size: 9.5px; font-weight: 800; letter-spacing: 1px;
          color: var(--gm-secondary); background: rgba(15,89,69,0.08);
          padding: 3px 8px; border-radius: 6px;
        }
        .moic-header h4 { font-size: 17px; font-weight: 850; color: var(--gm-primary); margin: 0; font-family: 'Outfit', sans-serif; }
        .moic-addr { font-size: 13px; line-height: 1.6; color: var(--gm-muted); margin: 0 0 12px; }
        .moic-contacts { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
        .moic-contacts a {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 13px; font-weight: 650; color: var(--gm-secondary); text-decoration: none;
        }
        .moic-contacts a:hover { color: var(--gm-primary); }
        .moic-map-btn {
          display: inline-flex; align-items: center; gap: 5px;
          font-size: 12px; font-weight: 750; color: var(--gm-secondary);
          text-decoration: none; transition: color 200ms ease;
        }
        .moic-map-btn:hover { color: var(--gm-primary); }
        .pan-india-reach-card {
          background: linear-gradient(135deg, rgba(15,89,69,0.04), rgba(198,241,157,0.08));
          border: 1px solid rgba(15,89,69,0.1); border-radius: 20px; padding: 28px;
        }
        .pir-icon { color: var(--gm-secondary); margin-bottom: 12px; }
        .pan-india-reach-card h4 { font-size: 17px; font-weight: 850; color: var(--gm-primary); margin: 0 0 10px; font-family: 'Outfit', sans-serif; }
        .pan-india-reach-card p { font-size: 14px; line-height: 1.6; color: var(--gm-muted); margin: 0; }

        /* ── FAQs ── */
        .section-faqs-contact {
          padding: 100px 0; background: #fafafa;
          border-bottom: 1px solid var(--gm-border);
        }
        .faq-list { display: flex; flex-direction: column; gap: 12px; }
        .faq-item {
          background: #fff; border: 1px solid var(--gm-border); border-radius: 16px;
          overflow: hidden; transition: all 300ms ease;
        }
        .faq-item.open { border-color: rgba(15,89,69,0.25); box-shadow: var(--gm-shadow); }
        .faq-trigger {
          width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 20px;
          padding: 22px 24px; background: transparent; border: none; cursor: pointer;
          text-align: left; outline: none;
        }
        .faq-trigger span:first-child { font-size: 15.5px; font-weight: 750; color: var(--gm-primary); line-height: 1.4; }
        .faq-plus { font-size: 22px; font-weight: 300; color: var(--gm-secondary); flex-shrink: 0; transition: transform 250ms ease; }
        .faq-item.open .faq-plus { transform: rotate(45deg); }
        .faq-body {
          max-height: 0; overflow: hidden;
          transition: max-height 350ms cubic-bezier(0.25, 1, 0.5, 1);
        }
        .faq-item.open .faq-body { max-height: 300px; }
        .faq-body p { padding: 0 24px 22px; font-size: 14.5px; line-height: 1.65; color: var(--gm-muted); margin: 0; }

        /* ── NEWSLETTER ── */
        .section-newsletter {
          padding: 80px 0;
          background: linear-gradient(135deg, #0f2112, #0f5945);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .newsletter-inner {
          display: grid; grid-template-columns: 1fr; gap: 48px; align-items: center;
        }
        @media (min-width: 992px) { .newsletter-inner { grid-template-columns: 1fr 1fr; } }
        .pill-label-dark {
          display: inline-block; font-size: 10px; font-weight: 800; letter-spacing: 2px;
          text-transform: uppercase; color: var(--gm-accent);
          background: rgba(198,241,157,0.1); border: 1px solid rgba(198,241,157,0.2);
          border-radius: 9999px; padding: 5px 14px; margin-bottom: 16px;
        }
        .nl-left h2 { font-size: clamp(22px, 3.5vw, 30px); font-family: 'Outfit', sans-serif; font-weight: 850; color: #fff; margin: 0 0 12px; }
        .nl-left p { font-size: 15px; line-height: 1.65; color: rgba(255,255,255,0.65); margin: 0; }
        .nl-form { display: flex; gap: 0; border-radius: 12px; overflow: hidden; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); }
        .nl-form input {
          flex: 1; padding: 14px 20px; background: transparent; border: none; outline: none;
          color: #fff; font-size: 14px; font-family: inherit;
        }
        .nl-form input::placeholder { color: rgba(255,255,255,0.45); }
        .nl-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--gm-accent); color: var(--gm-primary); font-weight: 750; font-size: 13.5px;
          padding: 14px 24px; border: none; cursor: pointer; transition: all 200ms ease; white-space: nowrap;
        }
        .nl-btn:hover { background: #d4f5a4; }
        .nl-privacy { font-size: 12px; color: rgba(255,255,255,0.4); margin-top: 12px; }

        /* ── FINAL CTA ── */
        .section-final-cta {
          position: relative; padding: 120px 0;
          background: #060f09; overflow: hidden;
          display: flex; align-items: center; justify-content: center;
        }
        .fca-bg {
          position: absolute; inset: 0;
          background: radial-gradient(circle at 80% 80%, rgba(16,185,129,0.15) 0%, transparent 60%),
                      radial-gradient(circle at 20% 20%, rgba(198,241,157,0.1) 0%, transparent 60%),
                      url('https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1400&q=60') center/cover;
          opacity: 0.35;
          z-index: 0;
        }
        .fca-particles { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
        .fca-particle {
          position: absolute; width: 3px; height: 3px; border-radius: 50%;
          background: rgba(198,241,157,0.5);
          animation: particleFloat linear infinite;
        }
        @keyframes particleFloat {
          0% { transform: translateY(0) scale(1); opacity: 0.6; }
          50% { transform: translateY(-30px) scale(1.2); opacity: 1; }
          100% { transform: translateY(0) scale(1); opacity: 0.6; }
        }
        .fca-inner {
          position: relative; z-index: 2; text-align: center; max-width: 820px;
          display: flex; flex-direction: column; align-items: center; gap: 20px;
        }
        .pill-label-white {
          display: inline-block; font-size: 10px; font-weight: 800; letter-spacing: 2px;
          text-transform: uppercase; color: var(--gm-accent);
          background: rgba(198,241,157,0.1); border: 1px solid rgba(198,241,157,0.2);
          border-radius: 9999px; padding: 5px 14px;
        }
        .fca-h2 { font-size: clamp(30px, 5vw, 46px); font-family: 'Outfit', sans-serif; font-weight: 900; color: #fff; line-height: 1.1; letter-spacing: -1px; margin: 0; }
        .fca-p { font-size: 16.5px; line-height: 1.65; color: rgba(255,255,255,0.65); max-width: 620px; margin: 0; }
        .fca-ctas { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; }
        .cta-white-outline {
          display: inline-flex; align-items: center; gap: 8px;
          background: transparent; color: #fff; font-weight: 700; font-size: 14px;
          padding: 14px 28px; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.25);
          transition: all 250ms ease; text-decoration: none;
        }
        .cta-white-outline:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.5); }
        .fca-trust-row { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
        .fca-trust-chip {
          font-size: 12px; font-weight: 700; color: rgba(255,255,255,0.7);
          background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1);
          padding: 6px 16px; border-radius: 9999px;
        }
      `}</style>
    </>
  );
}
