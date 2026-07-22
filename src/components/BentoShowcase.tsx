"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

interface BentoCard {
  title: string;
  description: string;
  footer: string;
  icon: React.ReactNode;
  isFeatured?: boolean;
}

interface BentoShowcaseProps {
  subTag?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  cards: BentoCard[];
}

export default function BentoShowcase({
  subTag = "WHAT'S INCLUDED",
  title,
  description,
  cards,
}: BentoShowcaseProps) {
  // Stagger variants for cards container
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Card reveal variant
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <motion.section
      className="section-bento"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      {/* Decorative Network Grid Lines */}
      <div className="bento-grid-lines" />

      {/* Floating Glowing Dots */}
      <div className="glow-dot dot-1" />
      <div className="glow-dot dot-2" />
      <div className="glow-dot dot-3" />

      {/* Soft background blobs */}
      <div className="bento-bg-blob-1" />
      <div className="bento-bg-blob-2" />
      <div className="bento-bg-blob-3" />

      <div className="container" style={{ position: "relative", zIndex: 10 }}>
        {/* Section Heading */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <span className="sub-tag-line">{subTag}</span>
          <h2 className="section-heading" style={{ marginTop: "16px" }}>
            {title}
          </h2>
          {description && (
            <p className="bento-heading-desc" style={{ maxWidth: "600px", margin: "16px auto 0", color: "rgba(255, 255, 255, 0.75)" }}>
              {description}
            </p>
          )}
        </div>

        {/* Dynamic Bento Grid */}
        <motion.div
          className="bento-grid-wrapper"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              className={`bento-card-item${card.isFeatured ? " card-col-2" : ""}`}
              variants={cardVariants}
            >
              {/* Circular Premium Glass Icon Badge */}
              <div className="bento-icon-box">
                {card.icon}
              </div>

              <h4>{card.title}</h4>
              <p>{card.description}</p>
              
              <div className="bento-card-footer">
                {card.footer}
              </div>
            </motion.div>
          ))}

          {/* Featured ESG dashboard Illustration Block */}
          <motion.div
            className="bento-illustration-card"
            variants={cardVariants}
          >
            <div className="illustration-header">
              <span className="illustration-dot" />
              <span className="illustration-dot" />
              <span className="illustration-dot" />
              <span className="illustration-title">Live Carbon Analytics</span>
            </div>
            <div className="illustration-content">
              <div className="analytics-circle">
                <div className="analytics-value">84%</div>
                <div className="analytics-label">Mitigation</div>
              </div>
              <div className="analytics-bars">
                <div className="analytics-bar-item">
                  <span className="bar-label">Scope 1</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: "70%" }} />
                  </div>
                </div>
                <div className="analytics-bar-item">
                  <span className="bar-label">Scope 2</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: "45%" }} />
                  </div>
                </div>
                <div className="analytics-bar-item">
                  <span className="bar-label">Scope 3</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: "88%" }} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Full-Width Glass CTA Strip */}
        <motion.div
          className="bento-cta-strip"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bento-cta-info">
            <h3>Need a Customized ESG Strategy?</h3>
            <p>
              Talk to our experts to understand which assessment modules are most relevant for your business.
            </p>
          </div>
          <div className="bento-cta-actions">
            <Link href="/contact" className="btn-primary-glow">
              Schedule a Consultation
            </Link>
            <Link href="/#services" className="btn-secondary-outline white-btn-outline">
              View All Services
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
