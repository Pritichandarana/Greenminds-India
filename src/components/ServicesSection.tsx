"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ServicesSection() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: "Carbon Footprint Assessment",
      tagline: "Scope 1, Scope 2, and Scope 3 compliance audits",
      desc: "We measure and manage carbon emissions across Scope 1, Scope 2, and Scope 3. Our assessments follow globally accepted GHG accounting standards. Designed for manufacturers, exporters, and ESG-focused businesses. Carbon data that supports compliance, reporting, and reduction planning.",
      lorem: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "/images/process-diagram-light.png",
      ctaBg: "#cb813b"
    },
    {
      title: "CBAM Compliance & Reporting",
      tagline: "EU CBAM requirements and compliance",
      desc: "We help exporters meet EU CBAM requirements by providing accurate emissions calculations and reporting. Our advisory focuses on embedded emissions verification and compliance alignment. Built for Indian exporters supplying carbon-intensive goods to the EU, CBAM compliance that protects margins and market access.",
      lorem: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "/images/cert-brsr.png",
      ctaBg: "#cb813b"
    },
    {
      title: "EcoVadis Certification & Score Improvement",
      tagline: "EcoVadis score improvement & advisory",
      desc: "We support companies through EcoVadis assessments with structured gap analysis and documentation. Our focus is on aligning policies, data, and evidence to EcoVadis methodologies. Designed to help businesses stand out to buyers and other ratings. Practical support for score improvement.",
      lorem: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "/images/cert-ecovadis.png",
      ctaBg: "#cb813b"
    },
    {
      title: "ISO Certifications for Sustainability",
      tagline: "ISO 14001, ISO 50001, & ISO 14064 alignment",
      desc: "We structure sustainability reports aligned with global frameworks, including GRI, SASB, CDP, and TCFD. Our reporting focuses on clarity, compliance, and double-materiality metrics. Built for businesses that need credible disclosures, not generic sustainability narratives.",
      lorem: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "/images/cert-iso.png",
      ctaBg: "#cb813b"
    }
  ];

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 992px)", () => {
      const scrollWidth = containerRef.current?.scrollWidth || 0;
      const windowWidth = window.innerWidth;
      
      gsap.fromTo(
        containerRef.current,
        { x: 0 },
        {
          x: -(scrollWidth - windowWidth),
          ease: "none",
          scrollTrigger: {
            trigger: triggerRef.current,
            pin: true,
            scrub: 0.8,
            start: "top top",
            end: () => `+=${scrollWidth - windowWidth}`,
            invalidateOnRefresh: true,
          }
        }
      );
    });

    return () => mm.revert();
  }, { scope: triggerRef });

  return (
    <div ref={triggerRef} className="services-trigger" id="services">
      <div ref={containerRef} className="services-horizontal-container">
        {services.map((service, idx) => (
          <div key={idx} className="services-slide">
            <div className="container">
              {/* Header (Repeated on each slide for consistent branding) */}
              <div className="slide-header">
                <span className="slide-tag">What We Help Businesses With</span>
                <h2 className="slide-title">Our Services</h2>
              </div>
              
              {/* Grid content */}
              <div className="slide-body">
                {/* Left Column: Text & Buttons */}
                <div className="slide-left-col">
                  <h3>{service.title}</h3>
                  <p className="slide-desc">{service.desc}</p>
                  <p className="slide-lorem">{service.lorem}</p>
                  <div className="slide-cta-wrap">
                    <a href="#calculator" className="btn btn-service">
                      View Service <span>»</span>
                    </a>
                  </div>
                </div>
                
                {/* Right Column: Custom Visual Cards */}
                <div className="slide-right-col">
                  <div className="slide-image-container">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Split vertical divider between horizontal slides */}
            {idx < services.length - 1 && (
              <div className="slide-divider" />
            )}
          </div>
        ))}
      </div>

      <style jsx global>{`
        .services-trigger {
          position: relative;
          background: #fcfdfd;
          overflow: hidden;
        }
        
        /* Desktop Horizontal Mode */
        @media (min-width: 992px) {
          .services-trigger {
            height: 100vh;
          }
          .services-horizontal-container {
            display: flex;
            flex-wrap: nowrap;
            height: 100vh;
            width: max-content;
          }
          .services-slide {
            width: 100vw;
            height: 100vh;
            flex-shrink: 0;
            display: flex;
            align-items: center;
            position: relative;
            box-sizing: border-box;
            padding: 80px 0;
          }
          .slide-divider {
            position: absolute;
            right: 0;
            top: 15%;
            height: 70%;
            width: 1px;
            background: rgba(15, 89, 69, 0.1);
          }
        }
        
        /* Mobile Vertical Stack Mode */
        @media (max-width: 991px) {
          .services-horizontal-container {
            display: flex;
            flex-direction: column;
            width: 100%;
          }
          .services-slide {
            width: 100%;
            padding: 60px 0;
            border-bottom: 1px solid rgba(15, 89, 69, 0.1);
          }
        }
        
        /* Layout Inner Elements styling */
        .slide-header {
          text-align: center;
          margin-bottom: 40px;
        }
        .slide-tag {
          font-size: 13px;
          font-weight: 700;
          color: var(--color-secondary);
          text-transform: uppercase;
          letter-spacing: 2px;
          display: block;
          margin-bottom: 6px;
        }
        .slide-title {
          font-size: clamp(28px, 4vw, 42px);
          color: #cb813b; /* Figma orange header color */
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          margin: 0;
        }
        
        .slide-body {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          align-items: center;
        }
        @media (min-width: 992px) {
          .slide-body {
            grid-template-columns: 1.15fr 0.85fr;
            gap: 60px;
          }
        }
        
        .slide-left-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
          text-align: left;
        }
        .slide-left-col h3 {
          font-size: clamp(22px, 3vw, 32px);
          color: var(--color-primary);
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          margin: 0;
        }
        .slide-desc {
          font-size: 15px;
          line-height: 1.55;
          color: var(--color-muted-text);
          margin: 0;
          font-weight: 500;
        }
        .slide-lorem {
          font-size: 13px;
          line-height: 1.5;
          color: rgba(74, 93, 76, 0.7);
          margin: 0;
        }
        
        .btn-service {
          background: #cb813b !important; /* Figma orange service button */
          color: #ffffff !important;
          padding: 12px 28px !important;
          font-size: 14px !important;
          font-weight: 700 !important;
          border-radius: 9999px !important;
          display: inline-flex !important;
          align-items: center;
          gap: 6px;
          box-shadow: 0 4px 15px rgba(203, 129, 59, 0.25) !important;
          transition: all 0.2s ease !important;
        }
        .btn-service:hover {
          background: #b57030 !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(203, 129, 59, 0.35) !important;
        }
        .btn-service span {
          display: inline-block;
          transform: translateY(1px);
        }
        
        .slide-right-col {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .slide-image-container {
          position: relative;
          width: 100%;
          aspect-ratio: 1.05;
          max-width: 420px;
          border-radius: 28px;
          overflow: hidden;
          box-shadow: 0 20px 45px rgba(15, 33, 18, 0.08);
          border: 1px solid rgba(167, 232, 182, 0.4);
        }
      `}</style>
    </div>
  );
}
