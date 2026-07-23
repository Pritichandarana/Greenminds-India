"use client";

import React, { useState, useRef } from "react";
import { Phone, Instagram, MessageCircle, Facebook, Linkedin } from "lucide-react";
import { subscribeNewsletterAction } from "@/lib/actions/public";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ContactBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [subscribeState, setSubscribeState] = useState<{
    kind: "idle" | "pending" | "success" | "error";
    message: string;
  }>({ kind: "idle", message: "" });

  const socialLinks = [
    { icon: <Phone size={16} />, href: "tel:+917383918294", label: "Phone" },
    { icon: <Instagram size={16} />, href: "https://instagram.com", label: "Instagram" },
    { icon: <MessageCircle size={16} />, href: "https://wa.me/917383918294", label: "WhatsApp" },
    { icon: <Facebook size={16} />, href: "https://facebook.com", label: "Facebook" },
    { icon: <Linkedin size={16} />, href: "https://linkedin.com", label: "LinkedIn" }
  ];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribeState.kind === "pending") return;
    setSubscribeState({ kind: "pending", message: "" });
    try {
      const formData = new FormData();
      formData.set("email", email);
      formData.set("source", "homepage");
      const result = await subscribeNewsletterAction(null, formData);
      if (result.ok) {
        setSubscribeState({
          kind: "success",
          message: "Subscription confirmed. Welcome aboard!"
        });
        setEmail("");
      } else {
        setSubscribeState({
          kind: "error",
          message: result.message ?? "Could not subscribe. Please try again."
        });
      }
    } catch {
      setSubscribeState({
        kind: "error",
        message: "Could not subscribe. Please try again."
      });
    }
  };

  useGSAP(() => {
    // 1. Slide in left-hand white subscribe card
    const subCard = containerRef.current?.querySelector(".subscribe-card");
    if (subCard) {
      gsap.fromTo(
        subCard,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-banner-grid",
            start: "top 75%"
          }
        }
      );
    }

    // 2. Slide in right-hand title and contact details
    const rightCol = containerRef.current?.querySelector(".contact-right-col");
    if (rightCol) {
      gsap.fromTo(
        rightCol.children,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-banner-grid",
            start: "top 75%"
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section
      id="contact"
      ref={containerRef}
      style={{
        padding: "80px 0",
        background: "#ffffff",
        overflow: "hidden"
      }}
    >
      <div className="container">
        {/* Large Rounded Gradient Box */}
        <div
          style={{
            background: "linear-gradient(135deg, #0b3a2a 0%, #0f5945 100%)",
            borderRadius: "32px",
            padding: "60px 48px",
            position: "relative",
            boxShadow: "0 20px 45px rgba(15, 33, 18, 0.15)"
          }}
          className="contact-banner-box"
        >
          {/* Subtle grid pattern background decor */}
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "150px",
              height: "150px",
              backgroundImage: "url('/images/pattern-dots.png')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              opacity: 0.1,
              pointerEvents: "none"
            }}
          />

          <div className="contact-banner-grid">
            {/* Left Column: White Floating Subscribe Card */}
            <div
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                padding: "36px",
                boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                color: "var(--color-primary)",
                boxSizing: "border-box"
              }}
              className="subscribe-card"
            >
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  fontFamily: "'Outfit', sans-serif",
                  lineHeight: 1.35,
                  margin: 0,
                  color: "var(--color-primary)"
                }}
              >
                Subscribe for updates on a <br />
                cleaner, greener planet.
              </h3>

              {/* Input & Form */}
              <form onSubmit={handleSubscribe} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 18px",
                    border: "1px solid rgba(74, 93, 76, 0.2)",
                    borderRadius: "9999px",
                    fontSize: "14px",
                    fontWeight: 500,
                    outline: "none",
                    background: "#f9fafb",
                    boxSizing: "border-box"
                  }}
                  className="subscribe-input"
                />
                <button
                  type="submit"
                  style={{
                    background: "var(--color-secondary)",
                    color: "#ffffff",
                    border: "none",
                    padding: "12px",
                    borderRadius: "9999px",
                    fontWeight: 700,
                    fontSize: "14px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    transition: "all 200ms cubic-bezier(0.23, 1, 0.32, 1)",
                    boxSizing: "border-box"
                  }}
                  className="subscribe-btn"
                  disabled={subscribeState.kind === "pending"}
                >
                  {subscribeState.kind === "pending" ? "Subscribing..." : "Subscribe"}
                  <span>»»</span>
                </button>
                {subscribeState.kind === "success" && (
                  <p role="status" style={{ fontSize: "13px", fontWeight: 650, color: "var(--color-secondary)", margin: 0, textAlign: "center" }}>
                    {subscribeState.message}
                  </p>
                )}
                {subscribeState.kind === "error" && (
                  <p role="alert" style={{ fontSize: "13px", fontWeight: 650, color: "#dc2626", margin: 0, textAlign: "center" }}>
                    {subscribeState.message}
                  </p>
                )}
              </form>

              <p
                style={{
                  fontSize: "13px",
                  lineHeight: 1.4,
                  textAlign: "center",
                  color: "var(--color-muted-text)",
                  margin: 0,
                  fontWeight: 500
                }}
              >
                Stay updated with our latest news, insights, and announcements.
              </p>

              {/* Horizontal Social Links circles */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "12px",
                  borderTop: "1px solid rgba(74, 93, 76, 0.1)",
                  paddingTop: "20px"
                }}
              >
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      border: "1px solid rgba(15, 33, 18, 0.2)",
                      color: "var(--color-secondary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 200ms cubic-bezier(0.23, 1, 0.32, 1)",
                      boxSizing: "border-box"
                    }}
                    className="social-icon-btn"
                    title={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Right Column: Contact Details and White CTA */}
            <div className="contact-right-col" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", color: "#ffffff" }}>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "var(--color-mint)",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  display: "block"
                }}
              >
                Sustainability Consulting in India
              </span>

              <h2
                style={{
                  fontSize: "clamp(26px, 3.8vw, 40px)",
                  color: "#ffffff",
                  fontFamily: "'Outfit', sans-serif",
                  lineHeight: 1.25,
                  fontWeight: 800,
                  margin: 0,
                  letterSpacing: "-0.5px"
                }}
              >
                Contact Us to Start <br />
                Your Sustainability
              </h2>

              <p
                style={{
                  fontSize: "15px",
                  lineHeight: 1.6,
                  color: "rgba(255, 255, 255, 0.85)",
                  margin: 0
                }}
              >
                Connect with GreenMinds India to plan and execute SEBI-aligned BRSR reporting with accurate data and compliance-ready disclosures.
              </p>

              <div style={{ marginTop: "12px" }}>
                <a
                  href="mailto:info@greenmindsindia.in"
                  style={{
                    background: "#ffffff",
                    color: "#0b3a2a",
                    padding: "14px 32px",
                    fontSize: "15px",
                    fontWeight: 700,
                    borderRadius: "9999px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    border: "none",
                    cursor: "pointer",
                    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
                    transition: "all 200ms cubic-bezier(0.23, 1, 0.32, 1)",
                    boxSizing: "border-box"
                  }}
                  className="btn"
                >
                  Contact Us
                  <span>»»</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .contact-banner-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }
        @media (min-width: 992px) {
          .contact-banner-grid {
            grid-template-columns: 0.9fr 1.1fr;
            gap: 60px;
          }
          .subscribe-card {
            margin-right: 20px;
          }
        }
        .social-icon-btn {
          transition: all 250ms cubic-bezier(0.23, 1, 0.32, 1) !important;
        }
        @media (hover: hover) and (pointer: fine) {
          .social-icon-btn:hover {
            border-color: var(--color-accent) !important;
            color: var(--color-accent) !important;
            background: rgba(16, 185, 129, 0.05);
            transform: translateY(-3px) scale(1.08) !important;
            box-shadow: 0 4px 10px rgba(16, 185, 129, 0.15) !important;
          }
        }
        .social-icon-btn:active {
          transform: scale(0.95) !important;
        }
        .subscribe-btn {
          transition: all 250ms cubic-bezier(0.23, 1, 0.32, 1) !important;
        }
        @media (hover: hover) and (pointer: fine) {
          .subscribe-btn:hover {
            background: var(--color-accent) !important;
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25) !important;
          }
        }
        .subscribe-btn:active {
          transform: scale(0.97) !important;
        }
        .contact-banner-box {
          transition: transform 250ms cubic-bezier(0.23, 1, 0.32, 1) !important;
        }
      `}</style>
    </section>
  );
}
