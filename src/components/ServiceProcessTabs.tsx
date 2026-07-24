"use client";

import React, { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface ProcessCard {
  step: string;
  title: string;
  description: string;
}

export interface ProcessTab {
  id: string;
  label: string;
  title: string;
  description: string;
  cards: [ProcessCard, ProcessCard, ProcessCard];
}

export interface ServiceProcessTabsProps {
  badge?: string;
  serviceName: string;
  supportingDescription?: string;
  tabs: ProcessTab[];
}

export default function ServiceProcessTabs({
  badge = "SOLUTIONS COVERAGE",
  serviceName,
  supportingDescription = "Explore our structured end-to-end service modules, engineered to ensure complete regulatory compliance and commercial advantage.",
  tabs
}: ServiceProcessTabsProps) {
  const instanceId = useId();
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0]?.id || "");

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <section className="service-process-tabs-section">
      <div className="container">
        {/* Header Block */}
        <div className="tabs-header-center">
          <span className="process-pill-badge">
            <span className="badge-dot" /> {badge}
          </span>
          <h2 className="process-main-heading">
            Our <span className="gradient-highlight">{serviceName}</span> Services Include
          </h2>
          <p className="process-sub-description">{supportingDescription}</p>
        </div>

        {/* Tab Navigation Bar */}
        <div className="tabs-nav-outer">
          <div className="tabs-nav-scroll">
            {tabs.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`tab-pill-btn ${isActive ? "active" : ""}`}
                  type="button"
                  aria-selected={isActive}
                  role="tab"
                >
                  {isActive && (
                    <motion.div
                      layoutId={`activeTabPill-${instanceId}`}
                      className="active-pill-bg"
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "9999px",
                        background: "linear-gradient(135deg, #0f5945 0%, #0b3a2a 100%)",
                        boxShadow: "0 4px 14px rgba(15, 89, 69, 0.35)",
                        zIndex: 1
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span
                    className="tab-pill-text"
                    style={{
                      position: "relative",
                      zIndex: 5,
                      color: isActive ? "#ffffff" : "#1e293b",
                      fontWeight: isActive ? 700 : 650,
                      textShadow: isActive ? "0 1px 2px rgba(0, 0, 0, 0.25)" : "none"
                    }}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Box Container */}
        <div className="process-content-card">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="tab-content-inner"
            >
              {/* Header inside Card */}
              <div className="active-tab-meta">
                <div className="title-left-accent" />
                <div className="title-meta-text">
                  <h3 className="active-tab-title">{activeTab.title}</h3>
                  <p className="active-tab-desc">{activeTab.description}</p>
                </div>
              </div>

              {/* 3 Feature Cards Grid */}
              <div className="cards-three-grid">
                {activeTab.cards.map((card, idx) => (
                  <div key={idx} className="feature-step-card">
                    <div className="card-top-row">
                      <span className="step-number-badge">{card.step}</span>
                    </div>
                    <h4 className="card-feature-title">{card.title}</h4>
                    <p className="card-feature-desc">{card.description}</p>
                    <div className="card-hover-border" />
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <style jsx>{`
        .service-process-tabs-section {
          padding: 80px 0;
          background: #ffffff;
          position: relative;
        }

        .tabs-header-center {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .process-pill-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          border-radius: 9999px;
          background: rgba(15, 89, 69, 0.08);
          border: 1px solid rgba(15, 89, 69, 0.16);
          color: #0f5945;
          font-size: 12.5px;
          font-weight: 750;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #0f5945;
          display: inline-block;
        }

        .process-main-heading {
          font-size: clamp(28px, 3.5vw, 42px);
          font-family: "Outfit", sans-serif;
          font-weight: 800;
          color: #0f2112;
          line-height: 1.25;
          letter-spacing: -0.5px;
          margin: 0;
        }

        .gradient-highlight {
          background: linear-gradient(135deg, #0f5945 0%, #16a34a 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .process-sub-description {
          font-size: 15.5px;
          line-height: 1.6;
          color: #64748b;
          margin: 0;
        }

        /* Tabs Nav Outer */
        .tabs-nav-outer {
          display: flex;
          justify-content: center;
          margin-bottom: 32px;
          overflow-x: auto;
          padding: 6px 4px;
          -webkit-overflow-scrolling: touch;
        }

        .tabs-nav-scroll {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px;
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 9999px;
          max-width: 100%;
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.04);
        }

        .tab-pill-btn {
          position: relative;
          border: none;
          background: transparent;
          padding: 10px 22px;
          border-radius: 9999px;
          font-size: 14px;
          cursor: pointer;
          white-space: nowrap;
          transition: all 200ms ease;
          outline: none;
          display: flex;
          align-items: center;
          justify-content: center;
          user-select: none;
        }

        .tab-pill-btn:not(.active):hover {
          background: rgba(15, 89, 69, 0.08);
        }

        .tab-pill-btn:not(.active):hover .tab-pill-text {
          color: #0f5945 !important;
        }

        .tab-pill-btn:focus-visible {
          outline: 2px solid #0f5945;
          outline-offset: 2px;
        }

        .tab-pill-btn.active {
          background: #0f5945; /* Fallback for browsers / SSR */
        }

        /* Content Card */
        .process-content-card {
          background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          border: 1px solid rgba(15, 89, 69, 0.15);
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 16px 40px rgba(15, 33, 18, 0.04);
          position: relative;
          overflow: hidden;
        }

        .active-tab-meta {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 32px;
        }

        .title-left-accent {
          width: 4px;
          height: 38px;
          background: linear-gradient(180deg, #0f5945 0%, #22c55e 100%);
          border-radius: 4px;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .title-meta-text {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .active-tab-title {
          font-size: 22px;
          font-family: "Outfit", sans-serif;
          font-weight: 800;
          color: #0f2112;
          margin: 0;
        }

        .active-tab-desc {
          font-size: 15px;
          line-height: 1.6;
          color: #475569;
          margin: 0;
          max-width: 850px;
        }

        /* 3 Card Grid */
        .cards-three-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        @media (min-width: 768px) {
          .cards-three-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .feature-step-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 24px;
          position: relative;
          overflow: hidden;
          transition: all 250ms ease;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .feature-step-card:hover {
          transform: translateY(-3px);
          border-color: rgba(15, 89, 69, 0.3);
          box-shadow: 0 12px 28px rgba(15, 89, 69, 0.08);
        }

        .card-top-row {
          display: flex;
          align-items: center;
        }

        .step-number-badge {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(15, 89, 69, 0.08);
          color: #0f5945;
          font-size: 13px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: "Outfit", sans-serif;
        }

        .card-feature-title {
          font-size: 16.5px;
          font-family: "Outfit", sans-serif;
          font-weight: 750;
          color: #0f2112;
          margin: 0;
          line-height: 1.35;
        }

        .card-feature-desc {
          font-size: 14px;
          line-height: 1.55;
          color: #64748b;
          margin: 0;
        }

        @media (max-width: 600px) {
          .process-content-card {
            padding: 24px 18px;
          }
          .tabs-nav-scroll {
            border-radius: 16px;
          }
          .tab-pill-btn {
            padding: 8px 14px;
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
}
