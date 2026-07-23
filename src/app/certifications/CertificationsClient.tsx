"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  Award,
  CheckCircle2,
  ArrowRight,
  Check,
  X,
  Globe,
  Download,
  ChevronRight
} from "lucide-react";

export interface PublicCertification {
  title: string;
  image: string;
  desc: string;
  benefits: string;
  industries: string;
  link: string;
}

interface CertificationsClientProps {
  certifications: PublicCertification[];
  sectionHeading: string;
}

export default function CertificationsClient({
  certifications,
  sectionHeading,
}: CertificationsClientProps) {
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const [activeJourneyStep, setActiveJourneyStep] = useState<number>(0);
  const [activeTimelineStep, setActiveTimelineStep] = useState<number>(0);
  const [activeIndustrySlide, setActiveIndustrySlide] = useState<number>(0);

  const journeySteps = [
    { title: "Gap Assessment", desc: "We evaluate your current policies, data tracking templates, and site operations against target guidelines.", status: "Phase 1" },
    { title: "Documentation", desc: "Our engineers prepare audit-ready manuals, carbon worksheets, HSE codes, and consent documents.", status: "Phase 2" },
    { title: "Implementation", desc: "We deploy monitoring tools, train operating crews, and run internal mock audits.", status: "Phase 3" },
    { title: "Verification", desc: "We coordinate with accredited external verifiers and support your team through the final audit.", status: "Phase 4" }
  ];

  const timelineSteps = [
    { title: "Initial Consultation", duration: "Week 1", desc: "Mapping compliance requirements, selecting target certifications, and defining scope boundaries." },
    { title: "Compliance Gap Assessment", duration: "Week 2", desc: "Auditing plant hardware, utility records, and policy manuals to identify alignment gaps." },
    { title: "Documentation Preparation", duration: "Week 3-4", desc: "Drafting custom environmental manuals, standard operating procedures, and ESG files." },
    { title: "Process Implementation", duration: "Week 5-6", desc: "Deploying data tracking systems and training internal staff on new compliance metrics." },
    { title: "Internal Audit", duration: "Week 7", desc: "Running simulated audit loops to verify system performance and fix any compliance failures." },
    { title: "External Certification Support", duration: "Week 8", desc: "Liaising with accredited certification verifiers and managing validation paperwork." },
    { title: "Ongoing Compliance & Renewal", duration: "Continuous", desc: "Providing quarterly data checks and managing annual certification renewals." }
  ];

  const benefitsList = [
    { title: "Stronger ESG Performance", desc: "Align corporate operations with leading ESG frameworks (GRI, SASB, BRSR) to secure institutional trust." },
    { title: "Global Market Access", desc: "Fulfill strict supplier codes mandated by international buyers, expanding commercial export routes." },
    { title: "Regulatory Compliance", desc: "Ensure absolute compliance with GPCB, SEBI, and Central Pollution Control Board mandates to avoid closures." },
    { title: "Increased Customer Trust", desc: "Differentiate your products in competitive markets by presenting verified eco-credentials and medals." },
    { title: "Improved Operational Efficiency", desc: "Standardizing waste, water, and energy protocols cuts monthly operating overheads and resources waste." },
    { title: "Export Readiness", desc: "Navigate border regulations like EU's CBAM seamlessly with ISO-verified embedded carbon accounts." },
    { title: "Competitive Advantage", desc: "Stand out in domestic and international RFPs as a certified sustainable supplier." },
    { title: "Better Investor Confidence", desc: "Qualify for green financing structures, sustainability bonds, and discounted corporate capital." }
  ];

  const industriesList = [
    { name: "Manufacturing", challenge: "Resource-intensive boiler units, raw material tracking, and GPCB consent approvals.", solution: "ISO 14001 EMS integration & GPCB CTO consent compliance.", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80" },
    { name: "Chemical Processing", challenge: "Wastewater effluent limits, hazardous waste logs, and strict pollution control guidelines.", solution: "ETP adequacy reports, TSDF hazardous waste audits & GPCB consents.", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80" },
    { name: "Engineering & Metallurgy", challenge: "High heat furnaces, carbon-heavy processes, and EU CBAM border boundary taxes.", solution: "ISO 14064 GHG verification & CBAM embedded carbon dossiers.", image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80" },
    { name: "Textiles & Apparel", challenge: "Supply-chain chemical management, zero liquid discharge mandates, and EcoVadis audits.", solution: "EcoVadis Silver/Gold medal compliance & wastewater recycle metrics.", image: "https://images.unsplash.com/photo-1558191053-c03db2757e3d?auto=format&fit=crop&w=800&q=80" },
    { name: "Pharmaceuticals", challenge: "HVAC energy demands, environmental clearances, and raw solvent footprint tracing.", solution: "Scope 1 & 2 carbon footprint checks & GPCB operating clearances.", image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=800&q=80" },
    { name: "Export Businesses", challenge: "Retaining global buyers demanding verified sustainability performance scorecards.", solution: "EcoVadis scorecard filing & ISO 14064 carbon inventory seals.", image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80" }
  ];

  const faqs = [
    { q: "Which certifications does Green Minds India support?", a: "We support ISO 14064 (GHG carbon accounting), ISO 14001 (EMS), EcoVadis Rating Scorecards, SEBI BRSR Core Disclosures, and GPCB operating clearances (CTE & CTO)." },
    { q: "How long does the certification process take?", a: "A standard compliance audit and certification file preparation takes between 6 to 12 weeks, depending on data availability and the type of certification." },
    { q: "Which industries require ISO 14001?", a: "ISO 14001 is highly recommended for chemicals, metal casting, textile printing, engineering, construction, and any manufacturing units looking to reduce waste." },
    { q: "What is EcoVadis and why is it important?", a: "EcoVadis is a global platform that evaluates company sustainability across environment, labor, ethics, and procurement. High scores (Gold/Silver) are mandated by global buyers." },
    { q: "What is BRSR and who needs it?", a: "SEBI BRSR (Business Responsibility and Sustainability Reporting) is a mandatory ESG reporting format for the top 1,000 listed firms in India, expanding to supply chain partners." },
    { q: "Which certification is best for exporters?", a: "Exporters benefit most from ISO 14064 carbon audits (for CBAM customs clearance) and EcoVadis rating scorecards (for vendor approvals)." },
    { q: "What documents are required to begin?", a: "Typically, utility invoices (fuel and electricity), waste disposal sheets, GPCB CTE/CTO consent copies, and written labor codes." },
    { q: "How does Green Minds help with implementation?", a: "We provide end-to-end support: from mapping baseline gaps, drafting customized policy manuals, compiling metrics, to coordinating with third-party verification auditors." }
  ];

  return (
    <>
      <Header />

      <main style={{ background: "#ffffff", paddingTop: "88px" }}>
        
        {/* CINEMATIC HERO SECTION */}
        <section className="certifications-hero">
          <div className="container">
            <div className="hero-split-grid">
              
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
                <span className="section-label-glow">CERTIFICATIONS & COMPLIANCE</span>
                <h1 className="hero-editorial-h1">
                  Helping Businesses Achieve <span className="hero-accent gradient-heading">Validated Excellence</span>
                </h1>
                <p className="hero-editorial-p">
                  Green Minds supports your organization throughout the entire compliance lifecycle—from gap analysis and documentation to implementation and successful certification. Fulfill buyer mandates, reduce trade risks, and secure premium ESG ratings.
                </p>
                <div className="hero-ctas-row">
                  <a href="#portfolio" className="btn-primary-glow">
                    Explore Certifications
                  </a>
                  <Link href="/contact" className="btn-secondary-outline">
                    Talk to an Expert
                  </Link>
                </div>
              </div>

              <div className="hero-visual-wrapper">
                <div className="hero-main-image-container">
                  <Image 
                    src="/images/iso_certification_hero.png" 
                    alt="International sustainability certification and audit log screen" 
                    fill
                    priority
                    style={{ objectFit: "cover", borderRadius: "24px" }}
                  />
                  <div className="hero-visual-overlay" />
                </div>

                <div className="floating-glass-card card-top-left">
                  <div className="card-icon-indicator scope-1-color"><CheckCircle2 size={14} /></div>
                  <div>
                    <span className="card-lbl">Framework</span>
                    <span className="card-val">ESG Ready</span>
                  </div>
                </div>

                <div className="floating-glass-card card-mid-right">
                  <div className="card-icon-indicator scope-2-color"><Award size={14} /></div>
                  <div>
                    <span className="card-lbl">EMS Standard</span>
                    <span className="card-val">ISO Certified</span>
                  </div>
                </div>

                <div className="floating-glass-card card-bottom-left">
                  <div className="card-icon-indicator scope-3-color"><Globe size={14} /></div>
                  <div>
                    <span className="card-lbl">Global Trade</span>
                    <span className="card-val">Export Ready</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 1: WHY CERTIFICATIONS MATTER */}
        <section className="section-why-matters">
          <div className="container">
            <div className="why-matters-split-grid">
              
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
                <span className="sub-tag-line">MARKET TRUST</span>
                <h2 className="section-heading">Why Environmental Credentials Matter</h2>
                <div className="editorial-paragraphs">
                  <p>
                    Verified sustainability certifications are no longer just optional marketing badges. Global buyers, financial lenders, and state regulators require auditable proof of emissions, waste treatment, and safety protocols before signing vendor agreements or issuing capital.
                  </p>
                  <p>
                    Obtaining ISO, GPCB, and EcoVadis credentials establishes regulatory trust, mitigates trade tariff penalties, and unlocks institutional investment pools for mid-sized manufacturers and exporters.
                  </p>
                </div>
              </div>

              <div className="infographic-container-box">
                <h4 className="infographic-title">Our Certification Journey</h4>
                <p className="infographic-subtitle">Interactive 4-step compliance lifecycle</p>

                <div className="journey-indicators-row">
                  {journeySteps.map((step, idx) => (
                    <button 
                      key={idx} 
                      className={`journey-step-btn ${activeJourneyStep === idx ? "active" : ""}`}
                      onClick={() => setActiveJourneyStep(idx)}
                    >
                      {step.title}
                    </button>
                  ))}
                </div>

                <div className="infographic-display-screen">
                  <div className="infographic-slide-content">
                    <div className="slide-badge scope-1-bg">{journeySteps[activeJourneyStep].status}</div>
                    <h5>{journeySteps[activeJourneyStep].title}</h5>
                    <p style={{ fontSize: "14.5px", lineHeight: 1.6, color: "var(--color-muted-text)", margin: 0 }}>
                      {journeySteps[activeJourneyStep].desc}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 2: PORTFOLIO BENTO GRID */}
        <section id="portfolio" className="section-portfolio">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">CREDENTIALS PORTFOLIO</span>
              <h2 className="section-heading">{sectionHeading}</h2>
            </div>

            <div className="bento-grid-wrapper">
              {certifications.map((cert, idx) => (
                <div key={idx} className={`bento-card-item ${idx % 3 === 0 ? "card-col-2" : ""}`}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "20px" }}>
                    <div className="cert-img-container">
                      <Image 
                        src={cert.image} 
                        alt={cert.title} 
                        fill
                        style={{ objectFit: "contain" }}
                      />
                    </div>
                    <span className="cert-badge-type">Verified</span>
                  </div>
                  
                  <h4 style={{ marginTop: "12px" }}>{cert.title}</h4>
                  <p>{cert.desc}</p>
                  
                  <div className="cert-details-meta">
                    <div>
                      <strong>Advantage:</strong>
                      <span>{cert.benefits}</span>
                    </div>
                    <div>
                      <strong>Key Sectors:</strong>
                      <span>{cert.industries}</span>
                    </div>
                  </div>

                  <Link href={cert.link} className="bento-learn-more-btn">
                    Read Guidelines <ArrowRight size={14} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE PROCESS TIMELINE */}
        <section className="section-timeline">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">IMPLEMENTATION STEPS</span>
              <h2 className="section-heading">Our Certification Process</h2>
            </div>

            <div className="timeline-horizontal-flow">
              <div className="timeline-line-track">
                <div className="timeline-line-progress" style={{ width: `${(activeTimelineStep / (timelineSteps.length - 1)) * 100}%` }} />
              </div>
              <div className="timeline-nodes-row">
                {timelineSteps.map((step, idx) => (
                  <button key={idx} onClick={() => setActiveTimelineStep(idx)} className={`timeline-node-btn ${activeTimelineStep === idx ? "active" : ""} ${idx < activeTimelineStep ? "completed" : ""}`}>
                    <div className="node-circle">{idx < activeTimelineStep ? <CheckCircle2 size={16} /> : idx + 1}</div>
                    <span className="node-lbl">{step.title}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="timeline-active-content-box">
              <div className="active-step-header">
                <span className="step-count">STEP 0{activeTimelineStep + 1}</span>
                <span className="step-duration">{timelineSteps[activeTimelineStep].duration}</span>
              </div>
              <h3>{timelineSteps[activeTimelineStep].title}</h3>
              <p>{timelineSteps[activeTimelineStep].desc}</p>
            </div>
          </div>
        </section>

        {/* SECTION 4: BENEFITS */}
        <section className="section-benefits">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">BUSINESS IMPACT</span>
              <h2 className="section-heading">Strategic Advantages of Certification</h2>
            </div>
            <div className="benefits-layout-grid">
              {benefitsList.map((benefit, idx) => (
                <div key={idx} className="benefit-card">
                  <div className="benefit-line-glow" />
                  <h4>{benefit.title}</h4>
                  <p>{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: INDUSTRIES WE SUPPORT */}
        <section className="section-industries">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">SECTOR EXPERIENCE</span>
              <h2 className="section-heading">Industry Compliance Solutions</h2>
            </div>
            <div className="industries-carousel-wrapper">
              <div className="carousel-control-row">
                <div className="slide-indicators">
                  {industriesList.map((_, idx) => (
                    <button key={idx} onClick={() => setActiveIndustrySlide(idx)} className={`indicator-dot ${activeIndustrySlide === idx ? "active" : ""}`} />
                  ))}
                </div>
              </div>
              <div className="carousel-display-box">
                <div className="industry-slide-grid">
                  <div className="industry-image-panel">
                    <Image src={industriesList[activeIndustrySlide].image} alt={industriesList[activeIndustrySlide].name} fill style={{ objectFit: "cover", borderRadius: "16px" }} />
                  </div>
                  <div className="industry-text-panel">
                    <span className="industry-count-tag">SECTOR 0{activeIndustrySlide + 1}</span>
                    <h3>{industriesList[activeIndustrySlide].name}</h3>
                    <div className="challenge-block">
                      <strong>Sector Hurdle:</strong><p>{industriesList[activeIndustrySlide].challenge}</p>
                    </div>
                    <div className="solution-block">
                      <strong>Green Minds Solution:</strong><p>{industriesList[activeIndustrySlide].solution}</p>
                    </div>
                    <Link href="/contact" className="industry-arrow-btn">Request Sector Profile <ChevronRight size={16} /></Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: WHY GREEN MINDS (COMPARISON) */}
        <section className="section-comparison">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">CREDIBILITY MATRIX</span>
              <h2 className="section-heading">Why Exporters Partner with Green Minds</h2>
            </div>
            <div className="comparison-table-wrapper">
              <table className="comparison-styled-table">
                <thead>
                  <tr>
                    <th>Certification Parameters</th>
                    <th>Green Minds India</th>
                    <th>Traditional Consultancies</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Engineering & Technical Depth</strong></td>
                    <td className="gm-col"><Check size={16} className="icon-green" /> ETP sizing audits and stack calibration done directly by environmental engineers.</td>
                    <td className="trad-col"><X size={16} className="icon-red" /> Rely on paperwork templates without visiting the plant facilities.</td>
                  </tr>
                  <tr>
                    <td><strong>Local & Global Capabilities</strong></td>
                    <td className="gm-col"><Check size={16} className="icon-green" /> Dual expertise in local GPCB approvals and global frameworks (EcoVadis, ISO, CBAM).</td>
                    <td className="trad-col"><X size={16} className="icon-red" /> Specialized in only local clearances or basic document templates.</td>
                  </tr>
                  <tr>
                    <td><strong>Audit Assurance Support</strong></td>
                    <td className="gm-col"><Check size={16} className="icon-green" /> Full coordination and presence during external third-party auditor checks.</td>
                    <td className="trad-col"><X size={16} className="icon-red" /> Deliver written PDFs and leave the client alone to face auditor checks.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 7: SUCCESS METRICS */}
        <section className="section-metrics">
          <div className="container">
            <div className="metrics-stats-grid">
              <div className="metric-box">
                <h3>10+</h3>
                <p>Years Experience</p>
              </div>
              <div className="metric-box">
                <h3>250+</h3>
                <p>Projects Delivered</p>
              </div>
              <div className="metric-box">
                <h3>100+</h3>
                <p>Certification Engagements</p>
              </div>
              <div className="metric-box">
                <h3>40+</h3>
                <p>Industries Served</p>
              </div>
              <div className="metric-box">
                <h3>95%</h3>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8: FAQS ACCORDION */}
        <section className="section-faqs">
          <div className="container" style={{ maxWidth: "800px" }}>
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">FAQ</span>
              <h2 className="section-heading">Frequently Asked Questions</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {faqs.map((faq, idx) => (
                <div key={idx} className="faq-accordion-item-service" style={{ background: "rgba(255,255,255,0.7)", border: "1px solid var(--color-border)", borderRadius: "16px", overflow: "hidden", transition: "all 300ms ease" }}>
                  <button onClick={() => setActiveFaqIndex(activeFaqIndex === idx ? null : idx)} style={{ width: "100%", padding: "24px", background: "transparent", border: "none", outline: "none", textAlign: "left", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
                    <span style={{ fontSize: "16px", fontWeight: 750, color: "var(--color-primary)", fontFamily: "'Outfit', sans-serif" }}>{faq.q}</span>
                    <span style={{ fontSize: "20px", fontWeight: 300, color: "var(--color-secondary)", transform: activeFaqIndex === idx ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 250ms ease", display: "inline-block" }}>+</span>
                  </button>
                  <div style={{ maxHeight: activeFaqIndex === idx ? "400px" : "0px", opacity: activeFaqIndex === idx ? 1 : 0, transition: "all 300ms cubic-bezier(0.25, 1, 0.5, 1)", overflow: "hidden" }}>
                    <div style={{ padding: "0 24px 24px", fontSize: "14.5px", lineHeight: 1.6, color: "var(--color-muted-text)" }}>{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final-cinematic-cta">
          <div className="container" style={{ position: "relative", zIndex: 10, maxWidth: "900px", textAlign: "center" }}>
            <span className="section-label-glow">START TODAY</span>
            <h2 className="cta-headline">Ready to Strengthen Your Compliance & Global Credibility?</h2>
            <p className="cta-support-p">
              Let Green Minds India map your requirements, prepare audit-ready files, and coordinate with verification verifiers.
            </p>
            <div className="cta-buttons-row">
              <Link href="/contact" className="btn-primary-glow">Schedule a Consultation</Link>
              <a href="#" className="btn-secondary-outline white-btn"><Download size={16} style={{ marginRight: "8px" }} /> Download Certification Guide</a>
            </div>
          </div>
          <div className="cta-bg-gradient" />
        </section>

      </main>

      <Footer />

      <style jsx global>{`
        :root {
          --color-primary: #0f2112;
          --color-secondary: #0f5945;
          --color-accent: #c6f19d;
          --color-border: rgba(15, 89, 69, 0.12);
          --color-light-bg: #fafafa;
          --color-muted-text: #64748b;
          --shadow-lg: 0 10px 30px rgba(15, 33, 18, 0.05);
        }
        .certifications-hero {
          background: radial-gradient(circle at 10% 20%, rgba(198, 241, 157, 0.12) 0%, rgba(255, 255, 255, 0) 60%), #ffffff;
          padding: 80px 0 100px;
          border-bottom: 1px solid var(--color-border);
        }
        .hero-split-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 60px;
        }
        @media (min-width: 992px) {
          .hero-split-grid { grid-template-columns: 1.1fr 0.9fr; }
        }
        .section-label-glow {
          font-size: 11px;
          font-weight: 850;
          color: var(--color-secondary);
          text-transform: uppercase;
          letter-spacing: 2px;
          background: rgba(15, 89, 69, 0.06);
          padding: 6px 14px;
          border-radius: 9999px;
          align-self: flex-start;
          border: 1px solid rgba(15, 89, 69, 0.1);
        }
        .hero-editorial-h1 {
          font-size: clamp(34px, 5vw, 52px);
          font-family: "'Outfit', sans-serif";
          line-height: 1.15;
          font-weight: 850;
          color: var(--color-primary);
          letter-spacing: -1.5px;
          margin: 0;
        }
        .hero-editorial-p {
          font-size: 16.5px;
          line-height: 1.6;
          color: var(--color-muted-text);
          font-weight: 500;
          margin: 0;
        }
        .hero-ctas-row {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          margin-top: 12px;
        }
        .btn-primary-glow {
          background: var(--color-secondary);
          color: #ffffff;
          font-weight: 700;
          font-size: 14px;
          padding: 14px 28px;
          border-radius: 9999px;
          transition: all 250ms ease;
          border: 1px solid var(--color-secondary);
          box-shadow: 0 4px 15px rgba(15, 89, 69, 0.15);
        }
        .btn-primary-glow:hover {
          background: var(--color-primary);
          transform: translateY(-2px);
        }
        .btn-secondary-outline {
          background: transparent;
          color: var(--color-primary);
          font-weight: 700;
          font-size: 14px;
          padding: 14px 28px;
          border-radius: 9999px;
          border: 1px solid var(--color-border);
          transition: all 250ms ease;
        }
        .btn-secondary-outline:hover {
          background: rgba(15, 89, 69, 0.03);
          border-color: var(--color-primary);
        }
        .hero-visual-wrapper {
          position: relative;
          height: 480px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-main-image-container {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 24px;
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--color-border);
        }
        .hero-visual-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(to top, rgba(15, 33, 18, 0.15), transparent);
          pointer-events: none;
        }
        .floating-glass-card {
          position: absolute;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          WebkitBackdropFilter: blur(12px);
          border: 1px solid rgba(167, 232, 182, 0.4);
          border-radius: 16px;
          padding: 12px 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 8px 32px rgba(15, 33, 18, 0.08);
          z-index: 20;
          transition: all 300ms ease;
        }
        .floating-glass-card:hover {
          transform: translateY(-4px) scale(1.02);
          background: rgba(255, 255, 255, 0.95);
          border-color: rgba(16, 185, 129, 0.4);
        }
        .card-top-left { top: 30px; left: -20px; }
        .card-mid-right { top: 50%; right: -20px; transform: translateY(-50%); }
        .card-mid-right:hover { transform: translateY(-54%) scale(1.02); }
        .card-bottom-left { bottom: 30px; left: -20px; }
        .card-icon-indicator {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .scope-1-color { background: rgba(16, 185, 129, 0.15); color: #10b981; }
        .scope-2-color { background: rgba(245, 158, 11, 0.15); color: #f59e0b; }
        .scope-3-color { background: rgba(59, 130, 246, 0.15); color: #3b82f6; }
        .card-lbl {
          display: block;
          font-size: 10px;
          font-weight: 750;
          color: var(--color-muted-text);
          text-transform: uppercase;
        }
        .card-val {
          display: block;
          font-size: 13.5px;
          font-weight: 850;
          color: var(--color-primary);
        }
        .section-why-matters {
          padding: 100px 0;
          background: radial-gradient(circle at 0% 50%, rgba(16, 185, 129, 0.05) 0%, rgba(255, 255, 255, 0) 50%), #ffffff;
          border-bottom: 1px solid var(--color-border);
        }
        .why-matters-split-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 60px;
        }
        @media (min-width: 992px) {
          .why-matters-split-grid { grid-template-columns: 1fr 1fr; gap: 80px; }
        }
        .sub-tag-line {
          font-size: 11px;
          font-weight: 850;
          color: var(--color-secondary);
          text-transform: uppercase;
          letter-spacing: 2px;
          display: block;
        }
        .section-heading {
          font-size: clamp(26px, 4vw, 36px);
          font-family: "'Outfit', sans-serif";
          line-height: 1.25;
          font-weight: 850;
          color: var(--color-primary);
          letter-spacing: -0.5px;
          margin: 0;
        }
        .editorial-paragraphs {
          display: flex;
          flex-direction: column;
          gap: 16px;
          font-size: 16px;
          line-height: 1.65;
          color: var(--color-muted-text);
        }
        .infographic-container-box {
          background: #fafafa;
          border: 1px solid var(--color-border);
          border-radius: 24px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-lg);
        }
        .infographic-title {
          font-size: 16px;
          font-weight: 850;
          color: var(--color-primary);
          margin: 0 0 4px;
          font-family: "'Outfit', sans-serif";
        }
        .infographic-subtitle {
          font-size: 12.5px;
          color: var(--color-muted-text);
          margin: 0 0 24px;
        }
        .journey-indicators-row {
          display: flex;
          gap: 8px;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--color-border);
          padding-bottom: 16px;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .journey-indicators-row::-webkit-scrollbar { display: none; }
        .journey-step-btn {
          padding: 8px 16px;
          border-radius: 8px;
          border: 1px solid var(--color-border);
          background: #ffffff;
          font-weight: 750;
          font-size: 12px;
          color: var(--color-primary);
          cursor: pointer;
          transition: all 200ms ease;
          white-space: nowrap;
        }
        .journey-step-btn:hover { background: rgba(15, 89, 69, 0.02); }
        .journey-step-btn.active {
          background: var(--color-secondary);
          color: #ffffff;
          border-color: var(--color-secondary);
          box-shadow: 0 4px 10px rgba(15, 89, 69, 0.15);
        }
        .infographic-display-screen {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: 16px;
          padding: 24px;
          min-height: 180px;
        }
        .slide-badge {
          display: inline-block;
          font-size: 9px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
          padding: 4px 10px;
          border-radius: 9999px;
          color: #ffffff;
          margin-bottom: 12px;
        }
        .scope-1-bg { background: #10b981; }
        .scope-2-bg { background: #f59e0b; }
        .scope-3-bg { background: #3b82f6; }
        .infographic-slide-content h5 {
          font-size: 16px;
          font-weight: 850;
          color: var(--color-primary);
          margin: 0 0 10px;
          font-family: "'Outfit', sans-serif";
        }
        .section-portfolio {
          padding: 100px 0;
          background: #fafafa;
          border-bottom: 1px solid var(--color-border);
        }
        .bento-grid-wrapper {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (min-width: 768px) {
          .bento-grid-wrapper { grid-template-columns: 1fr 1fr; }
        }
        @media (min-width: 992px) {
          .bento-grid-wrapper { grid-template-columns: 1fr 1fr 1fr; }
        }
        .bento-card-item {
          background: rgba(255,255,255,0.7);
          border: 1px solid var(--color-border);
          border-radius: 24px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: all 300ms ease;
          position: relative;
        }
        .bento-card-item:hover {
          border-color: rgba(16, 185, 129, 0.4);
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .card-col-2 { grid-column: span 1; }
        @media (min-width: 992px) {
          .card-col-2 { grid-column: span 2; }
        }
        .cert-img-container {
          position: relative;
          width: 140px;
          height: 52px;
        }
        .cert-badge-type {
          font-size: 9px;
          font-weight: 850;
          color: var(--color-secondary);
          background: rgba(15, 89, 69, 0.06);
          padding: 4px 10px;
          border-radius: 9999px;
          text-transform: uppercase;
        }
        .bento-card-item h4 {
          font-size: 19px;
          font-weight: 850;
          color: var(--color-primary);
          margin: 0;
          font-family: "'Outfit', sans-serif";
        }
        .bento-card-item p {
          font-size: 14.5px;
          line-height: 1.6;
          color: var(--color-muted-text);
          margin: 0;
        }
        .cert-details-meta {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-top: 1px solid var(--color-border);
          padding-top: 16px;
          font-size: 13px;
        }
        .cert-details-meta strong {
          color: var(--color-primary);
          display: block;
          margin-bottom: 2px;
        }
        .cert-details-meta span {
          color: var(--color-muted-text);
        }
        .bento-learn-more-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13.5px;
          font-weight: 750;
          color: var(--color-secondary);
          margin-top: auto;
        }
        .bento-learn-more-btn:hover { color: var(--color-primary); }

        .section-timeline {
          padding: 100px 0;
          background: #ffffff;
          border-bottom: 1px solid var(--color-border);
        }
        .timeline-horizontal-flow {
          position: relative;
          margin: 60px 0 40px;
          padding: 0 20px;
        }
        .timeline-line-track {
          position: absolute;
          top: 24px; left: 40px; right: 40px; height: 2px;
          background: rgba(15, 89, 69, 0.1);
          z-index: 1;
        }
        .timeline-line-progress { height: 100%; background: var(--color-secondary); transition: width 400ms ease; }
        .timeline-nodes-row {
          display: flex; justify-content: space-between; position: relative; z-index: 2;
          overflow-x: auto; scrollbar-width: none; gap: 20px;
        }
        .timeline-nodes-row::-webkit-scrollbar { display: none; }
        .timeline-node-btn {
          background: transparent; border: none; cursor: pointer;
          display: flex; flex-direction: column; align-items: center; gap: 12px;
          outline: none; min-width: 120px;
        }
        .node-circle {
          width: 48px; height: 48px; border-radius: 50%; background: #ffffff;
          border: 2px solid rgba(15, 89, 69, 0.15); display: flex; align-items: center; justify-content: center;
          font-size: 14px; font-weight: 800; color: var(--color-muted-text); transition: all 300ms ease;
        }
        .timeline-node-btn:hover .node-circle { border-color: var(--color-secondary); color: var(--color-secondary); }
        .timeline-node-btn.active .node-circle {
          background: var(--color-secondary); border-color: var(--color-secondary); color: #ffffff;
          box-shadow: 0 0 15px rgba(15, 89, 69, 0.3);
        }
        .timeline-node-btn.completed .node-circle { color: var(--color-secondary); border-color: var(--color-secondary); }
        .node-lbl {
          font-size: 12.5px; font-weight: 750; color: var(--color-primary); white-space: nowrap;
          transition: color 300ms ease;
        }
        .timeline-node-btn.active .node-lbl { color: var(--color-secondary); }
        .timeline-active-content-box {
          background: #ffffff; border: 1px solid var(--color-border); border-radius: 20px;
          padding: 32px; max-width: 680px; margin: 0 auto; box-shadow: var(--shadow-lg);
        }
        .active-step-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
        .step-count { font-size: 10px; font-weight: 850; color: var(--color-secondary); letter-spacing: 1px; }
        .step-duration {
          font-size: 11px; font-weight: 750; color: var(--color-accent);
          background: rgba(15, 89, 69, 0.06); padding: 4px 10px; border-radius: 9999px;
        }
        .timeline-active-content-box h3 {
          font-size: 20px; font-weight: 850; color: var(--color-primary); margin: 0 0 12px;
          font-family: "'Outfit', sans-serif";
        }
        .timeline-active-content-box p { font-size: 15px; line-height: 1.6; color: var(--color-muted-text); margin: 0; }

        .section-benefits {
          padding: 100px 0;
          background: radial-gradient(circle at 50% 50%, rgba(198, 241, 157, 0.06) 0%, rgba(255, 255, 255, 0) 70%), #fafafa;
          border-bottom: 1px solid var(--color-border);
        }
        .benefits-layout-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
        @media (min-width: 768px) {
          .benefits-layout-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (min-width: 992px) {
          .benefits-layout-grid { grid-template-columns: 1fr 1fr 1fr; }
        }
        .benefit-card {
          background: #ffffff; border: 1px solid var(--color-border); border-radius: 20px;
          padding: 32px; position: relative; overflow: hidden; transition: all 300ms ease;
          box-shadow: 0 4px 15px rgba(0,0,0,0.01);
        }
        .benefit-card:hover {
          transform: translateY(-4px); box-shadow: var(--shadow-lg); border-color: rgba(16, 185, 129, 0.3);
        }
        .benefit-line-glow { position: absolute; top: 0; left: 0; right: 0; height: 3px; background: var(--color-secondary); opacity: 0.6; }
        .benefit-card:hover .benefit-line-glow {
          opacity: 1; height: 4px; background: linear-gradient(90deg, var(--color-secondary), var(--color-accent));
        }
        .benefit-card h4 {
          font-size: 17px; font-weight: 850; color: var(--color-primary); margin: 0 0 12px;
          font-family: "'Outfit', sans-serif";
        }
        .benefit-card p { font-size: 14px; line-height: 1.6; color: var(--color-muted-text); margin: 0; }

        .section-industries {
          padding: 100px 0;
          background: #ffffff;
          border-bottom: 1px solid var(--color-border);
        }
        .industries-carousel-wrapper {
          background: #fafafa; border: 1px solid var(--color-border); border-radius: 24px;
          padding: 32px; box-shadow: var(--shadow-lg);
        }
        .carousel-control-row { display: flex; justify-content: center; margin-bottom: 24px; }
        .slide-indicators { display: flex; gap: 8px; }
        .indicator-dot {
          width: 8px; height: 8px; border-radius: 50%; background: rgba(15, 89, 69, 0.15);
          border: none; cursor: pointer; padding: 0; transition: all 250ms ease;
        }
        .indicator-dot.active { background: var(--color-secondary); transform: scale(1.3); box-shadow: 0 0 6px var(--color-secondary); }
        .carousel-display-box { min-height: 360px; }
        .industry-slide-grid { display: grid; grid-template-columns: 1fr; gap: 32px; }
        @media (min-width: 768px) {
          .industry-slide-grid { grid-template-columns: 1fr 1fr; align-items: center; }
        }
        .industry-image-panel {
          position: relative; height: 280px; border-radius: 16px; overflow: hidden; border: 1px solid var(--color-border);
        }
        .industry-text-panel { display: flex; flex-direction: column; gap: 16px; }
        .industry-count-tag { font-size: 10px; font-weight: 850; color: var(--color-secondary); letter-spacing: 1px; }
        .industry-text-panel h3 { font-size: 22px; font-weight: 850; color: var(--color-primary); margin: 0; font-family: "'Outfit', sans-serif"; }
        .challenge-block, .solution-block { font-size: 14.5px; line-height: 1.5; }
        .challenge-block strong, .solution-block strong { color: var(--color-primary); display: block; margin-bottom: 4px; }
        .challenge-block p, .solution-block p { color: var(--color-muted-text); margin: 0; }
        .industry-arrow-btn {
          display: inline-flex; align-items: center; gap: 8px; font-size: 13.5px;
          font-weight: 750; color: var(--color-secondary); margin-top: 12px;
        }
        .industry-arrow-btn:hover { color: var(--color-primary); }

        .section-comparison {
          padding: 100px 0;
          background: #fafafa;
          border-bottom: 1px solid var(--color-border);
        }
        .comparison-table-wrapper {
          overflow-x: auto; border-radius: 20px; border: 1px solid var(--color-border);
          box-shadow: var(--shadow-lg); background: #ffffff;
        }
        .comparison-styled-table { width: 100%; border-collapse: collapse; text-align: left; min-width: 700px; }
        .comparison-styled-table th {
          background: rgba(15, 89, 69, 0.04); color: var(--color-primary); font-weight: 850;
          padding: 20px 24px; font-size: 14.5px; border-bottom: 1px solid var(--color-border);
          font-family: "'Outfit', sans-serif";
        }
        .comparison-styled-table td { padding: 20px 24px; border-bottom: 1px solid var(--color-border); font-size: 14px; line-height: 1.5; vertical-align: top; }
        .comparison-styled-table tr:last-child td { border-bottom: none; }
        .gm-col { color: var(--color-primary); font-weight: 550; background: rgba(16, 185, 129, 0.01); width: 40%; }
        .trad-col { color: var(--color-muted-text); width: 40%; }
        .icon-green { color: #10b981; display: inline-block; vertical-align: middle; margin-right: 8px; }
        .icon-red { color: #ef4444; display: inline-block; vertical-align: middle; margin-right: 8px; }

        .section-metrics {
          padding: 80px 0;
          background: radial-gradient(circle at 10% 20%, rgba(198, 241, 157, 0.08) 0%, rgba(255, 255, 255, 0) 50%), #ffffff;
          border-bottom: 1px solid var(--color-border);
        }
        .metrics-stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          text-align: center;
        }
        @media (min-width: 768px) {
          .metrics-stats-grid { grid-template-columns: 1fr 1fr 1fr 1fr 1fr; }
        }
        .metric-box h3 {
          font-size: clamp(32px, 5vw, 44px);
          font-family: "'Outfit', sans-serif";
          font-weight: 850;
          color: var(--color-secondary);
          margin: 0 0 8px;
        }
        .metric-box p {
          font-size: 13.5px;
          font-weight: 700;
          color: var(--color-primary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin: 0;
        }

        .section-faqs {
          padding: 100px 0;
          background: #ffffff;
          border-bottom: 1px solid var(--color-border);
        }
        .faq-accordion-item-service:hover {
          border-color: rgba(16, 185, 129, 0.4) !important;
          box-shadow: 0 4px 20px rgba(15,33,18,0.02);
        }

        .final-cinematic-cta {
          position: relative; padding: 120px 0; background: #0d131a; overflow: hidden;
          display: flex; align-items: center; justify-content: center;
        }
        .cta-headline { font-size: clamp(30px, 5vw, 44px); font-family: "'Outfit', sans-serif"; line-height: 1.15; font-weight: 850; color: #ffffff; letter-spacing: -1px; margin: 0 0 20px; }
        .cta-support-p { font-size: 16.5px; line-height: 1.6; color: rgba(255,255,255,0.7); max-width: 600px; margin: 0 auto 36px; }
        .cta-buttons-row { display: flex; justify-content: center; gap: 16px; flex-wrap: wrap; }
        .white-btn { color: #ffffff !important; border-color: rgba(255,255,255,0.2) !important; display: inline-flex; align-items: center; }
        .white-btn:hover { background: rgba(255,255,255,0.05) !important; border-color: #ffffff !important; }
        .cta-bg-gradient {
          position: absolute; top: 0; left: 0; right: 0; bottom: 0;
          background: radial-gradient(circle at 80% 90%, rgba(16, 185, 129, 0.15) 0%, rgba(13, 19, 26, 0) 60%), radial-gradient(circle at 20% 10%, rgba(198, 241, 157, 0.1) 0%, rgba(13, 19, 26, 0) 60%);
          z-index: 1;
        }
      `}</style>
    </>
  );
}
