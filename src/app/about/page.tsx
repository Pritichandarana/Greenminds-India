"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutStory from "@/components/AboutStory";
import { ArrowRight, Compass, Eye, Award, Star, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Interactive Count-Up Stat Item component
const StatItem = ({ value, suffix, label }: { value: number; suffix: string; label: string }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 1500; // 1.5 seconds
          const steps = 60;
          const increment = value / steps;
          const stepTime = duration / steps;
          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep++;
            start = Math.floor(increment * currentStep);
            if (currentStep >= steps) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, stepTime);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={elementRef} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <span style={{ fontSize: "clamp(36px, 5vw, 54px)", fontWeight: 850, color: "var(--color-primary)", fontFamily: "'Outfit', sans-serif", lineHeight: 1 }}>
        {count}{suffix}
      </span>
      <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-secondary)", marginTop: "10px", textTransform: "uppercase", letterSpacing: "1.5px", textAlign: "center" }}>
        {label}
      </span>
    </div>
  );
};

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const philosophyRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<"mission" | "vision" | "values">("mission");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "What is GPCB CTE and CTO?",
      a: "CTE (Consent to Establish) is the preliminary clearance required from the Gujarat Pollution Control Board before starting industrial construction. CTO (Consent to Operate) is the subsequent approval required to begin plant operations, verifying that effluent and stack control systems meet board standards."
    },
    {
      q: "Who requires SEBI BRSR reporting in India?",
      a: "SEBI mandates the Business Responsibility and Sustainability Report (BRSR) for the top 1,000 listed companies by market capitalization. The BRSR Core guidelines require third-party assurance for key KPIs, and are progressively extending requirements down to supply chain vendors."
    },
    {
      q: "How is a corporate carbon footprint calculated?",
      a: "Corporate carbon footprints are calculated by mapping Scope 1 (direct fuel combustion), Scope 2 (purchased electricity), and Scope 3 (indirect upstream/downstream value chain emissions) using standard emission factors under the GHG Protocol and ISO 14064 guidelines."
    },
    {
      q: "What is the EU CBAM regulation?",
      a: "The EU Carbon Border Adjustment Mechanism (CBAM) is a tariff on carbon-intensive imports (steel, cement, aluminum, fertilizers, electricity, hydrogen). Indian exporters supplying these to the EU must calculate and report embedded emissions quarterly."
    },
    {
      q: "What is EcoVadis rating?",
      a: "EcoVadis is a global platform that rates company sustainability based on four themes: Environment, Labor & Human Rights, Ethics, and Sustainable Procurement. Scores translate into Bronze, Silver, Gold, or Platinum medals."
    },
    {
      q: "What is ISO 14064 standard?",
      a: "ISO 14064 is the international standard for calculating, reporting, and validating greenhouse gas (GHG) inventories. Verification against this standard ensures your environmental disclosures stand up to foreign buyer audits."
    },
    {
      q: "What qualifications do Green Minds consultants possess?",
      a: "Our team includes environmental engineers, chemical engineers, certified energy auditors, and ESG compliance advisors trained in ISO 14061/14064 protocols and GPCB operating consent procedures."
    },
    {
      q: "Does Green Minds provide on-site environmental audits?",
      a: "Yes, we conduct comprehensive on-site environmental audits for effluent treatment plants (ETP), air stack adequacy measurements, and hazardous waste storage systems across manufacturing plants in India."
    },
    {
      q: "How long does GPCB Consent to Operate (CTO) clearance take?",
      a: "CTO clearance typically takes between 30 to 45 days from the date of submission and fee payment, assuming ETP adequacy reports and stack monitoring files match GPCB criteria."
    }
  ];

  useGSAP(() => {
    // 1. Hero Left Text reveal animation
    gsap.fromTo(
      [".about-hero-tag", ".about-hero-title", ".about-hero-desc", ".about-hero-ctas"],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: "power3.out"
      }
    );

    // 2. Hero Right Image scale entrance and parallax scroll
    gsap.fromTo(
      heroImageRef.current,
      { scale: 1.1, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.4, ease: "power2.out" }
    );

    gsap.to(heroImageRef.current, {
      y: -40,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // 3. Floating glass cards drift and reveal
    const cards = containerRef.current?.querySelectorAll(".floating-glass-card");
    if (cards) {
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, scale: 0.9, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.0,
            delay: 0.6 + idx * 0.15,
            ease: "back.out(1.2)"
          }
        );
        // Drifting motion
        gsap.to(card, {
          y: idx % 2 === 0 ? "10px" : "-10px",
          duration: 3 + idx,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });
    }

    // 4. Philosophy scroll reveal
    if (philosophyRef.current) {
      gsap.fromTo(
        philosophyRef.current.querySelector(".phil-left"),
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: philosophyRef.current,
            start: "top 75%"
          }
        }
      );
      gsap.fromTo(
        philosophyRef.current.querySelector(".phil-right"),
        { opacity: 0, scale: 0.95, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: philosophyRef.current,
            start: "top 75%"
          }
        }
      );
    }
  }, { scope: containerRef });

  const handleScrollToTimeline = (e: React.MouseEvent) => {
    e.preventDefault();
    const timeline = document.querySelector("#about-esg");
    if (timeline) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = timeline.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <Header />

      <main ref={containerRef} style={{ overflow: "hidden", background: "#ffffff" }}>
        
        {/* HERO SECTION */}
        <section
          style={{
            minHeight: "calc(100vh - 72px)",
            paddingTop: "140px",
            paddingBottom: "80px",
            background: "radial-gradient(circle at 10% 20%, rgba(198, 241, 157, 0.12) 0%, rgba(255, 255, 255, 0) 60%)",
            position: "relative",
            display: "flex",
            alignItems: "center"
          }}
        >
          {/* Subtle botanical back-glow */}
          <div
            style={{
              position: "absolute",
              top: "20%",
              right: "5%",
              width: "350px",
              height: "350px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, rgba(255, 255, 255, 0) 70%)",
              filter: "blur(30px)",
              pointerEvents: "none"
            }}
          />

          <div className="container" style={{ position: "relative", zIndex: 10 }}>
            <div className="about-hero-grid">
              
              {/* Left Column: Heading and Context */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span
                  className="about-hero-tag"
                  style={{
                    fontSize: "12px",
                    fontWeight: 750,
                    color: "var(--color-secondary)",
                    textTransform: "uppercase",
                    letterSpacing: "2.5px",
                    display: "inline-block",
                    marginBottom: "16px",
                    background: "rgba(15, 89, 69, 0.06)",
                    padding: "6px 14px",
                    borderRadius: "9999px",
                    alignSelf: "flex-start"
                  }}
                >
                  ABOUT GREEN MINDS
                </span>

                <h1 className="hero-editorial-h1">
                  Helping Businesses Build A <span className="hero-accent gradient-heading">Sustainable Future</span> Through Innovation &amp; ESG
                </h1>

                <p
                  className="about-hero-desc"
                  style={{
                    fontSize: "17px",
                    lineHeight: 1.65,
                    color: "var(--color-muted-text)",
                    margin: "0 0 36px",
                    fontWeight: 500,
                    maxWidth: "540px"
                  }}
                >
                  We are environmental engineers, regulatory consultants, and ESG strategists helping manufacturers, casting foundries, and corporate exporters implement auditable decarbonization systems.
                </p>

                <div className="about-hero-ctas" style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <a
                    href="#about-esg"
                    onClick={handleScrollToTimeline}
                    className="btn btn-primary"
                    style={{
                      background: "var(--color-secondary)",
                      color: "#ffffff",
                      padding: "14px 32px",
                      borderRadius: "9999px",
                      fontWeight: 700,
                      boxShadow: "var(--shadow-md)"
                    }}
                  >
                    Our Journey
                  </a>
                  <Link
                    href="/#services"
                    className="btn"
                    style={{
                      border: "1px solid var(--color-border)",
                      background: "#ffffff",
                      color: "var(--color-primary)",
                      padding: "14px 32px",
                      borderRadius: "9999px",
                      fontWeight: 700,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "14.5px"
                    }}
                  >
                    Explore Services
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Right Column: Premium Visual Compositions */}
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: "480px"
                }}
              >
                {/* Main Architectural Image Container */}
                <div
                  ref={heroImageRef}
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "440px",
                    borderRadius: "32px",
                    overflow: "hidden",
                    boxShadow: "0 20px 50px rgba(15, 33, 18, 0.08)",
                    border: "1px solid rgba(167, 232, 182, 0.3)"
                  }}
                >
                  <Image
                    src="/images/about_hero_architecture.png"
                    alt="Sustainable modern architecture with integrated greenery"
                    fill
                    priority
                    style={{ objectFit: "cover" }}
                  />
                </div>

                {/* Overlaid Premium Glassmorphic Cards */}
                {/* Card 1: Experience */}
                <div
                  className="floating-glass-card"
                  style={{
                    position: "absolute",
                    top: "10%",
                    left: "-20px",
                    background: "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: "1px solid rgba(167, 232, 182, 0.4)",
                    borderRadius: "16px",
                    padding: "16px 20px",
                    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.05)",
                    display: "flex",
                    flexDirection: "column",
                    zIndex: 12
                  }}
                >
                  <span style={{ fontSize: "22px", fontWeight: 800, color: "var(--color-primary)", fontFamily: "'Outfit', sans-serif" }}>10+</span>
                  <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-secondary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Years of Experience</span>
                </div>

                {/* Card 2: Projects */}
                <div
                  className="floating-glass-card"
                  style={{
                    position: "absolute",
                    bottom: "15%",
                    left: "-10px",
                    background: "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: "1px solid rgba(167, 232, 182, 0.4)",
                    borderRadius: "16px",
                    padding: "16px 20px",
                    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.05)",
                    display: "flex",
                    flexDirection: "column",
                    zIndex: 12
                  }}
                >
                  <span style={{ fontSize: "22px", fontWeight: 800, color: "var(--color-primary)", fontFamily: "'Outfit', sans-serif" }}>250+</span>
                  <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-secondary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Projects Delivered</span>
                </div>

                {/* Card 3: Industries */}
                <div
                  className="floating-glass-card"
                  style={{
                    position: "absolute",
                    top: "15%",
                    right: "-20px",
                    background: "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: "1px solid rgba(167, 232, 182, 0.4)",
                    borderRadius: "16px",
                    padding: "16px 20px",
                    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.05)",
                    display: "flex",
                    flexDirection: "column",
                    zIndex: 12
                  }}
                >
                  <span style={{ fontSize: "22px", fontWeight: 800, color: "var(--color-primary)", fontFamily: "'Outfit', sans-serif" }}>40+</span>
                  <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-secondary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Industries Served</span>
                </div>

                {/* Card 4: Compliance */}
                <div
                  className="floating-glass-card"
                  style={{
                    position: "absolute",
                    bottom: "8%",
                    right: "-10px",
                    background: "rgba(255, 255, 255, 0.85)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: "1px solid rgba(16, 185, 129, 0.3)",
                    borderRadius: "16px",
                    padding: "16px 20px",
                    boxShadow: "0 12px 30px rgba(16, 185, 129, 0.1)",
                    display: "flex",
                    flexDirection: "column",
                    zIndex: 12
                  }}
                >
                  <span style={{ fontSize: "18px", fontWeight: 800, color: "var(--color-accent)", fontFamily: "'Outfit', sans-serif", display: "flex", alignItems: "center", gap: "6px" }}><ShieldCheck size={18} /> 100%</span>
                  <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-primary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Compliance Focus</span>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* IMPACT NUMBERS SECTION */}
        <section style={{ padding: "80px 0", background: "var(--color-light-bg)", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}>
          <div className="container">
            <div className="stats-layout-grid">
              <StatItem value={10} suffix="+" label="Years of Experience" />
              <StatItem value={250} suffix="+" label="Projects Delivered" />
              <StatItem value={40} suffix="+" label="Industries Served" />
              <StatItem value={95} suffix="%" label="Client Satisfaction" />
            </div>
          </div>
        </section>

        {/* DYNAMIC MISSION • VISION • VALUES STORYTELLING SECTION */}
        <section
          style={{
            padding: "120px 0",
            position: "relative",
            background: "radial-gradient(circle at 80% 20%, rgba(198, 241, 157, 0.12) 0%, rgba(255, 255, 255, 0) 50%), radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.08) 0%, rgba(255, 255, 255, 0) 50%), #ffffff"
          }}
        >
          {/* Abstract Topographic Contour lines in background */}
          <svg style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", opacity: 0.05, pointerEvents: "none", zIndex: 1 }}>
            <path d="M-100,200 Q200,100 500,300 T1100,200" fill="none" stroke="var(--color-primary)" strokeWidth="2" />
            <path d="M-50,300 Q250,200 550,400 T1150,300" fill="none" stroke="var(--color-primary)" strokeWidth="2" />
            <path d="M-150,400 Q150,300 450,500 T1050,400" fill="none" stroke="var(--color-primary)" strokeWidth="2" />
          </svg>

          <div className="container" style={{ position: "relative", zIndex: 5 }}>
            
            <div className="asymmetric-split-grid">
              
              {/* Left Side: Typography & Tab Navigator */}
              <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                <div>
                  <span style={{ fontSize: "12px", fontWeight: 750, color: "var(--color-secondary)", textTransform: "uppercase", letterSpacing: "2.5px" }}>
                    Pillars of Green Minds
                  </span>
                  <h2
                    style={{
                      fontSize: "clamp(30px, 4.5vw, 42px)",
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 850,
                      color: "var(--color-primary)",
                      lineHeight: 1.2,
                      marginTop: "12px",
                      margin: "12px 0 16px"
                    }}
                  >
                    What Drives Everything We Do
                  </h2>
                  <p style={{ fontSize: "15.5px", lineHeight: 1.65, color: "var(--color-muted-text)", fontWeight: 500, margin: 0, maxWidth: "460px" }}>
                    Our foundation rests on bridging the gap between GPCB compliance governance and global decarbonization standards. We shape systems that reduce operational risks and unlock international trade.
                  </p>
                </div>

                {/* Vertical Tab Navigation */}
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "12px" }}>
                  
                  {/* Mission Tab Link */}
                  <button
                    onClick={() => setActiveTab("mission")}
                    className={`nav-tab-button ${activeTab === "mission" ? "active" : ""}`}
                    style={{
                      textAlign: "left",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      padding: "16px 24px",
                      borderRadius: "16px",
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      width: "100%",
                      maxWidth: "340px",
                      transition: "all 300ms cubic-bezier(0.25, 1, 0.5, 1)"
                    }}
                  >
                    <div className="tab-bullet-indicator" />
                    <span style={{ fontSize: "16px", fontWeight: 750, fontFamily: "'Outfit', sans-serif" }}>
                      Our Mission
                    </span>
                  </button>

                  {/* Vision Tab Link */}
                  <button
                    onClick={() => setActiveTab("vision")}
                    className={`nav-tab-button ${activeTab === "vision" ? "active" : ""}`}
                    style={{
                      textAlign: "left",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      padding: "16px 24px",
                      borderRadius: "16px",
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      width: "100%",
                      maxWidth: "340px",
                      transition: "all 300ms cubic-bezier(0.25, 1, 0.5, 1)"
                    }}
                  >
                    <div className="tab-bullet-indicator" />
                    <span style={{ fontSize: "16px", fontWeight: 750, fontFamily: "'Outfit', sans-serif" }}>
                      Our Vision
                    </span>
                  </button>

                  {/* Core Values Tab Link */}
                  <button
                    onClick={() => setActiveTab("values")}
                    className={`nav-tab-button ${activeTab === "values" ? "active" : ""}`}
                    style={{
                      textAlign: "left",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      padding: "16px 24px",
                      borderRadius: "16px",
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      width: "100%",
                      maxWidth: "340px",
                      transition: "all 300ms cubic-bezier(0.25, 1, 0.5, 1)"
                    }}
                  >
                    <div className="tab-bullet-indicator" />
                    <span style={{ fontSize: "16px", fontWeight: 750, fontFamily: "'Outfit', sans-serif" }}>
                      Core Values
                    </span>
                  </button>

                </div>
              </div>

              {/* Right Side: Frosted Glass Panel with animated tabs content */}
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.6)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: "1px solid rgba(167, 232, 182, 0.4)",
                  borderRadius: "32px",
                  padding: "48px",
                  boxShadow: "0 20px 50px rgba(15, 33, 18, 0.04)",
                  position: "relative",
                  minHeight: "440px",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden"
                }}
              >
                {/* Back glowing ambient node that follows active tab */}
                <div
                  style={{
                    position: "absolute",
                    width: "200px",
                    height: "200px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, rgba(255, 255, 255, 0) 70%)",
                    filter: "blur(15px)",
                    pointerEvents: "none",
                    zIndex: 1,
                    top: activeTab === "mission" ? "10%" : activeTab === "vision" ? "30%" : "50%",
                    left: "20%",
                    transition: "all 500ms var(--ease-out)"
                  }}
                />

                {/* MISSION CONTENT CONTAINER */}
                <div className={`story-tab-panel ${activeTab === "mission" ? "active" : ""}`}>
                  <div className="tab-panel-inner-grid">
                    
                    {/* Text block */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "relative", zIndex: 5 }}>
                      <div className="mvv-icon-wrap" style={{ margin: 0 }}><Compass size={24} /></div>
                      <h3 style={{ fontSize: "24px", fontFamily: "'Outfit', sans-serif", fontWeight: 800, color: "var(--color-primary)", margin: 0 }}>
                        Our Mission
                      </h3>
                      <p style={{ fontSize: "14.5px", lineHeight: 1.6, color: "var(--color-muted-text)", margin: 0 }}>
                        To guide industrial and corporate setups across Gujarat and India towards environmental compliance and net-zero alignment through scientific auditing, engineering metrics, and actionable ESG strategy.
                      </p>
                    </div>

                    {/* Image block */}
                    <div style={{ position: "relative", height: "260px", borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(167,232,182,0.3)" }}>
                      <Image
                        src="/images/about_mission_tech.png"
                        alt="High-tech green technology greenhouse"
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </div>

                  </div>
                </div>

                {/* VISION CONTENT CONTAINER */}
                <div className={`story-tab-panel ${activeTab === "vision" ? "active" : ""}`}>
                  <div className="tab-panel-inner-grid">
                    
                    {/* Text block */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "relative", zIndex: 5 }}>
                      <div className="mvv-icon-wrap" style={{ margin: 0 }}><Eye size={24} /></div>
                      <h3 style={{ fontSize: "24px", fontFamily: "'Outfit', sans-serif", fontWeight: 800, color: "var(--color-primary)", margin: 0 }}>
                        Our Vision
                      </h3>
                      <p style={{ fontSize: "14.5px", lineHeight: 1.6, color: "var(--color-muted-text)", margin: 0 }}>
                        To be India&apos;s leading boutique sustainability consulting firm, bridging the gap between GPCB compliance governance and global decarbonization frameworks (like CBAM, Race to Zero, and GRI).
                      </p>
                    </div>

                    {/* Image block */}
                    <div style={{ position: "relative", height: "260px", borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(167,232,182,0.3)" }}>
                      <Image
                        src="/images/about_vision_energy.png"
                        alt="Lush green valley with wind turbines"
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </div>

                  </div>
                </div>

                {/* CORE VALUES CONTENT CONTAINER */}
                <div className={`story-tab-panel ${activeTab === "values" ? "active" : ""}`}>
                  <div className="tab-panel-inner-grid">
                    
                    {/* Text block */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "relative", zIndex: 5 }}>
                      <div className="mvv-icon-wrap" style={{ margin: 0 }}><Award size={24} /></div>
                      <h3 style={{ fontSize: "24px", fontFamily: "'Outfit', sans-serif", fontWeight: 800, color: "var(--color-primary)", margin: 0 }}>
                        Core Values
                      </h3>
                      <p style={{ fontSize: "14.5px", lineHeight: 1.6, color: "var(--color-muted-text)", margin: 0 }}>
                        Upholding scientific integrity, absolute technical transparency, auditable data precision, and deep-seated local advisory trust as the baseline parameters of every environmental clearance process.
                      </p>
                    </div>

                    {/* Image block */}
                    <div style={{ position: "relative", height: "260px", borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(167,232,182,0.3)" }}>
                      <Image
                        src="/images/about_values_collaboration.png"
                        alt="Engineers planning at sustainable facility"
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </div>

                  </div>
                </div>

              </div>

            </div>

            {/* Horizontal Philosophy Statement inside full-width glass strip */}
            <div
              style={{
                marginTop: "100px",
                background: "rgba(255, 255, 255, 0.7)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(167, 232, 182, 0.35)",
                borderRadius: "20px",
                padding: "36px 48px",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 10px 35px rgba(15, 33, 18, 0.02)"
              }}
            >
              <p
                style={{
                  fontSize: "clamp(15px, 2.5vw, 19px)",
                  fontWeight: 700,
                  color: "var(--color-primary)",
                  fontFamily: "'Outfit', sans-serif",
                  lineHeight: 1.45,
                  margin: 0
                }}
              >
                &quot;We don&apos;t just help businesses meet regulations—we help them build a sustainable competitive advantage.&quot;
              </p>
              
              {/* Animated Gradient Line beneath card */}
              <div
                className="animated-gradient-line"
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0
                }}
              />
            </div>

          </div>
        </section>

        {/* COMPANY PHILOSOPHY SECTION */}
        <section ref={philosophyRef} style={{ padding: "100px 0", background: "var(--color-light-bg)" }}>
          <div className="container">
            <div className="philosophy-layout-grid">
              
              {/* Left Side: Large Typography statement */}
              <div className="phil-left" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
                <span style={{ fontSize: "12px", fontWeight: 750, color: "var(--color-secondary)", textTransform: "uppercase", letterSpacing: "2px" }}>Company Philosophy</span>
                <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontFamily: "'Outfit', sans-serif", fontWeight: 800, color: "var(--color-primary)", lineHeight: 1.2, margin: 0 }}>
                  &quot;Compliance is not just a regulatory hurdle—it is a launchpad for international competitiveness.&quot;
                </h2>
                <p style={{ fontSize: "15px", lineHeight: 1.6, color: "var(--color-muted-text)", margin: 0, fontWeight: 500 }}>
                  We believe that Indian manufacturers, casting foundries, and chemical corporations hold immense potential to scale internationally. Our philosophy is built on auditing emissions transparently and documenting ESG frameworks accurately, ensuring that our client base is always audit-ready and aligned with global environmental regulations.
                </p>
              </div>

              {/* Right Side: Overlapping Imagery */}
              <div className="phil-right" style={{ position: "relative", minHeight: "400px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                
                {/* Back decorative leaf bubble */}
                <div style={{ position: "absolute", width: "120px", height: "120px", borderRadius: "50%", background: "rgba(167, 232, 182, 0.4)", filter: "blur(20px)", top: "10%", left: "10%", zIndex: 1 }} />
                
                {/* Main corporate meeting image */}
                <div
                  style={{
                    position: "relative",
                    width: "85%",
                    height: "320px",
                    borderRadius: "24px",
                    overflow: "hidden",
                    boxShadow: "var(--shadow-lg)",
                    border: "1px solid rgba(167, 232, 182, 0.3)",
                    zIndex: 2
                  }}
                >
                  <Image
                    src="/images/about_philosophy_corporate.png"
                    alt="Corporate meeting room overlooking green gardens"
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>

                {/* Overlapping small glass decoration */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "20px",
                    right: "10px",
                    background: "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: "1px solid rgba(167, 232, 182, 0.5)",
                    borderRadius: "16px",
                    padding: "16px",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
                    zIndex: 3,
                    display: "flex",
                    alignItems: "center",
                    gap: "10px"
                  }}
                >
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "rgba(16, 185, 129, 0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-secondary)" }}>
                    <Star size={16} />
                  </div>
                  <div>
                    <span style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "var(--color-primary)", textTransform: "uppercase" }}>Audit Ready</span>
                    <span style={{ display: "block", fontSize: "10px", color: "var(--color-muted-text)" }}>ISO & GPCB Aligned</span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* FAQ ACCORDION SECTION */}
        <section
          style={{
            padding: "100px 0",
            background: "radial-gradient(circle at 50% 50%, rgba(198, 241, 157, 0.08) 0%, rgba(255, 255, 255, 0) 70%), #ffffff",
            borderTop: "1px solid var(--color-border)",
            borderBottom: "1px solid var(--color-border)"
          }}
        >
          <div className="container" style={{ maxWidth: "800px" }}>
            <div style={{ textAlign: "center", marginBottom: "60px" }}>
              <span style={{ fontSize: "12px", fontWeight: 750, color: "var(--color-secondary)", textTransform: "uppercase", letterSpacing: "2.5px" }}>
                KNOWLEDGE HUB
              </span>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 38px)", fontFamily: "'Outfit', sans-serif", fontWeight: 850, color: "var(--color-primary)", marginTop: "12px", margin: "12px 0 16px" }}>
                Frequently Asked Questions
              </h2>
              <p style={{ fontSize: "15px", color: "var(--color-muted-text)", fontWeight: 500, margin: 0 }}>
                Common questions about GPCB clearances, carbon accounting, and global sustainability accreditations.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "rgba(255,255,255,0.7)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "16px",
                    overflow: "hidden",
                    transition: "all 300ms ease"
                  }}
                  className="faq-accordion-item"
                >
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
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
                    <span
                      style={{
                        fontSize: "20px",
                        fontWeight: 300,
                        color: "var(--color-secondary)",
                        transform: openFaqIndex === idx ? "rotate(45deg)" : "rotate(0deg)",
                        transition: "transform 250ms ease",
                        display: "inline-block"
                      }}
                    >
                      +
                    </span>
                  </button>
                  
                  <div
                    style={{
                      maxHeight: openFaqIndex === idx ? "400px" : "0px",
                      opacity: openFaqIndex === idx ? 1 : 0,
                      transition: "all 300ms cubic-bezier(0.25, 1, 0.5, 1)",
                      overflow: "hidden"
                    }}
                  >
                    <div style={{ padding: "0 24px 24px", fontSize: "14.5px", lineHeight: 1.6, color: "var(--color-muted-text)" }}>
                      {faq.a}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic Story timeline (Unchanged as per instructions) */}
        <AboutStory />

      </main>

      <Footer />

      <style jsx global>{`
        .about-hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 60px;
        }
        .stats-layout-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }
        .asymmetric-split-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 60px;
        }
        
        /* Tab buttons styling */
        .nav-tab-button {
          color: var(--color-muted-text);
          border-left: 3px solid rgba(15, 89, 69, 0.08) !important;
          border-radius: 0px !important;
        }
        .nav-tab-button .tab-bullet-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(15, 89, 69, 0.15);
          transition: all 300ms ease;
        }
        .nav-tab-button.active {
          color: var(--color-primary);
          background: rgba(15, 89, 69, 0.04) !important;
          border-left-color: var(--color-secondary) !important;
        }
        .nav-tab-button.active .tab-bullet-indicator {
          background: var(--color-secondary);
          box-shadow: 0 0 8px var(--color-secondary);
          transform: scale(1.3);
        }

        /* Tab Content Panel transitions */
        .story-tab-panel {
          position: absolute;
          left: 48px;
          right: 48px;
          top: 48px;
          bottom: 48px;
          opacity: 0;
          transform: translateY(20px);
          pointer-events: none;
          transition: all 400ms cubic-bezier(0.25, 1, 0.5, 1);
        }
        .story-tab-panel.active {
          position: relative;
          left: 0;
          right: 0;
          top: 0;
          bottom: 0;
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }
        .tab-panel-inner-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
          height: 100%;
        }

        /* Icon styling */
        .mvv-icon-wrap {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: rgba(16, 185, 129, 0.10);
          border: 1px solid rgba(16, 185, 129, 0.2);
          display: flex;
          align-items: center;
          justifyContent: center;
          color: var(--color-secondary);
        }

        .philosophy-layout-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 60px;
        }

        /* Animated gradient line styling */
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animated-gradient-line {
          height: 4px;
          width: 100%;
          background: linear-gradient(90deg, var(--color-secondary), var(--color-accent), var(--color-mint), var(--color-secondary));
          background-size: 300% 300%;
          animation: gradientShift 6s ease infinite;
        }

        .faq-accordion-item:hover {
          border-color: rgba(16, 185, 129, 0.4) !important;
          box-shadow: 0 4px 20px rgba(15,33,18,0.02);
        }

        @media (min-width: 768px) {
          .stats-layout-grid {
            grid-template-columns: 1fr 1fr 1fr 1fr;
          }
        }
        @media (min-width: 992px) {
          .about-hero-grid {
            grid-template-columns: 1.15fr 0.85fr;
            gap: 80px;
          }
          .asymmetric-split-grid {
            grid-template-columns: 0.9fr 1.1fr;
            gap: 80px;
            align-items: center;
          }
          .tab-panel-inner-grid {
            grid-template-columns: 1.1fr 0.9fr;
          }
          .philosophy-layout-grid {
            grid-template-columns: 1fr 1fr;
            gap: 80px;
          }
        }
      `}</style>
    </>
  );
}
