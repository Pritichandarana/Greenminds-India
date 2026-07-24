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

export default function CarbonFootprintPage() {
  // States for interactive components
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"ghg" | "iso" | "brsr" | "cbam" | "ecovadis">("ghg");
  const [activeTimelineStep, setActiveTimelineStep] = useState<number>(0);
  const [activeScopeInfographic, setActiveScopeInfographic] = useState<number>(0);
  const [activeIndustrySlide, setActiveIndustrySlide] = useState<number>(0);
  const [dashboardFacility, setDashboardFacility] = useState<"all" | "plantA" | "plantB">("all");

  // FAQs Array (12 items)
  const faqs = [
    {
      q: "What is a Carbon Footprint Assessment?",
      a: "A Carbon Footprint Assessment is a structured audit that calculates the total greenhouse gas (GHG) emissions generated directly and indirectly by an organization's operations. It maps emissions across Scope 1 (direct combustion), Scope 2 (purchased electricity), and Scope 3 (value chain activities), providing a certified baseline for decarbonization."
    },
    {
      q: "How are Scope 1, 2, and 3 emissions calculated?",
      a: "Emissions are calculated by collecting operational activity data (such as fuel bills, utility statements, logistics records) and applying verified emission factors from standard databases (e.g. DEFRA, IPCC, Ecoinvent) using the formula: Activity Data × Emission Factor = CO2 Equivalent (CO2e)."
    },
    {
      q: "What is the difference between Scope 1, 2, and 3?",
      a: "Scope 1 includes direct emissions from sources owned or controlled by the company (e.g., boilers, company vehicles). Scope 2 includes indirect emissions from purchased electricity, steam, heating, or cooling consumed by the firm. Scope 3 covers all other indirect emissions across the entire value chain (e.g., supplier emissions, employee commute, waste disposal)."
    },
    {
      q: "Is Carbon Footprint Assessment mandatory in India?",
      a: "Yes, for the top 1,000 listed entities by market capitalization under SEBI's Business Responsibility and Sustainability Report (BRSR) framework. Additionally, listed companies must assure their supply chain footprints, making it indirectly mandatory for downstream manufacturers and vendors."
    },
    {
      q: "How long does a carbon audit take to complete?",
      a: "A standard corporate audit takes 4 to 8 weeks, depending on the complexity of the organization, the number of facilities, and the availability of primary utility data. Scope 3 calculations typically extend the timeline by 2 to 3 weeks due to supply chain data sourcing."
    },
    {
      q: "Which standards does Green Minds follow?",
      a: "We strictly align calculations with the GHG Protocol Corporate Accounting and Reporting Standard and the ISO 14064-1:2018 specification. This ensures audit reports are universally accepted by global buyers, carbon registries, and international custom borders."
    },
    {
      q: "Can a carbon footprint assessment improve our EcoVadis rating?",
      a: "Absolutely. EcoVadis allocates significant points to carbon reporting and verification under its Environment theme. Submitting an ISO 14064 verified carbon inventory can boost your score by 15–20 points, helping secure Silver or Gold status."
    },
    {
      q: "What are the primary business benefits of an assessment?",
      a: "Beyond regulatory compliance, it helps organizations identify energy hotspots to cut utility bills, qualify for sustainability-linked corporate loans, satisfy global buyer vendor audits, mitigate overseas border tariffs (like CBAM), and attract green capital."
    },
    {
      q: "What common mistakes do businesses make in carbon accounting?",
      a: "Common pitfalls include failing to define correct organizational boundaries, relying on generic secondary estimations instead of actual utility bills, ignoring upstream transport emissions, and failing to maintain auditable logs for third-party verifiers."
    },
    {
      q: "What deliverables does Green Minds provide?",
      a: "We deliver a comprehensive Carbon Inventory Report, an ISO 14064 audit-ready data workbook, a custom emission hotspots dashboard, and an actionable Net-Zero reduction roadmap listing cost-optimized mitigation actions."
    },
    {
      q: "How often should a carbon footprint assessment be updated?",
      a: "Assessments are typically updated annually to monitor performance against reduction targets, comply with SEBI BRSR reporting cycles, and present fresh metrics to overseas clients."
    },
    {
      q: "Do you assist in third-party validation and assurance?",
      a: "Yes. Green Minds prepares all calculations, conversion factor sheets, and activity logs to meet verification criteria. We coordinate directly with independent ISO 14064 and SEBI accredited auditors to secure final assurance statements."
    }
  ];

  // Industry Carousel Data
  const industries = [
    { name: "Chemical Processing", challenge: "High thermal energy load & chemical process emissions", solution: "GPCB clearance mapping & Scope 1 mitigation audits", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80" },
    { name: "Metallurgy & Foundries", challenge: "Scope 1 boundary emissions under EU CBAM borders", solution: "Embedded carbon assessments & CBAM reporting compliance", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80" },
    { name: "Pharmaceuticals", challenge: "High-purity HVAC energy demand & solvent footprinting", solution: "Scope 2 optimization & green packaging life cycle audits", image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=800&q=80" },
    { name: "Textiles & Apparel", challenge: "Water-intensive operations & upstream raw material logs", solution: "Scope 3 supply chain tracing & Zero Liquid Discharge reports", image: "https://images.unsplash.com/photo-1558191053-c03db2757e3d?auto=format&fit=crop&w=800&q=80" },
    { name: "Automotive & Parts", challenge: "Scope 3 supply audits & component material footprinting", solution: "Product LCA (Life Cycle Assessment) & vendor carbon data sets", image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=800&q=80" },
    { name: "Export Businesses", challenge: "Strict compliance certificates requested by overseas buyers", solution: "ISO 14064 inventory verification & EcoVadis scorecard updates", image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80" }
  ];

  // Timeline Step Data
  const timelineSteps = [
    { title: "Discovery Workshop", duration: "Week 1", desc: "Setting boundaries, identifying facilities, and aligning targets with business leaders." },
    { title: "Data Collection", duration: "Week 2-3", desc: "Gathering utility invoices, logistics logs, and supplier bills through our data templates." },
    { title: "Carbon Mapping", duration: "Week 4", desc: "Mapping activity logs to Scope 1, Scope 2, and Scope 3 emission factors." },
    { title: "Calculation & Modeling", duration: "Week 5", desc: "Computing metrics using verified methodologies (GHG Protocol & ISO 14064)." },
    { title: "Draft Reporting", duration: "Week 6", desc: "Generating inventory worksheets, identifying hotspots, and reviewing figures." },
    { title: "Reduction Roadmap", duration: "Week 7-8", desc: "Finalizing Net-Zero strategies, marginal abatement costs, and scheduling verification." }
  ];

  // Dashboard Data Mockup based on Facility toggle
  const getDashboardData = () => {
    switch (dashboardFacility) {
      case "plantA":
        return { total: "1,840 tCO2e", s1: "620", s2: "940", s3: "280", hotspot: "Electricity Grid Consumption (51%)" };
      case "plantB":
        return { total: "1,520 tCO2e", s1: "310", s2: "810", s3: "400", hotspot: "Boiler Coal Combustion (44%)" };
      default:
        return { total: "4,820 tCO2e", s1: "1,210", s2: "2,150", s3: "1,460", hotspot: "Indirect Purchase Grid Power (45%)" };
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

              {/* Left Column: Heading and Value hooks */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
                <span className="section-label-glow">CARBON FOOTPRINT ASSESSMENT</span>

                <h1 className="hero-editorial-h1">
                  Measure. Understand. Reduce.
                  Your <span className="gradient-heading">Carbon Impact</span> Starts Here.
                </h1>

                <p className="hero-editorial-p">
                  Accurately compute Scope 1, Scope 2, and Scope 3 greenhouse gas footprints. Green Minds India builds audit-ready carbon inventories aligned with ISO 14064 and GHG Protocol, securing compliance clearance, investor backing, and export market access.
                </p>

                <div className="hero-ctas-row">
                  <Link href="/contact" className="btn-primary-glow">
                    Book Carbon Assessment
                  </Link>
                  <Link href="/contact" className="btn-secondary-outline">
                    Talk to an ESG Expert
                  </Link>
                </div>

                <div className="hero-trust-badges-row">
                  <div className="badge-item"><ShieldCheck size={16} /> GHG Protocol</div>
                  <div className="badge-item"><ShieldCheck size={16} /> ISO 14064</div>
                  <div className="badge-item"><ShieldCheck size={16} /> Scope 1 • 2 • 3</div>
                  <div className="badge-item"><ShieldCheck size={16} /> Audit Assured</div>
                </div>
              </div>

              {/* Right Column: Premium Image with Floating Glass Cards */}
              <div className="hero-visual-wrapper">
                <div className="hero-main-image-container">
                  <Image
                    src="/images/carbon_dashboard_hero.png"
                    alt="Carbon dashboard and sustainable control room visual composition"
                    fill
                    priority
                    style={{ objectFit: "cover", borderRadius: "24px" }}
                  />
                  <div className="hero-visual-overlay" />
                </div>

                {/* Floating Glass Card 1 */}
                <div className="floating-glass-card card-top-left">
                  <div className="card-icon-indicator scope-1-color"><Zap size={14} /></div>
                  <div>
                    <span className="card-lbl">Scope 1 (Direct)</span>
                    <span className="card-val">1,210 tCO2e</span>
                  </div>
                </div>

                {/* Floating Glass Card 2 */}
                <div className="floating-glass-card card-mid-right">
                  <div className="card-icon-indicator scope-2-color"><Leaf size={14} /></div>
                  <div>
                    <span className="card-lbl">Scope 2 (Indirect)</span>
                    <span className="card-val">2,150 tCO2e</span>
                  </div>
                </div>

                {/* Floating Glass Card 3 */}
                <div className="floating-glass-card card-bottom-left">
                  <div className="card-icon-indicator scope-3-color"><Globe size={14} /></div>
                  <div>
                    <span className="card-lbl">Scope 3 (Value Chain)</span>
                    <span className="card-val">1,460 tCO2e</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 1: WHY CARBON ASSESSMENT MATTERS */}
        <section className="section-why-matters">
          <div className="container">
            <div className="why-matters-split-grid">

              {/* Storytelling Text */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
                <span className="sub-tag-line">REGULATORY & TRADE FORESIGHT</span>
                <h2 className="section-heading">Why Measuring Carbon is Essential for Modern Enterprises</h2>
                <div className="editorial-paragraphs">
                  <p>
                    A carbon audit is no longer just a checkbox for sustainability brochures. It is a critical operational document. For manufacturers, foundries, and chemical units, it is the direct key to securing regulatory approvals and continuing international trade operations.
                  </p>
                  <p>
                    With global supply chains prioritizing vendors that disclose audited footprints, failing to declare Scope 1, 2, and 3 profiles risks contract termination. Measuring emissions translates utility, fuel, and transport records into auditable metric numbers, establishing clear strategic advantages.
                  </p>
                </div>

                <div className="why-highlight-card">
                  <div className="highlight-line" />
                  <p className="highlight-text">&quot;Accurate GHG Scope 1, 2, and 3 calculations are essential to defend against export border tariffs and fulfill SEBI compliance.&quot;</p>
                </div>
              </div>

              {/* Infographic Dashboard Block */}
              <div className="infographic-container-box">
                <h4 className="infographic-title">Scope Boundaries Infographic</h4>
                <p className="infographic-subtitle">Select a scope level to preview the audit mapping</p>

                <div className="infographic-row-toggle">
                  {[1, 2, 3].map((num) => (
                    <button
                      key={num}
                      className={`infographic-btn ${activeScopeInfographic === num ? "active" : ""}`}
                      onClick={() => setActiveScopeInfographic(num)}
                    >
                      Scope {num}
                    </button>
                  ))}
                </div>

                <div className="infographic-display-screen">
                  {activeScopeInfographic === 1 && (
                    <div className="infographic-slide-content">
                      <div className="slide-badge scope-1-bg">Direct Emissions</div>
                      <h5>Scope 1: Owned & Controlled Sources</h5>
                      <ul>
                        <li><Check size={14} /> Direct fuel combustion in boiler units</li>
                        <li><Check size={14} /> On-site furnace operation and foundry casting</li>
                        <li><Check size={14} /> Owned company transportation and delivery fleets</li>
                      </ul>
                      <div className="slide-fact">Audit Metric: Liters of fuel burned / tons of coal utilized</div>
                    </div>
                  )}
                  {activeScopeInfographic === 2 && (
                    <div className="infographic-slide-content">
                      <div className="slide-badge scope-2-bg">Purchased Utility</div>
                      <h5>Scope 2: Purchased Electricity & Energy</h5>
                      <ul>
                        <li><Check size={14} /> Electricity drawn from regional utility grids</li>
                        <li><Check size={14} /> Purchased industrial steam for chemical reaction boilers</li>
                        <li><Check size={14} /> District cooling system consumption metrics</li>
                      </ul>
                      <div className="slide-fact">Audit Metric: Kilowatt-hours (kWh) consumed from billing logs</div>
                    </div>
                  )}
                  {activeScopeInfographic === 3 && (
                    <div className="infographic-slide-content">
                      <div className="slide-badge scope-3-bg">Value Chain</div>
                      <h5>Scope 3: Upstream & Downstream Activities</h5>
                      <ul>
                        <li><Check size={14} /> Supplier manufacturing carbon intensities</li>
                        <li><Check size={14} /> Upstream logistics, transport, and air freight</li>
                        <li><Check size={14} /> Waste generated in operations & product disposal</li>
                      </ul>
                      <div className="slide-fact">Audit Metric: Ton-kilometers shipped / supplier carbon datasets</div>
                    </div>
                  )}
                  {activeScopeInfographic === 0 && (
                    <div className="infographic-slide-content" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center" }}>
                      <Globe size={40} style={{ color: "var(--color-secondary)", marginBottom: "16px" }} />
                      <p style={{ color: "var(--color-primary)", fontWeight: 700, margin: 0 }}>Click one of the Scope buttons above to visualize emission boundaries.</p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SERVICE PROCESS TABS SECTION */}
        <ServiceProcessTabs
          serviceName={SERVICE_PROCESS_DATA["carbon-footprint-assessment"].serviceName}
          tabs={SERVICE_PROCESS_DATA["carbon-footprint-assessment"].tabs}
        />

        <BentoShowcase
          subTag="BENTO SCOPE DETAILS"
          description="Our carbon accounting assessments cover all compliance modules from preliminary physical audits to final Net-Zero roadmaps."
          title={
            <>
              Detailed <span className="gradient-heading">Auditable Modules</span> We Deliver
            </>
          }
          cards={[
            {
              title: "Scope 1 Assessment",
              description: "Direct tracking of combustion sources, furnace stacks, boilers, and vehicle fleets. We calculate precise emission loads using utility fuel records and calibrated flow meters.",
              footer: "ISO 14064 Compliant",
              icon: <Zap size={24} />,
              isFeatured: true
            },
            {
              title: "Scope 2 Assessment",
              description: "Calculates indirect electricity usage, utility billing data, and grid carbon intensities across all manufacturing facilities.",
              footer: "Grid Intensity Aligned",
              icon: <Leaf size={24} />
            },
            {
              title: "Scope 3 Tracing",
              description: "Mapping supplier carbon files, logistics transportation, and operations waste streams across 15 standard protocol categories.",
              footer: "Supply Chain Audited",
              icon: <Globe size={24} />
            },
            {
              title: "Calculated Primary Datasets",
              description: "Establishing automated calculation sheets, conversion factor templates, and primary activity logs. No estimations; we build auditable pathways that external verifiers approve.",
              footer: "Audit-Ready workbook",
              icon: <Database size={24} />
            },
            {
              title: "Decarbonization Hotspots",
              description: "Pinpointing high-carbon areas in production lines (e.g. steam systems, logistics links) and mapping abatement cost curves to schedule reductions without dropping plant throughput.",
              footer: "Actionable Roadmap",
              icon: <BarChart3 size={24} />
            },
            {
              title: "Advisory Reports",
              description: "Executive compliance dossiers matching overseas client guidelines, GPCB rules, and SEBI BRSR templates.",
              footer: "Regulatory Approved",
              icon: <FileSpreadsheet size={24} />,
              isFeatured: true
            }
          ]}
        />

        {/* SECTION 3: ASSESSMENT METHODOLOGY - TIMELINE */}
        <section className="section-timeline">
          <div className="container">

            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">OUR PROCESS</span>
              <h2 className="section-heading">Our Carbon Audit Methodology</h2>
              <p style={{ maxWidth: "600px", margin: "16px auto 0", color: "var(--color-muted-text)" }}>
                A structured, engineering-led workflow to transition raw utility bills into verified carbon inventory dossiers.
              </p>
            </div>

            <div className="timeline-horizontal-flow">
              <div className="timeline-line-track">
                <div
                  className="timeline-line-progress"
                  style={{ width: `${(activeTimelineStep / (timelineSteps.length - 1)) * 100}%` }}
                />
              </div>

              <div className="timeline-nodes-row">
                {timelineSteps.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTimelineStep(idx)}
                    className={`timeline-node-btn ${activeTimelineStep === idx ? "active" : ""} ${idx < activeTimelineStep ? "completed" : ""}`}
                  >
                    <div className="node-circle">
                      {idx < activeTimelineStep ? <CheckCircle2 size={16} /> : idx + 1}
                    </div>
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

        {/* SECTION 4: INTERACTIVE CARBON DASHBOARD MOCKUP */}
        <section className="section-dashboard-mockup">
          <div className="container">

            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">SOFTWARE MOCKUP</span>
              <h2 className="section-heading">Enterprise Carbon Reporting Interface</h2>
              <p style={{ maxWidth: "600px", margin: "16px auto 0", color: "var(--color-muted-text)" }}>
                An interactive preview of the compliance dashboards we build to track carbon intensity indices across facilities.
              </p>
            </div>

            <div className="mockup-window">

              {/* Mockup Header/Tab bar */}
              <div className="mockup-header-bar">
                <div className="mac-buttons">
                  <span className="dot-mac red-dot" />
                  <span className="dot-mac yellow-dot" />
                  <span className="dot-mac green-dot" />
                </div>
                <div className="mockup-url-field">
                  dashboard.greenmindsindia.com/emissions-portal
                </div>
                <div className="facility-toggles-row">
                  <button
                    onClick={() => setDashboardFacility("all")}
                    className={`facility-toggle-btn ${dashboardFacility === "all" ? "active" : ""}`}
                  >
                    All Facilities
                  </button>
                  <button
                    onClick={() => setDashboardFacility("plantA")}
                    className={`facility-toggle-btn ${dashboardFacility === "plantA" ? "active" : ""}`}
                  >
                    Foundry Plant A
                  </button>
                  <button
                    onClick={() => setDashboardFacility("plantB")}
                    className={`facility-toggle-btn ${dashboardFacility === "plantB" ? "active" : ""}`}
                  >
                    Chemical Plant B
                  </button>
                </div>
              </div>

              {/* Mockup Body Content */}
              <div className="mockup-body-inner">

                {/* Stats row */}
                <div className="mockup-stats-grid">
                  <div className="mockup-stat-box">
                    <span className="box-lbl">Total Inventory Emissions</span>
                    <h3>{dashboardData.total}</h3>
                    <span className="box-trend green-text">✓ Aligned with ISO 14064</span>
                  </div>
                  <div className="mockup-stat-box">
                    <span className="box-lbl">Scope 1 (Direct)</span>
                    <h3>{dashboardData.s1} tCO2e</h3>
                    <span className="box-trend">Fuel & Stack logs</span>
                  </div>
                  <div className="mockup-stat-box">
                    <span className="box-lbl">Scope 2 (Indirect)</span>
                    <h3>{dashboardData.s2} tCO2e</h3>
                    <span className="box-trend">Purchased Utility Grid</span>
                  </div>
                  <div className="mockup-stat-box">
                    <span className="box-lbl">Scope 3 (Value Chain)</span>
                    <h3>{dashboardData.s3} tCO2e</h3>
                    <span className="box-trend">Supplier Log metrics</span>
                  </div>
                </div>

                {/* Hotspot banner */}
                <div className="mockup-hotspot-panel">
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div className="alert-circle-icon"><Award size={16} /></div>
                    <div>
                      <strong style={{ display: "block", fontSize: "13px", color: "var(--color-primary)" }}>Primary Decarbonization Hotspot</strong>
                      <span style={{ fontSize: "12px", color: "var(--color-muted-text)" }}>{dashboardData.hotspot}</span>
                    </div>
                  </div>
                  <button className="hotspot-action-btn">Analyze Abatement Cost</button>
                </div>

                {/* Charts Layout simulation */}
                <div className="mockup-charts-grid">
                  <div className="mockup-chart-card">
                    <h5>Monthly Emissions Trend (tCO2e)</h5>
                    <div className="simulated-bar-chart">
                      <div className="bar-col" style={{ height: "40%" }}><span className="bar-val-lbl">320</span></div>
                      <div className="bar-col" style={{ height: "60%" }}><span className="bar-val-lbl">440</span></div>
                      <div className="bar-col" style={{ height: "80%" }}><span className="bar-val-lbl">580</span></div>
                      <div className="bar-col" style={{ height: "55%" }}><span className="bar-val-lbl">410</span></div>
                      <div className="bar-col" style={{ height: "70%" }}><span className="bar-val-lbl">510</span></div>
                      <div className="bar-col" style={{ height: "45%" }}><span className="bar-val-lbl">330</span></div>
                    </div>
                    <div className="chart-months-labels">
                      <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                    </div>
                  </div>
                  <div className="mockup-chart-card">
                    <h5>Verification Quality Checklist</h5>
                    <ul className="checklist-sim">
                      <li><span className="bullet-sim check">✓</span> Boundary verification complete</li>
                      <li><span className="bullet-sim check">✓</span> Grid emission factor matrices verified</li>
                      <li><span className="bullet-sim check">✓</span> Scope 3 upstream transport models loaded</li>
                      <li><span className="bullet-sim pending">...</span> Third-party validation dossier prepared</li>
                    </ul>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>



        {/* SECTION 6: INDUSTRIES WE HELP */}
        <section className="section-industries">
          <div className="container">

            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">SECTOR EXPERIENCE</span>
              <h2 className="section-heading">Tailored Solutions for Decarbonization</h2>
              <p style={{ maxWidth: "600px", margin: "16px auto 0", color: "var(--color-muted-text)" }}>
                We don&apos;t offer generic advice. We customize our carbon audits to address specific industry engineering parameters.
              </p>
            </div>

            <div className="industries-carousel-wrapper">
              <div className="carousel-control-row">
                <div className="slide-indicators">
                  {industries.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveIndustrySlide(idx)}
                      className={`indicator-dot ${activeIndustrySlide === idx ? "active" : ""}`}
                    />
                  ))}
                </div>
              </div>

              <div className="carousel-display-box">
                <div className="industry-slide-grid">
                  <div className="industry-image-panel">
                    <Image
                      src={industries[activeIndustrySlide].image}
                      alt={industries[activeIndustrySlide].name}
                      fill
                      style={{ objectFit: "cover", borderRadius: "16px" }}
                    />
                  </div>
                  <div className="industry-text-panel">
                    <span className="industry-count-tag">SECTOR 0{activeIndustrySlide + 1}</span>
                    <h3>{industries[activeIndustrySlide].name}</h3>

                    <div className="challenge-block">
                      <strong>Sector Hurdle:</strong>
                      <p>{industries[activeIndustrySlide].challenge}</p>
                    </div>

                    <div className="solution-block">
                      <strong>Green Minds Solution:</strong>
                      <p>{industries[activeIndustrySlide].solution}</p>
                    </div>

                    <Link href="/contact" className="industry-arrow-btn">
                      Request Sector Profile <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        <RegulationsShowcase title={<>Aligned with <span className="gradient-heading">Global Carbon Accreditations</span></>} />



        {/* SECTION 9: FAQS */}
        <section className="section-faqs">
          <div className="container" style={{ maxWidth: "800px" }}>

            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span className="sub-tag-line">FAQ</span>
              <h2 className="section-heading">Carbon Accounting Frequently Asked Questions</h2>
              <p style={{ maxWidth: "600px", margin: "16px auto 0", color: "var(--color-muted-text)" }}>
                Understand regulations, calculation processes, and validation timelines.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="faq-accordion-item-service"
                  style={{
                    background: "rgba(255,255,255,0.7)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "16px",
                    overflow: "hidden",
                    transition: "all 300ms ease"
                  }}
                >
                  <button
                    onClick={() => setActiveFaqIndex(activeFaqIndex === idx ? null : idx)}
                    style={{
                      width: "100%",
                      padding: "24px",
                      background: "transparent",
                      border: "none",
                      outline: "none",
                      textAlign: "left",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "20px"
                    }}
                  >
                    <span style={{ fontSize: "16px", fontWeight: 750, color: "var(--color-primary)", fontFamily: "'Outfit', sans-serif" }}>
                      {faq.q}
                    </span>
                    <span style={{
                      fontSize: "20px",
                      fontWeight: 300,
                      color: "var(--color-secondary)",
                      transform: activeFaqIndex === idx ? "rotate(45deg)" : "rotate(0deg)",
                      transition: "transform 250ms ease",
                      display: "inline-block"
                    }}>
                      +
                    </span>
                  </button>

                  <div style={{
                    maxHeight: activeFaqIndex === idx ? "400px" : "0px",
                    opacity: activeFaqIndex === idx ? 1 : 0,
                    transition: "all 300ms cubic-bezier(0.25, 1, 0.5, 1)",
                    overflow: "hidden"
                  }}>
                    <div style={{ padding: "0 24px 24px", fontSize: "14.5px", lineHeight: 1.6, color: "var(--color-muted-text)" }}>
                      {faq.a}
                    </div>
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
                <h4>ESG Consulting</h4>
                <p>Materiality assessment, corporate ESG disclosures (GRI, SASB), and sustainability ratings improvement.</p>
                <Link href="/about" className="learn-more-link">Learn More <ArrowRight size={14} /></Link>
              </div>

              <div className="related-service-card">
                <h4>CBAM Advisory</h4>
                <p>Embedded emission tracking, custom boundary modeling, and validation reports for exporters to the EU.</p>
                <Link href="/about" className="learn-more-link">Learn More <ArrowRight size={14} /></Link>
              </div>

              <div className="related-service-card">
                <h4>EcoVadis Consulting</h4>
                <p>Policy reviews, environmental KPI tracing, procurement policy drafts, and scorecard optimization.</p>
                <Link href="/about" className="learn-more-link">Learn More <ArrowRight size={14} /></Link>
              </div>

            </div>

          </div>
        </section>

        {/* FINAL CINEMATIC CTA WITH LEAD FORM */}
        <ServiceCTA
          serviceName="Carbon Footprint Assessment"
          label="SECURE COMPLIANCE"
          title="Start Building a Low-Carbon Future Today"
          description="Let Green Minds India help your enterprise compute carbon boundary inventories, satisfy external validation audits, and turn compliance tasks into competitive commercial advantages."
        />

      </main>

      <Footer />

      {/* Styled JSX layout overrides */}
      <style jsx global>{`
        /* Global theme variables matching greenminds design system */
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

        /* Cinematic Hero Styling */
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
          .hero-split-grid {
            grid-template-columns: 1.1fr 0.9fr;
          }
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

        /* Hero Visual Right Side container */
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
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to top, rgba(15, 33, 18, 0.15), transparent);
          pointer-events: none;
        }

        /* Floating Glass Cards */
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
        .card-top-left {
          top: 30px;
          left: -20px;
        }
        .card-mid-right {
          top: 50%;
          right: -20px;
          transform: translateY(-50%);
        }
        .card-mid-right:hover {
          transform: translateY(-54%) scale(1.02);
        }
        .card-bottom-left {
          bottom: 30px;
          left: -20px;
        }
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

        /* Section 1: Why Carbon Assessment Matters */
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
          .why-matters-split-grid {
            grid-template-columns: 1fr 1fr;
            gap: 80px;
          }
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

        /* Infographic Block */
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
        .infographic-btn:hover {
          background: rgba(15, 89, 69, 0.02);
        }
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



        /* Timeline Process Section */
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
          top: 24px;
          left: 40px;
          right: 40px;
          height: 2px;
          background: rgba(15, 89, 69, 0.1);
          z-index: 1;
        }
        .timeline-line-progress {
          height: 100%;
          background: var(--color-secondary);
          transition: width 400ms ease;
        }
        .timeline-nodes-row {
          display: flex;
          justify-content: space-between;
          position: relative;
          z-index: 2;
          overflow-x: auto;
          scrollbar-width: none;
          gap: 20px;
        }
        .timeline-nodes-row::-webkit-scrollbar {
          display: none;
        }
        .timeline-node-btn {
          background: transparent;
          border: none;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          outline: none;
          min-width: 120px;
        }
        .node-circle {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #ffffff;
          border: 2px solid rgba(15, 89, 69, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 800;
          color: var(--color-muted-text);
          transition: all 300ms ease;
        }
        .timeline-node-btn:hover .node-circle {
          border-color: var(--color-secondary);
          color: var(--color-secondary);
        }
        .timeline-node-btn.active .node-circle {
          background: var(--color-secondary);
          border-color: var(--color-secondary);
          color: #ffffff;
          box-shadow: 0 0 15px rgba(15, 89, 69, 0.3);
        }
        .timeline-node-btn.completed .node-circle {
          color: var(--color-secondary);
          border-color: var(--color-secondary);
        }
        .node-lbl {
          font-size: 12.5px;
          font-weight: 750;
          color: var(--color-primary);
          white-space: nowrap;
          transition: color 300ms ease;
        }
        .timeline-node-btn.active .node-lbl {
          color: var(--color-secondary);
        }
        .timeline-active-content-box {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: 20px;
          padding: 32px;
          max-width: 680px;
          margin: 0 auto;
          box-shadow: var(--shadow-lg);
        }
        .active-step-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        .step-count {
          font-size: 10px;
          font-weight: 850;
          color: var(--color-secondary);
          letter-spacing: 1px;
        }
        .step-duration {
          font-size: 11px;
          font-weight: 750;
          color: var(--color-accent);
          background: rgba(15, 89, 69, 0.06);
          padding: 4px 10px;
          border-radius: 9999px;
        }
        .timeline-active-content-box h3 {
          font-size: 20px;
          font-weight: 850;
          color: var(--color-primary);
          margin: 0 0 12px;
          font-family: "'Outfit', sans-serif";
        }
        .timeline-active-content-box p {
          font-size: 15px;
          line-height: 1.6;
          color: var(--color-muted-text);
          margin: 0;
        }

        /* Carbon Dashboard Mockup Section */
        .section-dashboard-mockup {
          padding: 100px 0;
          background: #ffffff;
          border-bottom: 1px solid var(--color-border);
        }
        .mockup-window {
          background: #0d131a; /* Dark software theme */
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.15);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .mockup-header-bar {
          background: #141b25;
          padding: 16px 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        @media (min-width: 768px) {
          .mockup-header-bar {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }
        .mac-buttons {
          display: flex;
          gap: 6px;
        }
        .dot-mac {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          display: inline-block;
        }
        .red-dot { background: #ff5f56; }
        .yellow-dot { background: #ffbd2e; }
        .green-dot { background: #27c93f; }
        .mockup-url-field {
          background: #090d12;
          color: rgba(255,255,255,0.4);
          font-size: 11px;
          padding: 6px 20px;
          border-radius: 6px;
          width: 100%;
          max-width: 320px;
          text-align: center;
        }
        .facility-toggles-row {
          display: flex;
          gap: 8px;
        }
        .facility-toggle-btn {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.6);
          padding: 6px 12px;
          font-size: 11.5px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 200ms ease;
        }
        .facility-toggle-btn:hover {
          color: #ffffff;
          background: rgba(255,255,255,0.03);
        }
        .facility-toggle-btn.active {
          background: var(--color-secondary);
          color: #ffffff;
          border-color: var(--color-secondary);
        }
        .mockup-body-inner {
          padding: 24px;
        }
        .mockup-stats-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
          margin-bottom: 20px;
        }
        @media (min-width: 576px) {
          .mockup-stats-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (min-width: 992px) {
          .mockup-stats-grid {
            grid-template-columns: 1fr 1fr 1fr 1fr;
          }
        }
        .mockup-stat-box {
          background: #141b25;
          padding: 20px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .box-lbl {
          font-size: 10px;
          font-weight: 750;
          color: rgba(255,255,255,0.4);
          text-transform: uppercase;
          display: block;
          margin-bottom: 6px;
        }
        .mockup-stat-box h3 {
          font-size: 20px;
          color: #ffffff;
          margin: 0 0 6px;
          font-weight: 800;
        }
        .box-trend {
          font-size: 11px;
          color: rgba(255,255,255,0.3);
          font-weight: 500;
        }
        .green-text {
          color: #27c93f !important;
        }

        /* Hotspots mockup banner */
        .mockup-hotspot-panel {
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 12px;
          padding: 16px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 20px;
        }
        .alert-circle-icon {
          color: #10b981;
        }
        .hotspot-action-btn {
          background: transparent;
          border: 1px solid rgba(16, 185, 129, 0.4);
          color: #10b981;
          font-size: 11px;
          font-weight: 750;
          padding: 6px 12px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 250ms ease;
        }
        .hotspot-action-btn:hover {
          background: rgba(16, 185, 129, 0.1);
        }

        /* Charts simulation */
        .mockup-charts-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        @media (min-width: 768px) {
          .mockup-charts-grid {
            grid-template-columns: 1.5fr 1fr;
          }
        }
        .mockup-chart-card {
          background: #141b25;
          padding: 24px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .mockup-chart-card h5 {
          font-size: 13.5px;
          color: #ffffff;
          margin: 0 0 24px;
          font-family: "'Outfit', sans-serif";
        }
        .simulated-bar-chart {
          display: flex;
          height: 140px;
          align-items: flex-end;
          justify-content: space-between;
          padding: 0 10px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .bar-col {
          width: 12%;
          background: var(--color-secondary);
          border-radius: 4px 4px 0 0;
          position: relative;
          transition: height 300ms ease;
        }
        .bar-col:hover {
          background: #10b981;
        }
        .bar-val-lbl {
          position: absolute;
          top: -20px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 9px;
          color: rgba(255,255,255,0.6);
        }
        .chart-months-labels {
          display: flex;
          justify-content: space-between;
          padding: 8px 10px 0;
          font-size: 10px;
          color: rgba(255,255,255,0.4);
        }
        .checklist-sim {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .checklist-sim li {
          font-size: 12.5px;
          color: rgba(255,255,255,0.7);
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .bullet-sim {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
        }
        .bullet-sim.check { background: rgba(16, 185, 129, 0.15); color: #10b981; }
        .bullet-sim.pending { background: rgba(255, 255, 255, 0.05); color: rgba(255,255,255,0.4); }

        /* Business Benefits */
        .section-benefits {
          padding: 100px 0;
          background: #fafafa;
          border-bottom: 1px solid var(--color-border);
        }
        .benefits-layout-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (min-width: 768px) {
          .benefits-layout-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (min-width: 992px) {
          .benefits-layout-grid {
            grid-template-columns: 1fr 1fr 1fr;
          }
        }
        .benefit-card {
          background: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: 20px;
          padding: 32px;
          position: relative;
          overflow: hidden;
          transition: all 300ms ease;
          box-shadow: 0 4px 15px rgba(0,0,0,0.01);
        }
        .benefit-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(16, 185, 129, 0.3);
        }
        .benefit-line-glow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--color-secondary);
          opacity: 0.6;
        }
        .benefit-card:hover .benefit-line-glow {
          opacity: 1;
          height: 4px;
          background: linear-gradient(90deg, var(--color-secondary), var(--color-accent));
        }
        .benefit-card h4 {
          font-size: 17px;
          font-weight: 850;
          color: var(--color-primary);
          margin: 0 0 12px;
          font-family: "'Outfit', sans-serif";
        }
        .benefit-card p {
          font-size: 14px;
          line-height: 1.6;
          color: var(--color-muted-text);
          margin: 0;
        }

        /* Sector Industries */
        .section-industries {
          padding: 100px 0;
          background: #ffffff;
          border-bottom: 1px solid var(--color-border);
        }
        .industries-carousel-wrapper {
          background: #fafafa;
          border: 1px solid var(--color-border);
          border-radius: 24px;
          padding: 32px;
          box-shadow: var(--shadow-lg);
        }
        .carousel-control-row {
          display: flex;
          justify-content: center;
          margin-bottom: 24px;
        }
        .slide-indicators {
          display: flex;
          gap: 8px;
        }
        .indicator-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(15, 89, 69, 0.15);
          border: none;
          cursor: pointer;
          padding: 0;
          transition: all 250ms ease;
        }
        .indicator-dot.active {
          background: var(--color-secondary);
          transform: scale(1.3);
          box-shadow: 0 0 6px var(--color-secondary);
        }
        .carousel-display-box {
          min-height: 360px;
        }
        .industry-slide-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
        }
        @media (min-width: 768px) {
          .industry-slide-grid {
            grid-template-columns: 1fr 1fr;
            align-items: center;
          }
        }
        .industry-image-panel {
          position: relative;
          height: 280px;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid var(--color-border);
        }
        .industry-text-panel {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .industry-count-tag {
          font-size: 10px;
          font-weight: 850;
          color: var(--color-secondary);
          letter-spacing: 1px;
        }
        .industry-text-panel h3 {
          font-size: 22px;
          font-weight: 850;
          color: var(--color-primary);
          margin: 0;
          font-family: "'Outfit', sans-serif";
        }
        .challenge-block, .solution-block {
          font-size: 14.5px;
          line-height: 1.5;
        }
        .challenge-block strong, .solution-block strong {
          color: var(--color-primary);
          display: block;
          margin-bottom: 4px;
        }
        .challenge-block p, .solution-block p {
          color: var(--color-muted-text);
          margin: 0;
        }
        .industry-arrow-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13.5px;
          font-weight: 750;
          color: var(--color-secondary);
          margin-top: 12px;
        }
        .industry-arrow-btn:hover {
          color: var(--color-primary);
        }

        /* Comparison Table */
        .section-comparison {
          padding: 100px 0;
          background: #fafafa;
          border-bottom: 1px solid var(--color-border);
        }
        .comparison-table-wrapper {
          overflow-x: auto;
          border-radius: 20px;
          border: 1px solid var(--color-border);
          box-shadow: var(--shadow-lg);
          background: #ffffff;
        }
        .comparison-styled-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          min-width: 700px;
        }
        .comparison-styled-table th {
          background: rgba(15, 89, 69, 0.04);
          color: var(--color-primary);
          font-weight: 850;
          padding: 20px 24px;
          font-size: 14.5px;
          border-bottom: 1px solid var(--color-border);
          font-family: "'Outfit', sans-serif";
        }
        .comparison-styled-table td {
          padding: 20px 24px;
          border-bottom: 1px solid var(--color-border);
          font-size: 14px;
          line-height: 1.5;
          vertical-align: top;
        }
        .comparison-styled-table tr:last-child td {
          border-bottom: none;
        }
        .gm-col {
          color: var(--color-primary);
          font-weight: 550;
          background: rgba(16, 185, 129, 0.01);
          width: 40%;
        }
        .trad-col {
          color: var(--color-muted-text);
          width: 40%;
        }
        .icon-green {
          color: #10b981;
          display: inline-block;
          vertical-align: middle;
          margin-right: 8px;
        }
        .icon-red {
          color: #ef4444;
          display: inline-block;
          vertical-align: middle;
          margin-right: 8px;
        }

        /* Expandable FAQs Accordion */
        .section-faqs {
          padding: 100px 0;
          background: #ffffff;
          border-bottom: 1px solid var(--color-border);
        }
        .faq-accordion-item-service:hover {
          border-color: rgba(16, 185, 129, 0.4) !important;
          box-shadow: 0 4px 20px rgba(15,33,18,0.02);
        }

        /* Related offerings */
        .section-related {
          padding: 100px 0;
          background: #ffffff;
          border-bottom: 1px solid var(--color-border);
        }
        .related-cards-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (min-width: 768px) {
          .related-cards-grid {
            grid-template-columns: 1fr 1fr 1fr;
          }
        }
        .related-service-card {
          background: #fafafa;
          border: 1px solid var(--color-border);
          border-radius: 20px;
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: all 300ms ease;
        }
        .related-service-card:hover {
          border-color: rgba(15, 89, 69, 0.3);
          background: #ffffff;
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .related-service-card h4 {
          font-size: 17px;
          font-weight: 850;
          color: var(--color-primary);
          margin: 0;
          font-family: "'Outfit', sans-serif";
        }
        .related-service-card p {
          font-size: 13.5px;
          line-height: 1.6;
          color: var(--color-muted-text);
          margin: 0;
        }
        .learn-more-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 750;
          color: var(--color-secondary);
          margin-top: auto;
        }
        .learn-more-link:hover {
          color: var(--color-primary);
        }

        /* Final Cinematic CTA section */
        .final-cinematic-cta {
          position: relative;
          padding: 120px 0;
          background: linear-gradient(135deg, #0f5945 0%, #0b3a2a 100%);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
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
        .cta-headline {
          font-size: clamp(30px, 5vw, 44px);
          font-family: "'Outfit', sans-serif";
          line-height: 1.15;
          font-weight: 850;
          color: #ffffff;
          letter-spacing: -1px;
          margin: 0 0 20px;
        }
        .cta-support-p {
          font-size: 16.5px;
          line-height: 1.6;
          color: rgba(255,255,255,0.7);
          max-width: 600px;
          margin: 0 auto 36px;
        }
        .cta-buttons-row {
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .white-btn {
          color: #ffffff !important;
          border-color: rgba(255,255,255,0.2) !important;
          display: inline-flex;
          align-items: center;
        }
        .white-btn:hover {
          background: rgba(255,255,255,0.05) !important;
          border-color: #ffffff !important;
        }
        .cta-bg-gradient {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 80% 90%, rgba(16, 185, 129, 0.15) 0%, transparent 60%),
                      radial-gradient(circle at 20% 10%, rgba(198, 241, 157, 0.1) 0%, transparent 60%);
          z-index: 2;
        }
      `}</style>
    </>
  );
}
