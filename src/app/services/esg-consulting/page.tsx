"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import BentoShowcase from "../../../components/BentoShowcase";
import RegulationsShowcase from "../../../components/RegulationsShowcase";
import ServiceCTA from "../../../components/ServiceCTA";
import ServiceProcessTabs from "../../../components/ServiceProcessTabs";
import { SERVICE_PROCESS_DATA } from "../../../lib/data/serviceProcessData";
import { 
  BarChart3, 
  Database, 
  Globe, 
  Leaf, 
  ArrowRight, 
  Check, 
  X, 
  HelpCircle, 
  Download, 
  Calculator, 
  ShieldCheck, 
  FileSpreadsheet, 
  LineChart, 
  Zap, 
  CheckCircle2, 
  ChevronRight, 
  Award 
} from "lucide-react";

export default function ServicePage() {
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"ghg" | "iso" | "brsr" | "cbam" | "ecovadis">("ghg");
  const [activeTimelineStep, setActiveTimelineStep] = useState<number>(0);
  const [activeScopeInfographic, setActiveScopeInfographic] = useState<number>(0);
  const [activeIndustrySlide, setActiveIndustrySlide] = useState<number>(0);
  const [dashboardFacility, setDashboardFacility] = useState<"all" | "plantA" | "plantB">("all");

  const faqs = [
    { q: "What is ESG Consulting?", a: "ESG consulting helps companies build frameworks to track, improve, and disclose environmental, social, and governance metrics (like emissions, labor safety, and board ethics) to meet regulatory requirements and attract investors." },
    { q: "How does Green Minds help unlisted suppliers prepare?", a: "We build verified emission data sheets, policy logs, and carbon intensity worksheets that listed companies can audit." },
    { q: "Which frameworks does Green Minds support?", a: "We align corporate reports with GRI (Global Reporting Initiative), SASB (Sustainability Accounting Standards Board), TCFD (Task Force on Climate-related Financial Disclosures), and SEBI's BRSR Core guidelines." },
    { q: "How does ESG consulting benefit unlisted mid-market manufacturers?", a: "Unlisted firms benefit by securing supply chain clearance from global buyers, obtaining green corporate loans, and preparing for future mandatory SEBI reporting rules." },
    { q: "What is a materiality assessment?", a: "A materiality assessment is the process of identifying, filtering, and prioritizing ESG topics that significantly impact business operations and stakeholder decisions." },
    { q: "How long does it take to compile an ESG report?", a: "A standard GRI-aligned ESG report takes 8 to 12 weeks, depending on data availability and supply chain scope coverage." },
    { q: "Can Carbon Footprint Assessment improve EcoVadis ratings?", a: "Yes. Establishing a verified carbon footprint provides up to 15-20 scorecard points in EcoVadis environment sections." },
    { q: "What deliverables does Green Minds provide?", a: "We deliver full inventory calculation worksheets, policy dossiers, hotspot analysis dashboards, and audit-ready roadmaps." },
    { q: "Do you assist in third-party validation?", a: "Yes. We coordinate with accredited verification bodies and support clients throughout assurance audits." },
    { q: "How often should assessments be updated?", a: "We recommend annual updates to monitor progress, comply with SEBI BRSR cycles, and present fresh profiles to buyers." }
  ];

  const industries = [
    { name: "Chemical Processing", challenge: "High thermal energy load & chemical process emissions", solution: "GPCB clearance mapping & Scope 1 mitigation audits", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80" },
    { name: "Metallurgy & Foundries", challenge: "Scope 1 boundary emissions under EU CBAM borders", solution: "Embedded carbon assessments & CBAM reporting compliance", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80" },
    { name: "Pharmaceuticals", challenge: "High-purity HVAC energy demand & solvent footprinting", solution: "Scope 2 optimization & green packaging life cycle audits", image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=800&q=80" },
    { name: "Textiles & Apparel", challenge: "Water-intensive operations & upstream raw material logs", solution: "Scope 3 supply chain tracing & Zero Liquid Discharge reports", image: "https://images.unsplash.com/photo-1558191053-c03db2757e3d?auto=format&fit=crop&w=800&q=80" },
    { name: "Export Businesses", challenge: "Strict compliance certificates requested by overseas buyers", solution: "ISO 14064 inventory verification & EcoVadis scorecard updates", image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80" }
  ];

  const timelineSteps = [
    { title: "Materiality Survey", duration: "Week 1", desc: "Surveying internal and external stakeholders to map relevant ESG priorities." },
    { title: "Gap Analysis", duration: "Week 2-3", desc: "Auditing current corporate policies and metrics against GRI and SASB disclosure logs." },
    { title: "KPI Setup", duration: "Week 4", desc: "Establishing measurement pipelines for water usage, labor safety, and board diversity." },
    { title: "Policy Drafting", duration: "Week 5", desc: "Writing and publishing missing corporate governance and human rights policies." },
    { title: "Dossier Assembly", duration: "Week 6", desc: "Compiling disclosures and verifying activity calculations for public release." },
    { title: "External Verification", duration: "Week 7-8", desc: "Liaising with assurance providers to obtain certified audit signoffs." }
  ];

  const getDashboardData = () => {
    switch (dashboardFacility) {
      case "plantA":
        return { total: "AA Rating", s1: "74", s2: "82", s3: "68", hotspot: "Supply chain raw material environmental tracing represents the primary ESG score risk." };
      case "plantB":
        return { total: "AA Rating", s1: "68", s2: "78", s3: "62", hotspot: "Supply chain raw material environmental tracing represents the primary ESG score risk." };
      default:
        return { total: "AA Rating", s1: "78/100", s2: "82/100", s3: "85/100", hotspot: "Supply chain raw material environmental tracing represents the primary ESG score risk." };
    }
  };

  const dashboardData = getDashboardData();

  return (
    <>
      <Header />

      <main style={{ background: "#ffffff", paddingTop: "88px" }}>
        
        {/* CINEMATIC HERO SECTION */}
        <section className="service-hero">
          <div className="container">
            <div className="hero-split-grid">
              
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
                <span className="section-label-glow">ESG CONSULTING & STRATEGY</span>
                
                <h1 className="hero-editorial-h1">
                  Aligning Operations with <span className="hero-accent gradient-heading">Global ESG Value</span> Standards.
                </h1>
                
                <p className="hero-editorial-p">
                  Empower your organization with auditable ESG reporting, material risk indexing, and strategic advisory. Green Minds India builds custom disclosure frameworks aligned with GRI, SASB, and BRSR to attract green capital.
                </p>

                <div className="hero-ctas-row">
                  <Link href="/contact" className="btn-primary-glow">
                    Schedule Your ESG Audit
                  </Link>
                  <Link href="/contact" className="btn-secondary-outline">
                    Talk to an ESG Expert
                  </Link>
                </div>

                <div className="hero-trust-badges-row">
                  <div className="badge-item"><ShieldCheck size={16} /> GRI Standards</div>
                  <div className="badge-item"><ShieldCheck size={16} /> SASB Framework</div>
                  <div className="badge-item"><ShieldCheck size={16} /> Materiality Audits</div>
                  <div className="badge-item"><ShieldCheck size={16} /> ESG Indexing</div>
                </div>
              </div>

              <div className="hero-visual-wrapper">
                <div className="hero-main-image-container">
                  <Image 
                    src="/images/esg_strategy_hero.png" 
                    alt="Corporate ESG Strategy & Value Creation" 
                    fill
                    priority
                    style={{ objectFit: "cover", borderRadius: "24px" }}
                  />
                  <div className="hero-visual-overlay" />
                </div>

                <div className="floating-glass-card card-top-left">
                  <div className="card-icon-indicator scope-1-color"><Zap size={14} /></div>
                  <div>
                    <span className="card-lbl">Environmental (E)</span>
                    <span className="card-val">Scope 1, 2, 3 Data</span>
                  </div>
                </div>

                <div className="floating-glass-card card-mid-right">
                  <div className="card-icon-indicator scope-2-color"><Leaf size={14} /></div>
                  <div>
                    <span className="card-lbl">Social (S)</span>
                    <span className="card-val">Human Rights & Safety</span>
                  </div>
                </div>

                <div className="floating-glass-card card-bottom-left">
                  <div className="card-icon-indicator scope-3-color"><Globe size={14} /></div>
                  <div>
                    <span className="card-lbl">Governance (G)</span>
                    <span className="card-val">Ethics & Board Rules</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 1: WHY */}
        <section className="section-why-matters">
          <div className="container">
            <div className="why-matters-split-grid">
              
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
                <span className="sub-tag-line">REGULATORY & TRADE FORESIGHT</span>
                <h2 className="section-heading">Why ESG Reporting is Critical for Enterprise Resilience</h2>
                <div className="editorial-paragraphs">
                  <p>Institutional capital and corporate credit lines are increasingly tied to verified ESG ratings. Forward-thinking enterprises use environmental, social, and governance reporting to identify operational risks and build brand capital with stakeholders.</p>
                  <p>Failing to disclose verified ESG indicators limits market access and raises capital borrowing rates. We translate complex operational metrics into clear disclosure statements that satisfy international rating firms.</p>
                </div>

                <div className="why-highlight-card">
                  <div className="highlight-line" />
                  <p className="highlight-text">&quot;A robust ESG strategy shifts corporate governance from reactive legal compliance to proactive investor alignment, opening access to lower-cost sustainability bonds.&quot;</p>
                </div>
              </div>

              <div className="infographic-container-box">
                <h4 className="infographic-title">Framework boundaries</h4>
                <p className="infographic-subtitle">Select a criteria category to preview details</p>

                <div className="infographic-row-toggle">
                  {[1, 2, 3].map((num) => (
                    <button 
                      key={num} 
                      className={`infographic-btn ${activeScopeInfographic === num ? "active" : ""}`}
                      onClick={() => setActiveScopeInfographic(num)}
                    >
                      {num === 1 ? "ENV" : num === 2 ? "Labor" : "Governance"}
                    </button>
                  ))}
                </div>

                <div className="infographic-display-screen">
                  {activeScopeInfographic === 1 && (
                    <div className="infographic-slide-content">
                      <div className="slide-badge scope-1-bg">Environmental</div>
                      <h5>Plant & Energy Compliance</h5>
                      <ul>
                        <li><Check size={14} /> Carbon footprints Scope 1, 2, and 3</li>
                        <li><Check size={14} /> Water recycle efficiency & zero-discharge logs</li>
                        <li><Check size={14} /> Stack air scrubber designs & GPCB CTE approvals</li>
                      </ul>
                    </div>
                  )}
                  {activeScopeInfographic === 2 && (
                    <div className="infographic-slide-content">
                      <div className="slide-badge scope-2-bg">Social</div>
                      <h5>HSE Policies & Safety Log</h5>
                      <ul>
                        <li><Check size={14} /> Employee safety logs & accident mitigation audits</li>
                        <li><Check size={14} /> Signed codes of conduct and non-discrimination docs</li>
                        <li><Check size={14} /> Certified training logs for operating crews</li>
                      </ul>
                    </div>
                  )}
                  {activeScopeInfographic === 3 && (
                    <div className="infographic-slide-content">
                      <div className="slide-badge scope-3-bg">Governance</div>
                      <h5>Ethics & Sourcing Policies</h5>
                      <ul>
                        <li><Check size={14} /> Sustainable procurement rules and supplier audits</li>
                        <li><Check size={14} /> Anti-bribery codes & whistleblowing procedures</li>
                        <li><Check size={14} /> Structured data logs for institutional capital checks</li>
                      </ul>
                    </div>
                  )}
                  {activeScopeInfographic === 0 && (
                    <div className="infographic-slide-content" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center" }}>
                      <Globe size={40} style={{ color: "var(--color-secondary)", marginBottom: "16px" }} />
                      <p style={{ color: "var(--color-primary)", fontWeight: 700, margin: 0 }}>Click one of the categories above to view framework boundaries.</p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SERVICE PROCESS TABS SECTION */}
        <ServiceProcessTabs
          serviceName={SERVICE_PROCESS_DATA["esg-consulting"].serviceName}
          tabs={SERVICE_PROCESS_DATA["esg-consulting"].tabs}
        />

        <BentoShowcase
          title={
            <>
              Detailed <span className="gradient-heading">Auditable Modules</span> We Deliver
            </>
          }
          cards={[
            {
              title: "Materiality Assessment",
              description: "Identifying and ranking ESG issues that impact corporate valuation and stakeholder interests, building the baseline for report metrics.",
              footer: "Audited Audit Module",
              icon: <Zap size={24} />,
              isFeatured: true
            },
            {
              title: "Disclosure Compilation",
              description: "Drafting disclosure dossiers aligned with GRI, SASB, and TCFD criteria, ensuring auditability.",
              footer: "GRI Standards Aligned",
              icon: <Leaf size={24} />
            },
            {
              title: "Rating Scorecard Audits",
              description: "Reviewing and optimizing corporate submissions to rating systems (MSCI, S&P Global, EcoVadis) to boost ranking medals.",
              footer: "Score Optimized",
              icon: <Globe size={24} />
            },
            {
              title: "Supply Chain Tracing",
              description: "Auditing supplier human rights, labor codes, and environmental records to protect downstream procurement contracts.",
              footer: "Verified worksheets",
              icon: <Database size={24} />
            },
            {
              title: "ESG Policy Layout",
              description: "Drafting codes of conduct, anti-bribery rules, and human rights statements to satisfy compliance checks.",
              footer: "Actionable Roadmap",
              icon: <BarChart3 size={24} />
            },
            {
              title: "Assurance Coordination",
              description: "Preparing raw worksheets, policy logs, and metrics to secure third-party assurance checks without friction.",
              footer: "Assurance Dossier",
              icon: <FileSpreadsheet size={24} />,
              isFeatured: true
            }
          ]}
        />

        {/* SECTION 3: TIMELINE */}
        <section className="section-timeline">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">OUR PROCESS</span>
              <h2 className="section-heading">Our Consulting Workflow</h2>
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
                <span className="step-count">PHASE 0{activeTimelineStep + 1}</span>
                <span className="step-duration">{timelineSteps[activeTimelineStep].duration}</span>
              </div>
              <h3>{timelineSteps[activeTimelineStep].title}</h3>
              <p>{timelineSteps[activeTimelineStep].desc}</p>
            </div>
          </div>
        </section>

        {/* SECTION 4: DASHBOARD */}
        <section className="section-dashboard-mockup">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">SOFTWARE MOCKUP</span>
              <h2 className="section-heading">Interactive Compliance Portal</h2>
            </div>
            <div className="mockup-window">
              <div className="mockup-header-bar">
                <div className="mac-buttons">
                  <span className="dot-mac red-dot" /><span className="dot-mac yellow-dot" /><span className="dot-mac green-dot" />
                </div>
                <div className="mockup-url-field">dashboard.greenmindsindia.com/portal</div>
                <div className="facility-toggles-row">
                  <button onClick={() => setDashboardFacility("all")} className={`facility-toggle-btn ${dashboardFacility === "all" ? "active" : ""}`}>All Sites</button>
                  <button onClick={() => setDashboardFacility("plantA")} className={`facility-toggle-btn ${dashboardFacility === "plantA" ? "active" : ""}`}>Site A</button>
                  <button onClick={() => setDashboardFacility("plantB")} className={`facility-toggle-btn ${dashboardFacility === "plantB" ? "active" : ""}`}>Site B</button>
                </div>
              </div>
              <div className="mockup-body-inner">
                <div className="mockup-stats-grid">
                  <div className="mockup-stat-box">
                    <span className="box-lbl">ESG rating Index</span>
                    <h3>{dashboardData.total}</h3>
                    <span className="box-trend green-text">✓ ISO 14064 Certified</span>
                  </div>
                  <div className="mockup-stat-box">
                    <span className="box-lbl">ENV Performance</span>
                    <h3>{dashboardData.s1}</h3>
                    <span className="box-trend">GPCB & Carbon metrics</span>
                  </div>
                  <div className="mockup-stat-box">
                    <span className="box-lbl">Social Governance</span>
                    <h3>{dashboardData.s2}</h3>
                    <span className="box-trend">HSE policies logs</span>
                  </div>
                  <div className="mockup-stat-box">
                    <span className="box-lbl">Procurement / Ethics</span>
                    <h3>{dashboardData.s3}</h3>
                    <span className="box-trend">Vendor audits log</span>
                  </div>
                </div>
                <div className="mockup-hotspot-panel">
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div className="alert-circle-icon"><Award size={16} /></div>
                    <div>
                      <strong style={{ display: "block", fontSize: "13px", color: "var(--color-primary)" }}>Scorecard Gap Area Identified</strong>
                      <span style={{ fontSize: "12px", color: "var(--color-muted-text)" }}>{dashboardData.hotspot}</span>
                    </div>
                  </div>
                  <button className="hotspot-action-btn">Draft Policy Manual</button>
                </div>
              </div>
            </div>
          </div>
        </section>



        {/* SECTION 6: INDUSTRIES CAROUSEL */}
        <section className="section-industries">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">SECTOR EXPERIENCE</span>
              <h2 className="section-heading">Tailored Industry-Specific Solutions</h2>
            </div>
            <div className="industries-carousel-wrapper">
              <div className="carousel-control-row">
                <div className="slide-indicators">
                  {industries.map((_, idx) => (
                    <button key={idx} onClick={() => setActiveIndustrySlide(idx)} className={`indicator-dot ${activeIndustrySlide === idx ? "active" : ""}`} />
                  ))}
                </div>
              </div>
              <div className="carousel-display-box">
                <div className="industry-slide-grid">
                  <div className="industry-image-panel">
                    <Image src={industries[activeIndustrySlide].image} alt={industries[activeIndustrySlide].name} fill style={{ objectFit: "cover", borderRadius: "16px" }} />
                  </div>
                  <div className="industry-text-panel">
                    <span className="industry-count-tag">SECTOR 0{activeIndustrySlide + 1}</span>
                    <h3>{industries[activeIndustrySlide].name}</h3>
                    <div className="challenge-block">
                      <strong>Sector Challenge:</strong><p>{industries[activeIndustrySlide].challenge}</p>
                    </div>
                    <div className="solution-block">
                      <strong>Green Minds Solution:</strong><p>{industries[activeIndustrySlide].solution}</p>
                    </div>
                    <Link href="/contact" className="industry-arrow-btn">Request Sector Profile <ChevronRight size={16} /></Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <RegulationsShowcase />



        {/* SECTION 9: FAQS */}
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

        {/* SECTION 10: RELATED SERVICES */}
        <section className="section-related">
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">CORE OFFERINGS</span>
              <h2 className="section-heading">Explore Related Advisory Services</h2>
            </div>
            <div className="related-cards-grid">
              <div className="related-service-card">
                <h4>Carbon Footprint Assessment</h4>
                <p>Track Scope 1, 2, and 3 emissions across operations and supply chain branches.</p>
                <Link href="/services/carbon-footprint-assessment" className="learn-more-link">Learn More <ArrowRight size={14} /></Link>
              </div>
              <div className="related-service-card">
                <h4>GPCB CTE/CTO Compliance</h4>
                <p>Secure construction CTE and operating CTO clearances from GPCB.</p>
                <Link href="/services/gpcb-compliance" className="learn-more-link">Learn More <ArrowRight size={14} /></Link>
              </div>
              <div className="related-service-card">
                <h4>Net Zero Strategy</h4>
                <p>Design Science-Based near term targets and abatement cost mitigation roadmaps.</p>
                <Link href="/services/net-zero-strategy" className="learn-more-link">Learn More <ArrowRight size={14} /></Link>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA WITH LEAD FORM */}
        <ServiceCTA
          serviceName="ESG Consulting"
          label="SECURE COMPLIANCE"
          title="Unlock Enterprise Value Through Verified ESG Strategy"
          description="Let Green Minds India build your corporate ESG disclosures, coordinate third-party audits, and secure sustainability credentials."
        />

      </main>

      <Footer />

      <style jsx global>{`
        :root {
          --color-primary: #0f2112;
          --color-secondary: #0f5945;
          --color-accent: #c6f19d;
          --color-mint: #eaf2ec;
          --color-border: rgba(15, 89, 69, 0.12);
          --color-light-bg: #fafafa;
          --color-muted-text: #64748b;
          --shadow-lg: 0 10px 30px rgba(15, 33, 18, 0.05);
        }
        .service-hero {
          background: radial-gradient(circle at 10% 20%, rgba(198, 241, 157, 0.1) 0%, rgba(255, 255, 255, 0) 60%), #ffffff;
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
        .hero-trust-badges-row {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 24px;
          border-top: 1px solid var(--color-border);
          padding-top: 24px;
        }
        .badge-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12.5px;
          font-weight: 750;
          color: var(--color-primary);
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
        .why-highlight-card {
          position: relative;
          background: rgba(198, 241, 157, 0.08);
          border: 1px solid rgba(198, 241, 157, 0.4);
          border-radius: 16px;
          padding: 20px 24px;
          display: flex;
          gap: 16px;
        }
        .highlight-line {
          width: 4px;
          background: var(--color-secondary);
          border-radius: 9999px;
          flex-shrink: 0;
        }
        .highlight-text {
          font-size: 14.5px;
          font-weight: 550;
          color: var(--color-primary);
          line-height: 1.5;
          margin: 0;
          font-style: italic;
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
        .infographic-row-toggle {
          display: flex;
          gap: 10px;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--color-border);
          padding-bottom: 16px;
        }
        .infographic-btn {
          flex: 1;
          padding: 10px;
          border-radius: 10px;
          border: 1px solid var(--color-border);
          background: #ffffff;
          font-weight: 750;
          font-size: 13px;
          color: var(--color-primary);
          cursor: pointer;
          transition: all 200ms ease;
        }
        .infographic-btn:hover { background: rgba(15, 89, 69, 0.02); }
        .infographic-btn.active {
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
          min-height: 220px;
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
          font-size: 15px;
          font-weight: 850;
          color: var(--color-primary);
          margin: 0 0 16px;
          font-family: "'Outfit', sans-serif";
        }
        .infographic-slide-content ul {
          list-style: none;
          padding: 0;
          margin: 0 0 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .infographic-slide-content li {
          font-size: 13.5px;
          color: #475569;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .slide-fact {
          font-size: 11px;
          font-weight: 750;
          color: var(--color-secondary);
          background: rgba(15, 89, 69, 0.04);
          padding: 8px 12px;
          border-radius: 8px;
          display: inline-block;
        }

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
        .section-dashboard-mockup {
          padding: 100px 0;
          background: #ffffff;
          border-bottom: 1px solid var(--color-border);
        }
        .mockup-window {
          background: #0d131a; border-radius: 20px; overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.15); border: 1px solid rgba(255,255,255,0.08);
        }
        .mockup-header-bar {
          background: #141b25; padding: 16px 24px; display: flex; flex-direction: column; gap: 16px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        @media (min-width: 768px) {
          .mockup-header-bar { flex-direction: row; align-items: center; justify-content: space-between; }
        }
        .mac-buttons { display: flex; gap: 6px; }
        .dot-mac { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
        .red-dot { background: #ff5f56; }
        .yellow-dot { background: #ffbd2e; }
        .green-dot { background: #27c93f; }
        .mockup-url-field {
          background: #090d12; color: rgba(255,255,255,0.4); font-size: 11px;
          padding: 6px 20px; border-radius: 6px; width: 100%; max-width: 320px; text-align: center;
        }
        .facility-toggles-row { display: flex; gap: 8px; }
        .facility-toggle-btn {
          background: transparent; border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.6); padding: 6px 12px; font-size: 11.5px; border-radius: 6px;
          cursor: pointer; transition: all 200ms ease;
        }
        .facility-toggle-btn:hover { color: #ffffff; background: rgba(255,255,255,0.03); }
        .facility-toggle-btn.active { background: var(--color-secondary); color: #ffffff; border-color: var(--color-secondary); }
        .mockup-body-inner { padding: 24px; }
        .mockup-stats-grid { display: grid; grid-template-columns: 1fr; gap: 16px; margin-bottom: 20px; }
        @media (min-width: 576px) {
          .mockup-stats-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (min-width: 992px) {
          .mockup-stats-grid { grid-template-columns: 1fr 1fr 1fr 1fr; }
        }
        .mockup-stat-box {
          background: #141b25; padding: 20px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.05);
        }
        .box-lbl {
          font-size: 10px; font-weight: 750; color: rgba(255,255,255,0.4); text-transform: uppercase;
          display: block; margin-bottom: 6px;
        }
        .mockup-stat-box h3 { font-size: 20px; color: #ffffff; margin: 0 0 6px; font-weight: 800; }
        .box-trend { font-size: 11px; color: rgba(255,255,255,0.3); font-weight: 500; }
        .green-text { color: #27c93f !important; }
        .mockup-hotspot-panel {
          background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 12px; padding: 16px 20px; display: flex; justify-content: space-between;
          align-items: center; flex-wrap: wrap; gap: 16px; margin-bottom: 20px;
        }
        .alert-circle-icon { color: #10b981; }
        .hotspot-action-btn {
          background: transparent; border: 1px solid rgba(16, 185, 129, 0.4);
          color: #10b981; font-size: 11px; font-weight: 750; padding: 6px 12px; border-radius: 6px;
          cursor: pointer; transition: all 250ms ease;
        }
        .hotspot-action-btn:hover { background: rgba(16, 185, 129, 0.1); }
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
        .section-faqs {
          padding: 100px 0;
          background: #ffffff;
          border-bottom: 1px solid var(--color-border);
        }
        .faq-accordion-item-service:hover {
          border-color: rgba(16, 185, 129, 0.4) !important;
          box-shadow: 0 4px 20px rgba(15,33,18,0.02);
        }
        .section-related {
          padding: 100px 0;
          background: radial-gradient(circle at 50% 50%, rgba(15, 89, 69, 0.02) 0%, rgba(255, 255, 255, 0) 80%), #fafafa;
          border-bottom: 1px solid var(--color-border);
        }
        .related-cards-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
        @media (min-width: 768px) {
          .related-cards-grid { grid-template-columns: 1fr 1fr 1fr; }
        }
        .related-service-card {
          background: #fafafa; border: 1px solid var(--color-border); border-radius: 20px;
          padding: 32px; display: flex; flex-direction: column; gap: 16px; transition: all 300ms ease;
        }
        .related-service-card:hover {
          border-color: rgba(15, 89, 69, 0.3); background: #ffffff; transform: translateY(-4px); box-shadow: var(--shadow-lg);
        }
        .related-service-card h4 { font-size: 17px; font-weight: 850; color: var(--color-primary); margin: 0; font-family: "'Outfit', sans-serif"; }
        .related-service-card p { font-size: 13.5px; line-height: 1.6; color: var(--color-muted-text); margin: 0; }
        .learn-more-link { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 750; color: var(--color-secondary); margin-top: auto; }
        .learn-more-link:hover { color: var(--color-primary); }
        .final-cinematic-cta {
          position: relative; padding: 120px 0;
          background: linear-gradient(135deg, #0f5945 0%, #0b3a2a 100%);
          overflow: hidden;
          display: flex; align-items: center; justify-content: center;
        }
        .final-cinematic-cta::before {
          content: ""; position: absolute; top: 0; right: 0; width: 250px; height: 250px;
          background-image: url('/images/pattern-dots.png'); background-size: contain; background-repeat: no-repeat;
          opacity: 0.15; pointer-events: none; z-index: 1;
        }
        .final-cinematic-cta::after {
          content: ""; position: absolute; bottom: 0; left: 0; width: 250px; height: 250px;
          background-image: url('/images/pattern-dots.png'); background-size: contain; background-repeat: no-repeat;
          opacity: 0.15; pointer-events: none; z-index: 1;
        }
        .cta-headline { font-size: clamp(30px, 5vw, 44px); font-family: "'Outfit', sans-serif"; line-height: 1.15; font-weight: 850; color: #ffffff; letter-spacing: -1px; margin: 0 0 20px; }
        .cta-support-p { font-size: 16.5px; line-height: 1.6; color: rgba(255,255,255,0.7); max-width: 600px; margin: 0 auto 36px; }
        .cta-buttons-row { display: flex; justify-content: center; gap: 16px; flex-wrap: wrap; }
        .white-btn { color: #ffffff !important; border-color: rgba(255,255,255,0.2) !important; display: inline-flex; align-items: center; }
        .white-btn:hover { background: rgba(255,255,255,0.05) !important; border-color: #ffffff !important; }
        .cta-bg-gradient {
          position: absolute; top: 0; left: 0; right: 0; bottom: 0;
          background: radial-gradient(circle at 80% 90%, rgba(16, 185, 129, 0.15) 0%, transparent 60%), radial-gradient(circle at 20% 10%, rgba(198, 241, 157, 0.1) 0%, transparent 60%);
          z-index: 2;
        }
      `}</style>
    </>
  );
}
