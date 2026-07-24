"use client";

import React, { useState } from "react";
import { Download, CheckCircle2, Send, ArrowRight } from "lucide-react";
import { submitEnquiryAction } from "@/lib/actions/public";

interface ServiceCTAProps {
  label?: string;
  title?: string;
  description?: string;
  serviceName?: string;
}

const ALL_SERVICES = [
  "Carbon Footprint Assessment",
  "ESG Consulting",
  "CBAM Advisory",
  "BRSR Reporting",
  "EcoVadis Consulting",
  "GPCB Compliance",
  "ISO Certifications",
  "Net Zero Strategy"
];

export default function ServiceCTA({
  label = "SECURE COMPLIANCE",
  title = "Start Building a Low-Carbon Future Today",
  description = "Let Green Minds India help your enterprise compute carbon boundary inventories, satisfy external validation audits, and turn compliance tasks into competitive commercial advantages.",
  serviceName = "Carbon Footprint Assessment"
}: ServiceCTAProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: serviceName,
    message: ""
  });

  const [status, setStatus] = useState<{
    kind: "idle" | "pending" | "success" | "error";
    message: string;
  }>({ kind: "idle", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status.kind === "pending") return;
    setStatus({ kind: "pending", message: "" });

    try {
      const data = new FormData();
      data.set("name", formData.name);
      data.set("email", formData.email);
      data.set("phone", formData.phone);
      data.set("company", formData.company);
      data.set("subject", `CTA Enquiry: ${formData.service}`);
      data.set("message", formData.message || `Interest in ${formData.service}`);
      data.set("sourcePage", formData.service);

      const res = await submitEnquiryAction(null, data);
      if (res.ok) {
        setStatus({
          kind: "success",
          message: res.message || "Thank you! We will get back to you within 24 hours."
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          service: serviceName,
          message: ""
        });
      } else {
        setStatus({
          kind: "error",
          message: res.message || "Failed to submit form. Please check your input."
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "An unexpected error occurred. Please try again."
      });
    }
  };

  return (
    <section className="final-cinematic-cta" style={{ position: "relative", overflow: "hidden" }}>
      {/* Background Decor overlay */}
      <div className="cta-bg-decor-grid" />
      <div className="cta-bg-glow-orb-left" />
      <div className="cta-bg-glow-orb-right" />

      <div className="container" style={{ position: "relative", zIndex: 10 }}>
        <div className="cta-split-layout">
          {/* LEFT COLUMN: Content */}
          <div className="cta-content-left">
            <span className="section-label-glow">{label}</span>
            <h2 className="cta-headline-left">{title}</h2>
            <p className="cta-support-p-left">{description}</p>

            {/* 5 Benefit points with check icons */}
            <div className="cta-features-list">
              <div className="cta-feature-item">
                <CheckCircle2 size={18} className="cta-check-icon" />
                <span>Free initial environmental &amp; carbon boundary audit</span>
              </div>
              <div className="cta-feature-item">
                <CheckCircle2 size={18} className="cta-check-icon" />
                <span>Aligned with ISO 14064, GHG Protocol &amp; SEBI BRSR Core</span>
              </div>
              <div className="cta-feature-item">
                <CheckCircle2 size={18} className="cta-check-icon" />
                <span>Direct engineering inspections by certified experts</span>
              </div>
              <div className="cta-feature-item">
                <CheckCircle2 size={18} className="cta-check-icon" />
                <span>End-to-end liaison &amp; third-party verification support</span>
              </div>
              <div className="cta-feature-item">
                <CheckCircle2 size={18} className="cta-check-icon" />
                <span>Confidential, audit-ready compliance dossiers</span>
              </div>
            </div>

            <div className="cta-left-actions">
              <a href="#" className="btn-secondary-outline white-btn">
                <Download size={16} style={{ marginRight: "8px" }} /> Download Compliance Checklist
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Lead Form */}
          <div className="cta-form-right">
            <div className="cta-form-card">
              <h3 className="form-card-title">Schedule Your Assessment</h3>
              <p className="form-card-subtitle">Fill out the form below to speak with an ESG consultant.</p>

              <form onSubmit={handleSubmit} className="cta-lead-form">
                <div className="form-row-dual">
                  <div className="form-field">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label>Work Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="rahul@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row-dual">
                  <div className="form-field">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label>Company Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Company Pvt Ltd"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>Service of Interest *</label>
                  <select
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="select-field"
                  >
                    {ALL_SERVICES.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label>Message</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your facility or operational requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="cta-submit-btn"
                  disabled={status.kind === "pending"}
                >
                  {status.kind === "pending" ? (
                    "Sending Request..."
                  ) : (
                    <>
                      Schedule Your Assessment <ArrowRight size={16} style={{ marginLeft: "8px" }} />
                    </>
                  )}
                </button>

                <p className="cta-helper-text">
                  We typically respond within 24 hours.
                </p>

                {status.kind === "success" && (
                  <div className="form-status-msg success-msg">
                    ✓ {status.message}
                  </div>
                )}
                {status.kind === "error" && (
                  <div className="form-status-msg error-msg">
                    ✕ {status.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .final-cinematic-cta {
          padding: 100px 0;
          background: linear-gradient(135deg, #0b3a2a 0%, #0f5945 100%);
          color: #ffffff;
        }
        .cta-bg-decor-grid {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
          background-size: 24px 24px;
          opacity: 0.6;
          pointer-events: none;
        }
        .cta-bg-glow-orb-left {
          position: absolute;
          top: -100px;
          left: -100px;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(198, 241, 157, 0.18) 0%, transparent 70%);
          pointer-events: none;
        }
        .cta-bg-glow-orb-right {
          position: absolute;
          bottom: -100px;
          right: -100px;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(15, 89, 69, 0.4) 0%, transparent 70%);
          pointer-events: none;
        }
        .cta-split-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 50px;
          align-items: center;
        }
        @media (min-width: 992px) {
          .cta-split-layout {
            grid-template-columns: 1fr 1fr;
            gap: 64px;
          }
        }
        .cta-content-left {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .cta-headline-left {
          font-size: clamp(30px, 3.5vw, 44px);
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          line-height: 1.2;
          color: #ffffff;
          margin: 16px 0;
          letter-spacing: -0.5px;
        }
        .cta-support-p-left {
          font-size: 16px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.85);
          margin-bottom: 28px;
          max-width: 540px;
        }
        .cta-features-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 32px;
        }
        .cta-feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
        }
        .cta-check-icon {
          color: #c6f19d;
          flex-shrink: 0;
        }
        .cta-left-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        /* Form Card */
        .cta-form-card {
          background: #ffffff;
          color: #0f2112;
          border-radius: 24px;
          padding: 36px 32px;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .form-card-title {
          font-size: 22px;
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          color: #0f2112;
          margin: 0 0 6px 0;
        }
        .form-card-subtitle {
          font-size: 14px;
          color: #64748b;
          margin: 0 0 24px 0;
        }
        .cta-lead-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .form-row-dual {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }
        @media (min-width: 576px) {
          .form-row-dual {
            grid-template-columns: 1fr 1fr;
          }
        }
        .form-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
          text-align: left;
        }
        .form-field label {
          font-size: 13px;
          font-weight: 700;
          color: #334155;
        }
        .form-field input,
        .form-field textarea,
        .form-field .select-field {
          width: 100%;
          padding: 11px 14px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: #f8fafc;
          font-size: 14px;
          color: #0f172a;
          outline: none;
          transition: all 200ms ease;
          box-sizing: border-box;
          font-family: inherit;
        }
        .form-field input:focus,
        .form-field textarea:focus,
        .form-field .select-field:focus {
          border-color: #0f5945;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(15, 89, 69, 0.1);
        }
        .cta-submit-btn {
          width: 100%;
          padding: 14px;
          border-radius: 9999px;
          background: #0f5945;
          color: #ffffff;
          font-size: 15px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 200ms ease;
          box-shadow: 0 4px 12px rgba(15, 89, 69, 0.25);
          margin-top: 8px;
        }
        .cta-submit-btn:hover {
          background: #0b3a2a;
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(15, 89, 69, 0.35);
        }
        .cta-helper-text {
          font-size: 12.5px;
          color: #64748b;
          text-align: center;
          margin: 6px 0 0 0;
          font-weight: 500;
        }
        .form-status-msg {
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          text-align: center;
          margin-top: 4px;
        }
        .success-msg {
          background: #dcfce7;
          color: #166534;
          border: 1px solid #bbf7d0;
        }
        .error-msg {
          background: #fee2e2;
          color: #991b1b;
          border: 1px solid #fecaca;
        }
      `}</style>
    </section>
  );
}
