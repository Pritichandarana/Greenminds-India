"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { PublicBlogArticle } from "@/lib/blog-types";
import { Calendar, Clock, ChevronRight, Facebook, Twitter, Linkedin, Mail, Download, Phone } from "lucide-react";

interface BlogDetailClientProps {
  article: PublicBlogArticle;
  relatedArticles: PublicBlogArticle[];
}

export default function BlogDetailClient({ article, relatedArticles }: BlogDetailClientProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);
  const [activeHeadingId, setActiveHeadingId] = useState("");

  // 1. Scroll progress bar logic
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Generate headings for Table of Contents from h3 tags in the body.
  // The heading list depends on the rendered DOM (dangerouslySetInnerHTML
  // content), so it must be read after paint; the update is deferred a tick
  // so it does not run synchronously as the very first effect statement.
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const frame = requestAnimationFrame(() => {
      const contentEl = document.querySelector(".blog-body-content");
      if (!contentEl) return;
      const h3Elements = contentEl.querySelectorAll("h3");
      const list: { id: string; text: string }[] = [];
      h3Elements.forEach((h3, idx) => {
        const id = `heading-${idx}`;
        h3.id = id;
        list.push({ id, text: h3.textContent || "" });
      });
      setHeadings(list);

      // Scroll spy logic to highlight current active heading
      const handleScrollSpy = () => {
        let currentActive = "";
        h3Elements.forEach((h3) => {
          const rect = h3.getBoundingClientRect();
          // If heading is near the top of viewport
          if (rect.top <= 140) {
            currentActive = h3.id;
          }
        });
        setActiveHeadingId(currentActive || (list[0]?.id || ""));
      };

      window.addEventListener("scroll", handleScrollSpy);
      handleScrollSpy(); // Initial check
      cleanup = () => window.removeEventListener("scroll", handleScrollSpy);
    });
    return () => {
      cancelAnimationFrame(frame);
      cleanup?.();
    };
  }, [article]);

  const handleTocClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const offset = 140; // Space for floating header + toc padding
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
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

      {/* READING PROGRESS INDICATOR BAR */}
      <div
        style={{
          position: "fixed",
          top: "88px", // Directly under the floating header
          left: 0,
          right: 0,
          height: "4px",
          background: "rgba(16, 185, 129, 0.1)",
          zIndex: 45
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${scrollProgress}%`,
            background: "linear-gradient(90deg, var(--color-secondary), var(--color-accent))",
            boxShadow: "0 0 8px rgba(16, 185, 129, 0.5)",
            transition: "width 100ms ease-out"
          }}
        />
      </div>

      <main style={{ minHeight: "100vh", background: "#ffffff", paddingTop: "100px" }}>

        {/* ARTICLE HEADER HERO */}
        <section style={{ padding: "60px 0 40px", background: "var(--color-light-bg)" }}>
          <div className="container" style={{ maxWidth: "1000px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

              {/* Breadcrumbs */}
              <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>
                <Link href="/blog" style={{ color: "var(--color-secondary)", textDecoration: "none" }}>Blogs</Link>
                <ChevronRight size={12} style={{ color: "var(--color-muted-text)" }} />
                <span style={{ color: "var(--color-primary)" }}>{article.category}</span>
              </div>

              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "var(--color-secondary)",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  background: "rgba(15, 89, 69, 0.06)",
                  padding: "4px 12px",
                  borderRadius: "9999px",
                  alignSelf: "flex-start"
                }}
              >
                {article.category}
              </span>

              <h1
                style={{
                  fontSize: "clamp(26px, 4.5vw, 42px)",
                  color: "var(--color-primary)",
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 850,
                  lineHeight: 1.2,
                  margin: "8px 0 12px",
                  letterSpacing: "-0.5px"
                }}
              >
                {article.title}
              </h1>

              {/* Author & Date metadata */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "16px",
                  borderTop: "1px solid var(--color-border)",
                  paddingTop: "20px",
                  marginTop: "8px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "var(--color-secondary)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "16px" }}>
                    {article.author.charAt(0)}
                  </div>
                  <div>
                    <strong style={{ display: "block", fontSize: "14px", color: "var(--color-primary)" }}>{article.author}</strong>
                    <span style={{ fontSize: "12px", color: "var(--color-muted-text)" }}>{article.authorRole}</span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "16px", fontSize: "12.5px", color: "var(--color-muted-text)", alignItems: "center" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Calendar size={14} />{article.date}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Clock size={14} />{article.readTime}</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* COVER IMAGE */}
        <section style={{ position: "relative", height: "clamp(280px, 40vw, 480px)", width: "100%", overflow: "hidden" }}>
          <Image
            src={article.image}
            alt={article.imageAlt || article.title}
            fill
            style={{ objectFit: "cover" }}
            priority
          />
        </section>

        {/* TWO-COLUMN DETAILS GRID */}
        <section className="section" style={{ padding: "60px 0 80px" }}>
          <div className="container">
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "48px" }} className="blog-details-split">

              {/* Left Side: Dynamic Sticky Table of Contents */}
              <div className="sticky-toc-col" style={{ display: "none" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>

                  {headings.length > 0 && (
                    <div>
                      <h4 style={{ fontSize: "12px", fontWeight: 750, color: "var(--color-secondary)", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "16px" }}>
                        Table of Contents
                      </h4>
                      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                        {headings.map((h) => (
                          <li key={h.id}>
                            <a
                              href={`#${h.id}`}
                              onClick={(e) => handleTocClick(e, h.id)}
                              className={`toc-link ${activeHeadingId === h.id ? "active" : ""}`}
                              style={{
                                fontSize: "13.5px",
                                color: activeHeadingId === h.id ? "var(--color-secondary)" : "var(--color-muted-text)",
                                fontWeight: activeHeadingId === h.id ? 700 : 500,
                                textDecoration: "none",
                                display: "block",
                                borderLeft: "2px solid",
                                borderLeftColor: activeHeadingId === h.id ? "var(--color-secondary)" : "rgba(15,89,69,0.08)",
                                paddingLeft: "12px",
                                transition: "all 200ms ease"
                              }}
                            >
                              {h.text}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Share social widget */}
                  <div>
                    <h4 style={{ fontSize: "12px", fontWeight: 750, color: "var(--color-secondary)", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "12px" }}>
                      Share Article
                    </h4>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button className="share-icon-btn" title="LinkedIn" aria-label="Share on LinkedIn"><Linkedin size={16} /></button>
                      <button className="share-icon-btn" title="Twitter" aria-label="Share on Twitter"><Twitter size={16} /></button>
                      <button className="share-icon-btn" title="Facebook" aria-label="Share on Facebook"><Facebook size={16} /></button>
                      <button className="share-icon-btn" title="Email" aria-label="Share by email"><Mail size={16} /></button>
                    </div>
                  </div>

                </div>
              </div>

              {/* Middle/Main Column: Long Form HTML Content */}
              <div style={{ maxWidth: "720px", width: "100%", margin: "0 auto" }}>

                {/* Premium Technical Brief Card */}
                <div className="premium-meta-brief">
                  <div className="meta-brief-header">
                    <span className="brief-title">TECHNICAL BRIEF</span>
                    <span className="peer-badge">Verified Regulatory Data</span>
                  </div>
                  <div className="meta-brief-grid">
                    <div className="meta-brief-item">
                      <span className="item-label">AUDIT STANDARD</span>
                      <span className="item-value">
                        {article.category === "Carbon" || article.category === "ISO"
                          ? "ISO 14064 / GHG Protocol"
                          : article.category === "CBAM"
                          ? "EU CBAM Regulation"
                          : "SEBI BRSR / GPCB Consents"}
                      </span>
                    </div>
                    <div className="meta-brief-item">
                      <span className="item-label">TARGET AUDIENCE</span>
                      <span className="item-value">Indian Manufacturers & Exporters</span>
                    </div>
                    <div className="meta-brief-item">
                      <span className="item-label">ASSURANCE LEVEL</span>
                      <span className="item-value">Audit-Ready Advisory</span>
                    </div>
                  </div>
                </div>

                <div
                  className="blog-body-content"
                  dangerouslySetInnerHTML={{ __html: article.contentHtml }}
                  style={{
                    fontSize: "16px",
                    lineHeight: 1.7,
                    color: "#334155" // Slate 700 for editorial reading
                  }}
                />

                {/* Premium Key Takeaways Card */}
                <div className="premium-takeaways-box">
                  <h4 className="takeaways-title">Key Executive Actions</h4>
                  <div className="takeaways-list">
                    <div className="takeaways-item">
                      <div className="takeaways-dot">1</div>
                      <p className="takeaways-text">Define organizational boundaries and emissions categories carefully before auditing.</p>
                    </div>
                    <div className="takeaways-item">
                      <div className="takeaways-dot">2</div>
                      <p className="takeaways-text">Collect audited energy bills, transport records, and supply invoices to build data pathways.</p>
                    </div>
                    <div className="takeaways-item">
                      <div className="takeaways-dot">3</div>
                      <p className="takeaways-text">Arrange independent verification audits to achieve full compliance clearance.</p>
                    </div>
                  </div>
                </div>

                {/* Download widget inside content */}
                <div
                  style={{
                    marginTop: "48px",
                    background: "var(--color-light-bg)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "20px",
                    padding: "32px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "24px",
                    flexWrap: "wrap"
                  }}
                >
                  <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                    <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(16, 185, 129, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-secondary)" }}>
                      <Download size={20} />
                    </div>
                    <div>
                      <strong style={{ display: "block", fontSize: "15px", color: "var(--color-primary)" }}>Environmental Advisory Briefing</strong>
                      <span style={{ fontSize: "12.5px", color: "var(--color-muted-text)" }}>PDF Checklist • 1.2 MB</span>
                    </div>
                  </div>
                  <a
                    href="#"
                    className="btn btn-primary"
                    style={{
                      background: "var(--color-secondary)",
                      color: "#ffffff",
                      fontSize: "12.5px",
                      padding: "10px 20px"
                    }}
                  >
                    Download Guide
                  </a>
                </div>
              </div>

              {/* Right Side: Sidebar context and CTA */}
              <div className="sticky-sidebar-col" style={{ display: "none" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>

                  {/* Author details widget */}
                  <div style={{ background: "var(--color-light-bg)", borderRadius: "24px", padding: "28px", border: "1px solid var(--color-border)" }}>
                    <h4 style={{ fontSize: "14px", fontWeight: 800, color: "var(--color-primary)", marginBottom: "12px" }}>About Author</h4>
                    <p style={{ fontSize: "13px", lineHeight: 1.5, color: "var(--color-muted-text)", margin: 0 }}>
                      {article.author} specializes in guiding casting, chemical, and cement exporters through trade carbon policies and statutory consent compliance audits in Gujarat.
                    </p>
                  </div>

                  {/* Consultation Banner CTA */}
                  <div
                    style={{
                      background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                      borderRadius: "24px",
                      padding: "32px",
                      color: "#ffffff"
                    }}
                  >
                    <h4 style={{ fontSize: "18px", fontWeight: 800, fontFamily: "'Outfit', sans-serif", marginBottom: "12px" }}>
                      Need ESG Compliance?
                    </h4>
                    <p style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.85)", lineHeight: 1.5, marginBottom: "24px" }}>
                      Partner with Green Minds India to design verified carbon auditing frameworks or secure GPCB clearances.
                    </p>
                    <Link
                      href="/contact"
                      className="btn"
                      style={{
                        background: "var(--color-mint)",
                        color: "var(--color-primary)",
                        fontWeight: 750,
                        fontSize: "12.5px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "10px 20px"
                      }}
                    >
                      <Phone size={12} />
                      Speak to a Consultant
                    </Link>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* RELATED ARTICLES ROW */}
        {relatedArticles.length > 0 && (
          <section style={{ padding: "80px 0", background: "var(--color-light-bg)", borderTop: "1px solid var(--color-border)" }}>
            <div className="container">
              <h3 style={{ fontSize: "22px", fontWeight: 800, color: "var(--color-primary)", fontFamily: "'Outfit', sans-serif", textAlign: "center", marginBottom: "40px" }}>
                Related Insights
              </h3>

              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "28px" }} className="related-articles-grid">
                {relatedArticles.map((post) => (
                  <div
                    key={post.slug}
                    className="blog-item-card"
                    style={{
                      background: "#ffffff",
                      borderRadius: "20px",
                      border: "1px solid var(--color-border)",
                      boxShadow: "0 6px 20px rgba(0,0,0,0.01)",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column"
                    }}
                  >
                    <div style={{ position: "relative", height: "160px", width: "100%" }}>
                      <Image
                        src={post.image}
                        alt={post.imageAlt || post.title}
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "10px", flexGrow: 1 }}>
                      <span style={{ fontSize: "10px", fontWeight: 700, color: "var(--color-secondary)", textTransform: "uppercase" }}>{post.category}</span>
                      <h4 style={{ fontSize: "15px", fontWeight: 750, color: "var(--color-primary)", fontFamily: "'Outfit', sans-serif", margin: 0, lineHeight: 1.35 }}>
                        {post.title}
                      </h4>
                      <Link
                        href={`/blog/${post.slug}`}
                        style={{ fontSize: "12.5px", fontWeight: 700, color: "var(--color-secondary)", marginTop: "auto", display: "inline-flex", alignItems: "center", gap: "4px" }}
                      >
                        Read Article <ChevronRight size={12} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

      </main>

      <Footer />

      <style jsx global>{`
        /* Rich Text HTML Content Formatting */
        .blog-body-content p {
          margin-bottom: 24px;
        }
        .blog-body-content h2 {
          font-family: "'Outfit', sans-serif";
          font-size: 26px;
          font-weight: 800;
          color: var(--color-primary);
          margin-top: 44px;
          margin-bottom: 18px;
        }
        .blog-body-content h3 {
          font-family: "'Outfit', sans-serif";
          font-size: 22px;
          font-weight: 800;
          color: var(--color-primary);
          margin-top: 40px;
          margin-bottom: 16px;
        }
        .blog-body-content h4 {
          font-family: "'Outfit', sans-serif";
          font-size: 18px;
          font-weight: 750;
          color: var(--color-primary);
          margin-top: 32px;
          margin-bottom: 12px;
        }
        .blog-body-content img {
          max-width: 100%;
          height: auto;
          border-radius: 16px;
          margin: 12px 0;
        }
        .blog-body-content a {
          color: var(--color-secondary);
          text-decoration: underline;
        }
        .blog-body-content blockquote {
          border-left: 4px solid var(--color-secondary);
          padding-left: 20px;
          font-style: italic;
          font-size: 17px;
          line-height: 1.6;
          color: var(--color-primary);
          margin: 32px 0;
          font-weight: 550;
        }
        .blog-body-content ul, .blog-body-content ol {
          margin-bottom: 24px;
          padding-left: 24px;
        }
        .blog-body-content li {
          margin-bottom: 8px;
        }

        /* Embedded callout boxes inside HTML body */
        .premium-callout-card {
          background: rgba(16, 185, 129, 0.05);
          border-left: 4px solid var(--color-secondary);
          border-radius: 12px;
          padding: 20px 24px;
          margin: 28px 0;
          font-size: 15px;
          color: var(--color-primary);
          line-height: 1.6;
          font-weight: 550;
        }

        /* Compliance table styling */
        .compliance-table {
          width: 100%;
          border-collapse: collapse;
          margin: 32px 0;
          font-size: 14.5px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.01);
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--color-border);
        }
        .compliance-table th {
          background: rgba(15, 89, 69, 0.04);
          color: var(--color-primary);
          font-weight: 800;
          padding: 14px 16px;
          text-align: left;
          border-bottom: 1px solid var(--color-border);
          font-family: "'Outfit', sans-serif";
        }
        .compliance-table td {
          padding: 14px 16px;
          border-bottom: 1px solid var(--color-border);
          color: #475569;
        }
        .compliance-table tr:last-child td {
          border-bottom: none;
        }
        .blog-body-content table:not(.compliance-table) {
          width: 100%;
          border-collapse: collapse;
          margin: 32px 0;
          font-size: 14.5px;
          border: 1px solid var(--color-border);
        }
        .blog-body-content table:not(.compliance-table) th,
        .blog-body-content table:not(.compliance-table) td {
          padding: 12px 14px;
          border-bottom: 1px solid var(--color-border);
          text-align: left;
        }

        /* Top Technical Brief Card */
        .premium-meta-brief {
          background: rgba(15, 89, 69, 0.02);
          border: 1px dashed rgba(16, 185, 129, 0.3);
          border-radius: 20px;
          padding: 24px;
          margin-bottom: 40px;
        }
        .meta-brief-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(16, 185, 129, 0.15);
          padding-bottom: 12px;
          margin-bottom: 16px;
        }
        .brief-title {
          font-size: 11px;
          font-weight: 800;
          color: var(--color-secondary);
          letter-spacing: 1.5px;
        }
        .peer-badge {
          font-size: 11px;
          font-weight: 700;
          color: var(--color-accent);
          background: rgba(198, 241, 157, 0.15);
          padding: 4px 10px;
          border-radius: 9999px;
        }
        .meta-brief-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }
        @media (min-width: 576px) {
          .meta-brief-grid {
            grid-template-columns: 1fr 1fr 1fr;
          }
        }
        .meta-brief-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .item-label {
          font-size: 9px;
          font-weight: 750;
          color: var(--color-muted-text);
          letter-spacing: 1px;
        }
        .item-value {
          font-size: 13.5px;
          font-weight: 750;
          color: var(--color-primary);
        }

        /* Bottom Key Takeaways Card */
        .premium-takeaways-box {
          background: rgba(167, 232, 182, 0.08);
          border: 1px solid rgba(167, 232, 182, 0.4);
          border-radius: 24px;
          padding: 32px;
          margin-top: 48px;
          margin-bottom: 12px;
        }
        .takeaways-title {
          font-size: 18px;
          font-weight: 850;
          color: var(--color-primary);
          font-family: "'Outfit', sans-serif";
          margin: 0 0 20px;
          letter-spacing: -0.5px;
        }
        .takeaways-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .takeaways-item {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }
        .takeaways-dot {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--color-secondary);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 750;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .takeaways-text {
          font-size: 14.5px;
          line-height: 1.5;
          color: var(--color-primary);
          font-weight: 550;
          margin: 0;
        }

        /* TOC links */
        .toc-link:hover {
          color: var(--color-secondary) !important;
        }

        .share-icon-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: none;
          background: var(--color-secondary);
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 200ms ease;
          padding: 0;
        }
        .share-icon-btn:hover {
          background: var(--color-primary);
          transform: translateY(-2px);
          box-shadow: 0 4px 10px rgba(15, 89, 69, 0.2);
        }

        .related-articles-grid {
          grid-template-columns: 1fr;
        }

        @media (min-width: 576px) {
          .related-articles-grid {
            grid-template-columns: 1fr 1fr 1fr !important;
          }
        }

        @media (min-width: 992px) {
          .blog-details-split {
            grid-template-columns: 0.5fr 1.5fr 0.5fr !important;
          }
          .sticky-toc-col {
            display: block !important;
            position: sticky;
            top: 170px;
            align-self: start;
          }
          .sticky-sidebar-col {
            display: block !important;
            position: sticky;
            top: 170px;
            align-self: start;
          }
        }
      `}</style>
    </>
  );
}
