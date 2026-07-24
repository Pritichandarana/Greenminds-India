"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pathname = usePathname() || "";

  const isExternal = pathname === "/about" || pathname.startsWith("/blog") || pathname === "/comparison" || pathname.startsWith("/services") || pathname.startsWith("/certifications") || pathname === "/contact";

  const servicesList = [
    { name: "Carbon Footprint Assessment", href: "/services/carbon-footprint-assessment" },
    { name: "ESG Consulting", href: "/services/esg-consulting" },
    { name: "CBAM Advisory", href: "/services/cbam-advisory" },
    { name: "BRSR Reporting", href: "/services/brsr-reporting" },
    { name: "EcoVadis Consulting", href: "/services/ecovadis-consulting" },
    { name: "GPCB Compliance", href: "/services/gpcb-compliance" },
    { name: "ISO Certifications", href: "/services/iso-certifications" },
    { name: "Net Zero Strategy", href: "/services/net-zero-strategy" }
  ];

  const navItems = [
    { name: "Home", href: isExternal ? "/" : "#hero" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: isExternal ? "/#services" : "#services" },
    { name: "Certifications", href: "/certifications" },
    { name: "Blogs", href: "/blog" },
    { name: "Contact", href: "/contact" }
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setIsOpen(false);
      const target = document.querySelector(href);
      if (target) {
        const offset = 100; // Account for the floating header
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = target.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    } else {
      setIsOpen(false);
    }
  };

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: "16px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "calc(100% - 32px)",
          maxWidth: "1200px",
          zIndex: 50,
          background: scrolled ? "rgba(255, 255, 255, 0.96)" : "rgba(255, 255, 255, 0.90)",
          backdropFilter: "blur(12px)",
          borderRadius: "16px",
          border: scrolled ? "1px solid rgba(15, 33, 18, 0.08)" : "1px solid rgba(167, 232, 182, 0.3)",
          boxShadow: scrolled ? "0 10px 30px rgba(15, 33, 18, 0.06)" : "0 4px 20px rgba(15, 33, 18, 0.03)",
          transition: "all 300ms var(--ease-out)",
        }}
      >
        <div
          className="container"
          style={{
            height: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
          }}
        >
          {/* Logo */}
          <Link href={isExternal ? "/" : "#hero"} onClick={(e) => handleScrollTo(e, isExternal ? "/" : "#hero")} style={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/images/logo-full.png"
              alt="Greenminds India"
              width={160}
              height={36}
              priority
              style={{ objectFit: "contain" }}
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: "none",
              alignItems: "center",
              height: "100%",
            }}
            className="desktop-nav"
          >
            <ul
              style={{
                display: "flex",
                alignItems: "center",
                gap: "28px",
                listStyle: "none",
                margin: 0,
                padding: 0,
                height: "100%",
              }}
            >
              {navItems.map((item) => {
                if (item.name === "Services") {
                  return (
                    <li
                      key={item.name}
                      className="nav-item-dropdown-wrapper"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        height: "100%",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: 600,
                          color: "var(--color-primary)",
                          transition: "color 200ms ease",
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          lineHeight: 1,
                        }}
                        className="nav-link dropdown-trigger-btn"
                      >
                        Services <span className="chevron-icon">▼</span>
                      </div>
                      
                      <ul className="dropdown-menu-list">
                        {servicesList.map((service) => (
                          <li key={service.name}>
                            <Link
                              href={service.href}
                              style={{
                                fontSize: "13px",
                                fontWeight: 600,
                                color: "var(--color-primary)",
                                display: "block",
                                padding: "8px 12px",
                                borderRadius: "8px",
                                transition: "all 200ms ease"
                              }}
                              className="dropdown-item-link"
                            >
                              {service.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                }
                return (
                  <li
                    key={item.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleScrollTo(e, item.href)}
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "var(--color-primary)",
                        transition: "color 200ms ease",
                        display: "inline-flex",
                        alignItems: "center",
                        lineHeight: 1,
                      }}
                      className="nav-link"
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* CTA Button */}
          <div style={{ display: "none" }} className="desktop-nav">
            <Link
              href={isExternal ? "/#calculator" : "#calculator"}
              onClick={(e) => handleScrollTo(e, isExternal ? "/#calculator" : "#calculator")}
              className="btn btn-primary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "13px",
                padding: "8px 20px",
                background: "var(--color-secondary)",
                borderRadius: "9999px",
                color: "#ffffff"
              }}
            >
              Get Free Estimate
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Hamburger Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "var(--color-primary)",
            }}
            className="mobile-toggle"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(6, 29, 21, 0.4)",
              backdropFilter: "blur(8px)",
              zIndex: 40,
              display: "flex",
              justifyContent: "flex-end",
            }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              style={{
                width: "80%",
                maxWidth: "360px",
                height: "100%",
                background: "var(--color-background)",
                boxShadow: "-10px 0 30px rgba(0, 0, 0, 0.1)",
                padding: "100px var(--space-lg) var(--space-xl)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-2xl)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <nav>
                <ul
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "var(--space-lg)",
                    listStyle: "none",
                  }}
                >
                  {navItems.map((item) => {
                    if (item.name === "Services") {
                      return (
                        <li key={item.name}>
                          <button
                            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                            style={{
                              background: "transparent",
                              border: "none",
                              outline: "none",
                              fontSize: "20px",
                              fontWeight: 700,
                              color: "var(--color-primary)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              width: "100%",
                              padding: "8px 0",
                              textAlign: "left",
                              cursor: "pointer"
                            }}
                          >
                            <span>Services</span>
                            <span style={{ 
                              fontSize: "14px", 
                              transform: mobileServicesOpen ? "rotate(90deg)" : "rotate(0deg)", 
                              transition: "transform 200ms ease" 
                            }}>
                              ▶
                            </span>
                          </button>
                          
                          {mobileServicesOpen && (
                            <ul style={{ 
                              paddingLeft: "16px", 
                              display: "flex", 
                              flexDirection: "column", 
                              gap: "12px", 
                              marginTop: "10px", 
                              listStyle: "none",
                              borderLeft: "2px solid var(--color-border)"
                            }}>
                              {servicesList.map((service) => (
                                <li key={service.name}>
                                  <Link
                                    href={service.href}
                                    onClick={() => setIsOpen(false)}
                                    style={{ 
                                      fontSize: "15px", 
                                      fontWeight: 600, 
                                      color: "var(--color-muted-text)", 
                                      display: "block",
                                      padding: "4px 0" 
                                    }}
                                  >
                                    {service.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    }
                    return (
                      <li key={item.name}>
                        <Link
                          href={item.href}
                          onClick={(e) => handleScrollTo(e, item.href)}
                          style={{
                            fontSize: "20px",
                            fontWeight: 700,
                            color: "var(--color-primary)",
                            display: "block",
                            padding: "8px 0",
                          }}
                        >
                          {item.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div style={{ marginTop: "auto" }}>
                <Link
                  href={isExternal ? "/#calculator" : "#calculator"}
                  onClick={(e) => handleScrollTo(e, isExternal ? "/#calculator" : "#calculator")}
                  className="btn btn-primary"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  Calculate Now
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @media (min-width: 769px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
        .nav-link:hover {
          color: var(--color-secondary) !important;
        }

        .nav-item-dropdown-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          height: 100%;
        }
        .nav-item-dropdown-wrapper::after {
          content: "";
          position: absolute;
          top: 100%;
          left: -10px;
          right: -10px;
          height: 16px;
        }
        .dropdown-menu-list {
          position: absolute;
          top: calc(100% + 6px);
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(15, 89, 69, 0.12);
          box-shadow: 0 10px 30px rgba(15, 33, 18, 0.08);
          border-radius: 12px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 250px;
          opacity: 0;
          pointer-events: none;
          transition: all 250ms cubic-bezier(0.25, 1, 0.5, 1);
          list-style: none;
          margin: 0;
          z-index: 100;
        }
        .nav-item-dropdown-wrapper:hover .dropdown-menu-list {
          opacity: 1;
          pointer-events: auto;
          transform: translateX(-50%) translateY(0);
        }
        .dropdown-item-link:hover {
          background: rgba(15, 89, 69, 0.05);
          color: var(--color-secondary) !important;
        }
        .chevron-icon {
          font-size: 8px;
          transition: transform 250ms ease;
          display: inline-flex;
          align-items: center;
          line-height: 1;
          margin-left: 2px;
        }
        .nav-item-dropdown-wrapper:hover .chevron-icon {
          transform: rotate(180deg);
        }
      `}</style>
    </>
  );
}
