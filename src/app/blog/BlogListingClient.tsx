"use client";

import React, { useState, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { PublicBlogArticle } from "@/lib/blog-types";
import { subscribeNewsletterAction } from "@/lib/actions/public";
import { Search, Calendar, Clock, User, ArrowRight, Download, Send } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface BlogListingClientProps {
  articles: PublicBlogArticle[];
  categories: string[];
}

export default function BlogListingClient({ articles, categories: dbCategories }: BlogListingClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const postsPerPage = 6;
  const categories = useMemo(() => ["All", ...dbCategories], [dbCategories]);

  // Find the featured post
  const featuredPost = useMemo(() => {
    return articles.find(p => p.featured) || articles[0];
  }, [articles]);

  // Filter posts (excluding featured post from the main listing grid to avoid duplicates)
  const filteredPosts = useMemo(() => {
    return articles.filter(post => {
      if (featuredPost && post.slug === featuredPost.slug) return false;

      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [articles, searchQuery, selectedCategory, featuredPost]);

  // Pagination logic
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * postsPerPage;
    return filteredPosts.slice(start, start + postsPerPage);
  }, [filteredPosts, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Smooth scroll back to top of the articles grid
      const gridHeader = document.querySelector("#articles-grid-top");
      if (gridHeader) {
        gridHeader.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (subscribing) return;
    setSubscribing(true);
    setSubscribeError("");
    try {
      const formData = new FormData(e.currentTarget);
      formData.set("source", "blog");
      const result = await subscribeNewsletterAction(null, formData);
      if (result.ok) {
        setSubscribed(true);
      } else {
        setSubscribeError(result.message ?? "Could not subscribe. Please try again.");
      }
    } catch {
      setSubscribeError("Could not subscribe. Please try again.");
    } finally {
      setSubscribing(false);
    }
  };

  // Smooth scroll helper
  const handleScrollToSection = (e: React.MouseEvent, selector: string) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (target) {
      const offset = 120;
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

  // GSAP animations for the collage and drift states
  useGSAP(() => {
    // 1. Text reveals
    gsap.fromTo(
      [".hero-left-tag", ".hero-left-title", ".hero-left-desc", ".hero-left-ctas"],
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.0, stagger: 0.12, ease: "power3.out" }
    );

    // 2. Collage images slide in independently
    gsap.fromTo(
      ".collage-main",
      { opacity: 0, x: -30, scale: 1.05 },
      { opacity: 1, x: 0, scale: 1, duration: 1.2, ease: "power3.out" }
    );
    gsap.fromTo(
      ".collage-sub-1",
      { opacity: 0, y: -40 },
      { opacity: 1, y: 0, duration: 1.2, delay: 0.2, ease: "power3.out" }
    );
    gsap.fromTo(
      ".collage-sub-2",
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.2, delay: 0.4, ease: "power3.out" }
    );

    // 3. Floating glass nodes drift
    const cards = containerRef.current?.querySelectorAll(".floating-drift-node");
    if (cards) {
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 1.0, delay: 0.6 + idx * 0.15, ease: "back.out(1.2)" }
        );
        gsap.to(card, {
          y: idx % 2 === 0 ? "8px" : "-8px",
          x: idx % 2 === 0 ? "-4px" : "4px",
          duration: 4 + idx,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });
    }

    // 4. Search bar reveal
    gsap.fromTo(
      ".hero-search-wrapper",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.8, ease: "power2.out" }
    );

    // 5. Trust strip reveal
    gsap.fromTo(
      ".hero-trust-strip",
      { opacity: 0 },
      { opacity: 1, duration: 1.0, delay: 1.0, ease: "power1.out" }
    );
  }, { scope: containerRef });

  return (
    <>
      <Header />

      <main ref={containerRef} style={{ minHeight: "100vh", background: "#ffffff", paddingTop: "100px" }}>

        {/* PREMIUM REDESIGNED HERO SECTION */}
        <section
          style={{
            padding: "80px 0 60px",
            background: "radial-gradient(circle at 10% 20%, rgba(198, 241, 157, 0.15) 0%, rgba(255, 255, 255, 0) 60%), radial-gradient(circle at 90% 80%, rgba(16, 185, 129, 0.08) 0%, rgba(255, 255, 255, 0) 65%)",
            position: "relative",
            overflow: "hidden"
          }}
        >
          {/* Topographic Contour lines in background */}
          <svg style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", opacity: 0.04, pointerEvents: "none", zIndex: 1 }}>
            <path d="M-100,150 Q150,50 450,250 T1050,150" fill="none" stroke="var(--color-primary)" strokeWidth="2" />
            <path d="M-50,250 Q200,150 500,350 T1100,250" fill="none" stroke="var(--color-primary)" strokeWidth="2" />
            <path d="M-150,350 Q100,250 400,450 T1000,350" fill="none" stroke="var(--color-primary)" strokeWidth="2" />
          </svg>

          {/* Large soft green blurred circles behind elements */}
          <div style={{ position: "absolute", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(167, 232, 182, 0.2)", filter: "blur(40px)", top: "10%", right: "5%", pointerEvents: "none", zIndex: 1 }} />

          <div className="container" style={{ position: "relative", zIndex: 5 }}>

            {/* Split grid */}
            <div className="blog-hero-split-grid">

              {/* Left Column: Context, Tag, CTAs */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span
                  className="hero-left-tag"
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
                  INSIGHTS & KNOWLEDGE HUB
                </span>

                <h1 className="hero-editorial-h1">
                  Insights That Help Businesses Build a <span className="hero-accent gradient-heading">Sustainable Business</span>
                </h1>

                <p
                  className="hero-left-desc"
                  style={{
                    fontSize: "16.5px",
                    lineHeight: 1.65,
                    color: "var(--color-muted-text)",
                    margin: "0 0 36px",
                    fontWeight: 500,
                    maxWidth: "540px"
                  }}
                >
                  Green Minds India publishes expert articles, regulatory updates, ESG frameworks, compliance guides, carbon management strategies, and sustainability best practices.
                </p>

                <div className="hero-left-ctas" style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <a
                    href="#articles-grid-top"
                    onClick={(e) => handleScrollToSection(e, "#articles-grid-top")}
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
                    Explore Articles
                  </a>
                  <a
                    href="#newsletter-section"
                    onClick={(e) => handleScrollToSection(e, "#newsletter-section")}
                    className="btn"
                    style={{
                      border: "1px solid var(--color-border)",
                      background: "#ffffff",
                      color: "var(--color-primary)",
                      padding: "14px 32px",
                      borderRadius: "9999px",
                      fontWeight: 700
                    }}
                  >
                    Subscribe to Updates
                  </a>
                </div>
              </div>

              {/* Right Column: Layered Visual collage */}
              <div className="collage-outer-wrapper">

                {/* Main large image */}
                <div className="collage-main">
                  <Image
                    src="/images/blog_hero_main.png"
                    alt="Sustainable green headquarters architecture"
                    fill
                    priority
                    style={{ objectFit: "cover" }}
                  />
                </div>

                {/* Overlapping Sub Image 1 */}
                <div className="collage-sub-1">
                  <Image
                    src="/images/blog_hero_sub1.png"
                    alt="Engineer inspecting solar panels in field"
                    fill
                    priority
                    style={{ objectFit: "cover" }}
                  />
                </div>

                {/* Overlapping Sub Image 2 */}
                <div className="collage-sub-2">
                  <Image
                    src="/images/blog_hero_sub2.png"
                    alt="ESG consultants analyzing corporate board metrics"
                    fill
                    priority
                    style={{ objectFit: "cover" }}
                  />
                </div>

                {/* Overlaid Floating Glass Card 1 */}
                <div className="floating-drift-node glass-overlay-badge node-1">
                  <span className="badge-category">Latest Regulation</span>
                  <span className="badge-title">CBAM Phase Updates</span>
                </div>

                {/* Overlaid Floating Glass Card 2 */}
                <div className="floating-drift-node glass-overlay-badge node-2">
                  <span className="badge-category">ESG Scorecards</span>
                  <span className="badge-title">New Reporting Framework</span>
                </div>

                {/* Overlaid Floating Glass Card 3 */}
                <div className="floating-drift-node glass-overlay-badge node-3">
                  <span className="badge-category">Sustainability</span>
                  <span className="badge-title">Weekly Expert Insights</span>
                </div>

              </div>

            </div>

            {/* Premium Full-Width Search bar moved below grid */}
            <div className="hero-search-wrapper">
              <Search size={22} style={{ color: "var(--color-secondary)", marginRight: "14px" }} />
              <input
                type="text"
                placeholder="Search compliance guides, ESG articles, carbon reports..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="hero-search-input"
              />
            </div>

          </div>
        </section>

        {/* TRUST STRIP BELOW HERO */}
        <section className="hero-trust-strip">
          <div className="container">
            <div className="trust-strip-inner">
              <span className="trust-strip-label">Trusted Knowledge Across</span>

              <div className="trust-badges-flow">
                {["CBAM", "ESG", "BRSR", "ISO 14064", "Carbon Accounting", "GPCB", "Net Zero"].map((badge, idx, arr) => (
                  <React.Fragment key={badge}>
                    <span className="trust-badge-item">
                      {badge}
                    </span>
                    {idx < arr.length - 1 && <span className="trust-badge-divider">•</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORY FILTER BAR */}
        <section
          style={{
            position: "sticky",
            top: "88px",
            zIndex: 40,
            background: "rgba(255, 255, 255, 0.90)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            borderBottom: "1px solid var(--color-border)",
            padding: "16px 0"
          }}
        >
          <div className="container">
            <div
              style={{
                display: "flex",
                gap: "10px",
                overflowX: "auto",
                paddingBottom: "4px",
                scrollbarWidth: "none"
              }}
              className="no-scrollbar"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`category-pill ${selectedCategory === cat ? "active" : ""}`}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "9999px",
                    background: selectedCategory === cat ? "var(--color-secondary)" : "#ffffff",
                    color: selectedCategory === cat ? "#ffffff" : "var(--color-primary)",
                    border: selectedCategory === cat ? "1px solid var(--color-secondary)" : "1px solid var(--color-border)",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    transition: "all 200ms ease"
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ARTICLES MAIN LAYOUT (FEATURED + LATEST + SIDEBAR) */}
        <section className="section" style={{ padding: "60px 0" }}>
          <div className="container">

            {/* FEATURED POST (Only shown when no search or category filters are active) */}
            {featuredPost && searchQuery === "" && selectedCategory === "All" && currentPage === 1 && (
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "28px",
                  border: "1px solid var(--color-border)",
                  boxShadow: "0 10px 40px rgba(15, 33, 18, 0.02)",
                  overflow: "hidden",
                  marginBottom: "60px"
                }}
                className="featured-post-card"
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr" }} className="featured-grid">

                  {/* Left Column: Cover Image */}
                  <div style={{ position: "relative", minHeight: "300px", height: "100%" }}>
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.imageAlt || featuredPost.title}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>

                  {/* Right Column: Text Details */}
                  <div style={{ padding: "48px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "20px" }}>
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
                      Featured • {featuredPost.category}
                    </span>

                    <h2
                      style={{
                        fontSize: "clamp(24px, 3.5vw, 32px)",
                        color: "var(--color-primary)",
                        fontWeight: 800,
                        fontFamily: "'Outfit', sans-serif",
                        lineHeight: 1.25,
                        margin: 0
                      }}
                    >
                      {featuredPost.title}
                    </h2>

                    <p style={{ fontSize: "14.5px", lineHeight: 1.6, color: "var(--color-muted-text)", margin: 0 }}>
                      {featuredPost.excerpt}
                    </p>

                    <div style={{ display: "flex", gap: "16px", alignItems: "center", fontSize: "12px", color: "var(--color-muted-text)", borderTop: "1px solid var(--color-border)", paddingTop: "16px" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><User size={14} />{featuredPost.author}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Calendar size={14} />{featuredPost.date}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Clock size={14} />{featuredPost.readTime}</span>
                    </div>

                    <div style={{ marginTop: "12px" }}>
                      <Link
                        href={`/blog/${featuredPost.slug}`}
                        className="btn btn-primary"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          background: "var(--color-secondary)",
                          color: "#ffffff",
                          fontSize: "13.5px"
                        }}
                      >
                        Read Full Insight
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
            )}

            <div id="articles-grid-top" />

            {/* ASYMMETRICAL GRID LAYOUT WITH SIDEBAR */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "48px" }} className="articles-split-layout">

              {/* Grid Column */}
              <div>
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: 800,
                    fontFamily: "'Outfit', sans-serif",
                    color: "var(--color-primary)",
                    marginBottom: "32px",
                    borderBottom: "1px solid var(--color-border)",
                    paddingBottom: "12px"
                  }}
                >
                  Latest Insights {selectedCategory !== "All" && `in ${selectedCategory}`}
                </h3>

                {paginatedPosts.length === 0 ? (
                  <div style={{ background: "#ffffff", border: "1px solid var(--color-border)", borderRadius: "20px", padding: "60px 20px", textAlign: "center" }}>
                    <p style={{ fontSize: "16px", color: "var(--color-muted-text)", margin: 0, fontWeight: 500 }}>
                      No articles match your search parameters. Please try a different category or query.
                    </p>
                  </div>
                ) : (
                  <>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px" }} className="asymmetrical-articles-grid">
                      {paginatedPosts.map((post, idx) => {
                        // Create varying layout classes for a masonry feel
                        const isLarge = idx % 3 === 0;
                        const imageHeight = isLarge ? "240px" : "180px";

                        return (
                          <div
                            key={post.slug}
                            className="blog-item-card"
                            style={{
                              background: "#ffffff",
                              borderRadius: "20px",
                              border: "1px solid var(--color-border)",
                              boxShadow: "0 8px 30px rgba(15,33,18,0.02)",
                              overflow: "hidden",
                              display: "flex",
                              flexDirection: "column"
                            }}
                          >
                            {/* Card Image */}
                            <div style={{ position: "relative", height: imageHeight, width: "100%", overflow: "hidden" }} className="blog-card-image-wrap">
                              <Image
                                src={post.image}
                                alt={post.imageAlt || post.title}
                                fill
                                style={{ objectFit: "cover", transition: "transform 500ms ease" }}
                                className="blog-card-img"
                              />
                              <span
                                style={{
                                  position: "absolute",
                                  top: "16px",
                                  left: "16px",
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  color: "var(--color-secondary)",
                                  background: "#ffffff",
                                  padding: "4px 10px",
                                  borderRadius: "9999px",
                                  textTransform: "uppercase",
                                  letterSpacing: "1px",
                                  boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
                                }}
                              >
                                {post.category}
                              </span>
                            </div>

                            {/* Card Body */}
                            <div style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "12px", flexGrow: 1 }}>
                              <h4
                                style={{
                                  fontSize: "17px",
                                  fontWeight: 800,
                                  color: "var(--color-primary)",
                                  fontFamily: "'Outfit', sans-serif",
                                  lineHeight: 1.35,
                                  margin: 0
                                }}
                              >
                                {post.title}
                              </h4>

                              <p style={{ fontSize: "13.5px", lineHeight: 1.5, color: "var(--color-muted-text)", margin: 0 }} className="excerpt-multiline-ellipsis">
                                {post.excerpt}
                              </p>

                              {/* Footer Details */}
                              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", fontSize: "11px", color: "var(--color-muted-text)", marginTop: "auto", paddingTop: "12px", borderTop: "1px solid var(--color-border)" }}>
                                <span style={{ display: "flex", alignItems: "center", gap: "3px" }}><User size={12} />{post.author}</span>
                                <span style={{ display: "flex", alignItems: "center", gap: "3px" }}><Clock size={12} />{post.readTime}</span>
                              </div>

                              <div style={{ marginTop: "14px" }}>
                                <Link
                                  href={`/blog/${post.slug}`}
                                  className="link-hover-accent"
                                  style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    fontSize: "13px",
                                    fontWeight: 700,
                                    color: "var(--color-secondary)"
                                  }}
                                >
                                  Read More
                                  <ArrowRight size={14} />
                                </Link>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* PAGINATION CONTROLS */}
                    {totalPages > 1 && (
                      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", marginTop: "48px" }}>
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="pagination-btn"
                          style={{
                            padding: "8px 16px",
                            borderRadius: "9999px",
                            background: "#ffffff",
                            border: "1px solid var(--color-border)",
                            color: currentPage === 1 ? "rgba(74,93,76,0.3)" : "var(--color-primary)",
                            fontSize: "12px",
                            fontWeight: 700,
                            cursor: currentPage === 1 ? "default" : "pointer"
                          }}
                        >
                          Previous
                        </button>

                        {Array.from({ length: totalPages }).map((_, i) => (
                          <button
                            key={i + 1}
                            onClick={() => handlePageChange(i + 1)}
                            className={`pagination-num ${currentPage === i + 1 ? "active" : ""}`}
                            style={{
                              width: "36px",
                              height: "36px",
                              borderRadius: "50%",
                              border: "1px solid var(--color-border)",
                              background: currentPage === i + 1 ? "var(--color-secondary)" : "#ffffff",
                              color: currentPage === i + 1 ? "#ffffff" : "var(--color-primary)",
                              fontSize: "13px",
                              fontWeight: 700,
                              cursor: "pointer"
                            }}
                          >
                            {i + 1}
                          </button>
                        ))}

                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="pagination-btn"
                          style={{
                            padding: "8px 16px",
                            borderRadius: "9999px",
                            background: "#ffffff",
                            border: "1px solid var(--color-border)",
                            color: currentPage === totalPages ? "rgba(74,93,76,0.3)" : "var(--color-primary)",
                            fontSize: "12px",
                            fontWeight: 700,
                            cursor: currentPage === totalPages ? "default" : "pointer"
                          }}
                        >
                          Next
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Sidebar Column */}
              <div className="sticky-sidebar-col">
                <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>

                  {/* Popular Posts */}
                  <div className="sidebar-widget" style={{ background: "#ffffff", border: "1px solid var(--color-border)", borderRadius: "24px", padding: "28px" }}>
                    <h4 style={{ fontSize: "16px", fontWeight: 800, color: "var(--color-primary)", fontFamily: "'Outfit', sans-serif", borderBottom: "1px solid var(--color-border)", paddingBottom: "12px", marginBottom: "16px" }}>
                      Popular Insights
                    </h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                      {articles.slice(0, 3).map((item) => (
                        <Link
                          href={`/blog/${item.slug}`}
                          key={item.slug}
                          style={{ display: "block", textDecoration: "none" }}
                          className="sidebar-post-link"
                        >
                          <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-secondary)", textTransform: "uppercase" }}>{item.category}</span>
                          <span style={{ display: "block", fontSize: "13.5px", fontWeight: 700, color: "var(--color-primary)", lineHeight: 1.35, marginTop: "4px" }} className="sidebar-post-title">
                            {item.title}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Guide download CTA */}
                  <div
                    className="sidebar-widget"
                    style={{
                      background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                      borderRadius: "24px",
                      padding: "32px",
                      color: "#ffffff",
                      textAlign: "center"
                    }}
                  >
                    <Download size={32} style={{ color: "var(--color-mint)", margin: "0 auto 16px" }} />
                    <h4 style={{ fontSize: "18px", fontWeight: 800, fontFamily: "'Outfit', sans-serif", marginBottom: "10px" }}>
                      Exporter&apos;s CBAM Guide
                    </h4>
                    <p style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.85)", lineHeight: 1.5, marginBottom: "20px" }}>
                      A step-by-step regulatory briefing for steel, chemical, and cement exporters entering EU markets.
                    </p>
                    <a
                      href="#"
                      className="btn"
                      style={{
                        background: "var(--color-mint)",
                        color: "var(--color-primary)",
                        fontWeight: 700,
                        fontSize: "12.5px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "10px 20px"
                      }}
                    >
                      Download PDF
                      <Download size={12} />
                    </a>
                  </div>

                  {/* Categories List */}
                  <div className="sidebar-widget" style={{ background: "#ffffff", border: "1px solid var(--color-border)", borderRadius: "24px", padding: "28px" }}>
                    <h4 style={{ fontSize: "16px", fontWeight: 800, color: "var(--color-primary)", fontFamily: "'Outfit', sans-serif", borderBottom: "1px solid var(--color-border)", paddingBottom: "12px", marginBottom: "16px" }}>
                      Browse Categories
                    </h4>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {categories.map((c) => (
                        <button
                          key={c}
                          onClick={() => {
                            setSelectedCategory(c);
                            setCurrentPage(1);
                          }}
                          style={{
                            border: "none",
                            background: selectedCategory === c ? "var(--color-secondary)" : "var(--color-light-bg)",
                            color: selectedCategory === c ? "#ffffff" : "var(--color-muted-text)",
                            fontSize: "11px",
                            fontWeight: 700,
                            padding: "6px 12px",
                            borderRadius: "9999px",
                            cursor: "pointer"
                          }}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </section>

        {/* NEWSLETTER glass banner card */}
        <section id="newsletter-section" className="section" style={{ padding: "80px 0 120px" }}>
          <div className="container">
            <div
              style={{
                background: "var(--color-dark-green-section)",
                borderRadius: "32px",
                padding: "60px",
                position: "relative",
                overflow: "hidden",
                color: "#ffffff",
                boxShadow: "var(--shadow-lg)"
              }}
            >
              {/* Background Glow */}
              <div style={{ position: "absolute", right: "-10%", top: "-10%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(167,232,182,0.15) 0%, rgba(255,255,255,0) 70%)", filter: "blur(20px)" }} />

              <div style={{ position: "relative", zIndex: 10, maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
                <h3 style={{ fontSize: "28px", fontFamily: "'Outfit', sans-serif", fontWeight: 800, marginBottom: "12px" }}>Stay Ahead of Sustainability</h3>
                <p style={{ fontSize: "14.5px", color: "rgba(255,255,255,0.85)", lineHeight: 1.6, marginBottom: "32px" }}>
                  Join our list of environmental directors and trade executives who receive monthly checklists detailing GPCB compliance changes and export carbon policies.
                </p>

                {subscribed ? (
                  <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "16px", padding: "20px", border: "1px solid rgba(255,255,255,0.2)" }}>
                    <span style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-mint)", display: "block" }}>Subscription Confirmed</span>
                    <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)", marginTop: "4px", display: "block" }}>You are now subscribed to the Green Minds India Policy Briefing.</span>
                  </div>
                ) : (
                  <>
                    <form onSubmit={handleSubscribe} style={{ display: "flex", gap: "10px", flexDirection: "column" }} className="newsletter-form">
                      <input
                        type="email"
                        name="email"
                        required
                        aria-label="Email address"
                        placeholder="Enter your corporate email address"
                        style={{
                          padding: "16px 24px",
                          borderRadius: "9999px",
                          border: "none",
                          outline: "none",
                          fontSize: "14px",
                          color: "var(--color-primary)",
                          fontWeight: 500,
                          width: "100%",
                          boxSizing: "border-box"
                        }}
                      />
                      <button
                        type="submit"
                        className="btn"
                        disabled={subscribing}
                        style={{
                          background: "var(--color-mint)",
                          color: "var(--color-primary)",
                          padding: "16px 32px",
                          borderRadius: "9999px",
                          fontWeight: 750,
                          fontSize: "14px",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          justifyContent: "center",
                          cursor: subscribing ? "wait" : "pointer",
                          border: "none",
                          opacity: subscribing ? 0.7 : 1
                        }}
                      >
                        <Send size={14} />
                        {subscribing ? "Subscribing..." : "Subscribe Briefing"}
                      </button>
                    </form>
                    {subscribeError && (
                      <p role="alert" style={{ fontSize: "13px", color: "#fca5a5", marginTop: "12px", fontWeight: 600 }}>
                        {subscribeError}
                      </p>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />

      <style jsx global>{`
        .blog-hero-split-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 60px;
        }

        /* Collage layout styling */
        .collage-outer-wrapper {
          position: relative;
          width: 100%;
          height: 380px;
        }
        .collage-main {
          position: absolute;
          width: 65%;
          height: 280px;
          left: 0;
          top: 30px;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(0,0,0,0.06);
          border: 1px solid rgba(167, 232, 182, 0.35);
        }
        .collage-sub-1 {
          position: absolute;
          width: 45%;
          height: 160px;
          right: 0;
          top: 0;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          border: 1px solid rgba(167, 232, 182, 0.35);
          z-index: 10;
        }
        .collage-sub-2 {
          position: absolute;
          width: 48%;
          height: 150px;
          right: 10px;
          bottom: 10px;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          border: 1px solid rgba(167, 232, 182, 0.35);
          z-index: 10;
        }

        /* Glass badges overlaid on collage */
        .glass-overlay-badge {
          position: absolute;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(167, 232, 182, 0.45);
          box-shadow: 0 8px 25px rgba(15,33,18,0.04);
          border-radius: 14px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          z-index: 12;
          max-width: 170px;
        }
        .glass-overlay-badge .badge-category {
          font-size: 9.5px;
          font-weight: 750;
          color: var(--color-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .glass-overlay-badge .badge-title {
          font-size: 11px;
          font-weight: 800;
          color: var(--color-primary);
          line-height: 1.2;
        }

        .node-1 {
          bottom: 80px;
          left: -15px;
        }
        .node-2 {
          top: 90px;
          left: 45%;
        }
        .node-3 {
          bottom: 0px;
          left: 20%;
        }

        /* Full width Search bar design */
        .hero-search-wrapper {
          width: 100%;
          max-width: 780px;
          background: rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(167, 232, 182, 0.45);
          border-radius: 9999px;
          box-shadow: 0 10px 30px rgba(15,33,18,0.03);
          padding: 12px 12px 12px 24px;
          display: flex;
          align-items: center;
          margin: 60px auto 0;
          box-sizing: border-box;
        }
        .hero-search-input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
          font-size: 15px;
          color: var(--color-primary);
          font-weight: 600;
        }
        .hero-search-input::placeholder {
          color: var(--color-muted-text);
          opacity: 0.8;
        }

        /* Credibility Trust strip */
        .hero-trust-strip {
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
          padding: 24px 0;
          background: #fafafa;
        }
        .trust-strip-inner {
          display: flex;
          flex-direction: column;
          gap: 16px;
          align-items: center;
          justify-content: center;
        }
        .trust-strip-label {
          font-size: 11px;
          font-weight: 750;
          color: var(--color-muted-text);
          text-transform: uppercase;
          letter-spacing: 1.5px;
        }
        .trust-badges-flow {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
        }
        .trust-badge-item {
          color: var(--color-primary);
          font-size: 13.5px;
          font-weight: 750;
          letter-spacing: 0.5px;
          transition: color 250ms ease;
          cursor: default;
        }
        .trust-badge-item:hover {
          color: var(--color-secondary);
        }
        .trust-badge-divider {
          color: var(--color-accent);
          opacity: 0.6;
          font-weight: 800;
          margin: 0 4px;
        }

        .featured-grid {
          grid-template-columns: 1fr;
        }
        .asymmetrical-articles-grid {
          grid-template-columns: 1fr;
        }

        .category-pill:hover {
          background: rgba(15, 89, 69, 0.1) !important;
        }
        .category-pill.active:hover {
          background: var(--color-secondary) !important;
        }

        .blog-item-card {
          transition: transform 300ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 300ms cubic-bezier(0.23, 1, 0.32, 1), border-color 300ms ease !important;
        }
        @media (hover: hover) and (pointer: fine) {
          .blog-item-card:hover {
            transform: translateY(-6px);
            box-shadow: var(--shadow-lg) !important;
            border-color: rgba(16, 185, 129, 0.4) !important;
          }
          .blog-item-card:hover .blog-card-img {
            transform: scale(1.05);
          }
          .sidebar-post-link:hover .sidebar-post-title {
            color: var(--color-secondary) !important;
            text-decoration: underline;
          }
        }

        .excerpt-multiline-ellipsis {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .pagination-num {
          transition: all 150ms ease;
        }
        .pagination-num:hover {
          border-color: var(--color-secondary) !important;
          color: var(--color-secondary) !important;
        }
        .pagination-num.active:hover {
          color: #ffffff !important;
        }
        .pagination-btn {
          transition: all 150ms ease;
        }
        .pagination-btn:hover:not(:disabled) {
          border-color: var(--color-primary) !important;
        }

        @media (min-width: 768px) {
          .featured-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .asymmetrical-articles-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }

        @media (min-width: 992px) {
          .blog-hero-split-grid {
            grid-template-columns: 1.1fr 0.9fr;
            gap: 80px;
          }
          .collage-outer-wrapper {
            height: 520px;
          }
          .collage-main {
            height: 380px;
            top: 40px;
          }
          .collage-sub-1 {
            height: 220px;
          }
          .collage-sub-2 {
            height: 200px;
            bottom: 20px;
          }
          .node-1 {
            bottom: 120px;
            left: -30px;
          }
          .node-2 {
            top: 140px;
            left: 45%;
          }
          .node-3 {
            bottom: -10px;
            left: 20%;
          }
          .trust-strip-inner {
            flex-direction: row;
            gap: 40px;
          }
          .articles-split-layout {
            grid-template-columns: 1.4fr 0.6fr !important;
          }
          .sticky-sidebar-col {
            position: sticky;
            top: 170px;
            align-self: start;
          }
          .newsletter-form {
            flex-direction: row !important;
            border: 1px solid rgba(255,255,255,0.25);
            background: #ffffff;
            border-radius: 9999px;
            padding: 4px;
            gap: 0 !important;
          }
          .newsletter-form input {
            border: none !important;
          }
        }
      `}</style>
    </>
  );
}
