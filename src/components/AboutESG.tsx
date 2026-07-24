"use client";

import React, { useRef } from "react";
import Image from "next/image";
import ThreeGlobe from "./ThreeGlobe";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutESG() {
  const containerRef = useRef<HTMLDivElement>(null);

  const cards = [
    {
      id: 1,
      image: "/images/desk-globe.png",
      text: "Understanding global climate regulations, setting strategic carbon targets, and navigating supply-chain ESG directives.",
      title: "Regulatory Intelligence"
    },
    {
      id: 2,
      image: "/images/hands-globe.png",
      text: "Empowering companies with direct environmental measurements, practical auditing compliance tools, and verified decarbonization strategies.",
      title: "Actionable Decarbonization"
    },
    {
      id: 3,
      image: "/images/desk-globe.png",
      text: "Securing environmental consents (GPCB), preparing corporate BRSR metrics, and evaluating export compliance thresholds (CBAM).",
      title: "Compliance Governance"
    }
  ];

  useGSAP(() => {
    // 1. Stagger top text and CTA button entry on scroll
    gsap.fromTo(
      [".about-esg-tagline", ".about-esg-title", ".about-esg-paragraph", ".about-esg-btn"],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%"
        }
      }
    );

    // 2. Stagger grid cards entry on scroll
    const cardElements = containerRef.current?.querySelectorAll(".about-esg-card");
    if (cardElements && cardElements.length > 0) {
      gsap.fromTo(
        cardElements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-esg-cards-grid",
            start: "top 80%"
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section
      id="about-esg"
      ref={containerRef}
      style={{
        padding: "100px 0",
        background: "var(--color-light-bg)",
        overflow: "hidden",
        position: "relative"
      }}
    >
      <div className="container">
        {/* Main Grid: Text on Left, 3D WebGL Globe on Right */}
        <div className="about-esg-top-grid" style={{ marginBottom: "80px" }}>
          
          {/* Left Column: ESG Details Text */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
            <span
              className="about-esg-tagline"
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "var(--color-secondary)",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                display: "block"
              }}
            >
              E-E-A-T Advisory & ESG Frameworks
            </span>

            <h2
              className="about-esg-title"
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                color: "var(--color-primary)",
                fontFamily: "'Outfit', sans-serif",
                lineHeight: 1.25,
                fontWeight: 800,
                letterSpacing: "-0.5px"
              }}
            >
              Industrial Decarbonization & Statutory Environmental Governance
            </h2>

            <div className="about-esg-paragraph" style={{ display: "flex", flexDirection: "column", gap: "16px", color: "var(--color-muted-text)", fontSize: "16px", lineHeight: 1.6 }}>
              <p>
                Industrial operating licenses and global export readiness require verifiable environmental strategy. At Green Minds India, we audit carbon intensities (Scope 1, 2, and 3), verify product lifecycle impacts (LCA), and secure GPCB Consent to Establish (CTE) and Consent to Operate (CTO) approvals.
              </p>
              <p>
                By establishing robust governance and clean compliance logs, we help foundries, chemical plants, and exporters mitigate border tax adjustments (like EU&apos;s CBAM), clear SEBI BRSR Core audits, and boost supplier scores on global platforms like EcoVadis.
              </p>
              <p style={{ fontWeight: 500, color: "var(--color-primary)" }}>
                Our engineering and regulatory experts deliver auditable metrics that transform environmental liabilities into long-term commercial advantages.
              </p>
            </div>

            <div className="about-esg-btn" style={{ marginTop: "12px" }}>
              <a
                href="#timeline"
                style={{
                  background: "#10b981",
                  color: "#ffffff",
                  padding: "14px 32px",
                  fontSize: "15px",
                  fontWeight: 700,
                  borderRadius: "9999px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "0 8px 20px rgba(16, 185, 129, 0.2)",
                  transition: "all 200ms ease"
                }}
                className="btn"
              >
                About Us
                <span>»»</span>
              </a>
            </div>
          </div>

          {/* Right Column: Rotating WebGL 3D Globe with Minty Back-glow */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "450px"
            }}
          >
            {/* Glowing background bubble */}
            <div
              style={{
                position: "absolute",
                width: "350px",
                height: "350px",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(167,232,182,0.2) 0%, rgba(255,255,255,0) 70%)",
                filter: "blur(20px)",
                zIndex: 1
              }}
            />
            
            <div style={{ position: "relative", zIndex: 2, width: "100%", height: "100%" }}>
              <ThreeGlobe />
            </div>
          </div>
        </div>

        {/* Staggered Horizontal Cards Row */}
        <div className="about-esg-cards-grid">
          {cards.map((card) => (
            <div
              key={card.id}
              className="about-esg-card"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(167, 232, 182, 0.4)",
                borderRadius: "24px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                boxShadow: "0 6px 20px rgba(15, 33, 18, 0.02)",
                cursor: "pointer",
                boxSizing: "border-box"
              }}
            >
              {/* Header: Circle image and Title */}
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    position: "relative",
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "2px solid rgba(16, 185, 129, 0.2)",
                    flexShrink: 0
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <h4
                  style={{
                    fontSize: "16px",
                    fontWeight: 800,
                    fontFamily: "'Outfit', sans-serif",
                    color: "var(--color-primary)",
                    margin: 0
                  }}
                >
                  {card.title}
                </h4>
              </div>

              {/* Description */}
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.55,
                  color: "var(--color-muted-text)",
                  margin: 0
                }}
              >
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .about-esg-top-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 60px;
          align-items: center;
        }
        .about-esg-cards-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 28px;
        }
        .about-esg-card {
          transition: transform 250ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 250ms cubic-bezier(0.23, 1, 0.32, 1), border-color 250ms cubic-bezier(0.23, 1, 0.32, 1) !important;
        }
        @media (hover: hover) and (pointer: fine) {
          .about-esg-card:hover {
            transform: translateY(-6px) !important;
            box-shadow: 0 15px 35px rgba(15, 89, 69, 0.1) !important;
            border-color: rgba(16, 185, 129, 0.4) !important;
          }
        }
        .about-esg-card:active {
          transform: translateY(-2px) scale(0.98) !important;
        }
        @media (min-width: 768px) {
          .about-esg-cards-grid {
            grid-template-columns: 1fr 1fr 1fr;
          }
        }
        @media (min-width: 992px) {
          .about-esg-top-grid {
            grid-template-columns: 1fr 1fr;
            gap: 80px;
          }
        }
      `}</style>
    </section>
  );
}
