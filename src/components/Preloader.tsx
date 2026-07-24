"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface PreloaderProps {
  onComplete: () => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);

  const [count, setCount] = useState(0);
  const [particles, setParticles] = useState<Particle[]>(() =>
    Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 5 + 3,
      speedX: (Math.random() - 0.5) * 0.015,
      speedY: (Math.random() - 0.5) * 0.015,
      opacity: Math.random() * 0.15 + 0.05,
    }))
  );

  const statusMessage =
    count < 25
      ? "MEASURING CARBON FOOTPRINTS..."
      : count < 50
      ? "EVALUATING DECARBONIZATION PATHWAYS..."
      : count < 75
      ? "CALCULATING BRSR COMPLIANCE METRICS..."
      : "NURTURING SUSTAINABLE INTELLIGENCE...";

  // 1. Particle animation loop
  useEffect(() => {
    let animationFrameId: number;
    const updateParticles = () => {
      setParticles((prev) =>
        prev.map((p) => {
          let newX = p.x + p.speedX;
          let newY = p.y + p.speedY;
          if (newX < 0) newX = 100;
          if (newX > 100) newX = 0;
          if (newY < 0) newY = 100;
          if (newY > 100) newY = 0;
          return { ...p, x: newX, y: newY };
        })
      );
      animationFrameId = requestAnimationFrame(updateParticles);
    };

    updateParticles();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // 4. GSAP Loader Animation Sequence
  useGSAP(() => {
    const logo = contentRef.current?.querySelector(".preloader-logo-wrap");
    const divider = contentRef.current?.querySelector(".preloader-divider");
    const footer = contentRef.current?.querySelector(".preloader-footer");

    // A. Soft, elegant fade-up logo reveal
    if (logo) {
      gsap.fromTo(
        logo,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 1.4, ease: "power3.out" }
      );
    }

    // B. Divider line scale in from center
    if (divider) {
      gsap.fromTo(
        divider,
        { scaleX: 0 },
        { scaleX: 1.0, duration: 1.2, delay: 0.2, ease: "power3.inOut" }
      );
    }

    // C. Footer details fade in
    if (footer) {
      gsap.fromTo(
        footer,
        { opacity: 0 },
        { opacity: 1, duration: 1.0, delay: 0.4, ease: "power2.out" }
      );
    }

    // D. Loading progress timeline
    const obj = { value: 0 };
    gsap.to(obj, {
      value: 100,
      duration: 3.2,
      ease: "power2.out",
      onUpdate: () => {
        const roundedVal = Math.floor(obj.value);
        setCount(roundedVal);

        // Update progress bar width
        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { width: `${roundedVal}%` });
        }
      },
      onComplete: () => {
        // Vault split panel exit transition
        const exitTimeline = gsap.timeline({
          onComplete: () => {
            onComplete();
          },
        });

        // 1. Smoothly fade core elements out
        exitTimeline.to(contentRef.current, {
          opacity: 0,
          scale: 0.98,
          duration: 0.5,
          ease: "power2.inOut",
        });

        // 2. Split top and bottom background panels (GPU-accelerated)
        exitTimeline.to(
          topPanelRef.current,
          {
            yPercent: -100,
            duration: 0.9,
            ease: "power4.inOut",
          },
          "-=0.3"
        )
        .to(
          bottomPanelRef.current,
          {
            yPercent: 100,
            duration: 0.9,
            ease: "power4.inOut",
          },
          "<"
        );
      },
    });
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 9999,
        background: "transparent",
        overflow: "hidden",
      }}
    >
      {/* Top Half Background Panel */}
      <div
        ref={topPanelRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "50%",
          background: "#f4f7f5", // Light warm grey-green
          zIndex: 1,
          transform: "translateY(0%)",
        }}
      />

      {/* Bottom Half Background Panel */}
      <div
        ref={bottomPanelRef}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "50%",
          background: "#f4f7f5",
          zIndex: 1,
          transform: "translateY(0%)",
        }}
      />

      {/* Subtle organic grid/mesh backdrop lines */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 2,
          backgroundImage: "linear-gradient(rgba(15, 33, 18, 0.008) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 33, 18, 0.008) 1px, transparent 1px)",
          backgroundSize: "100px 100px",
          pointerEvents: "none",
          opacity: 0.7,
        }}
      />

      {/* Radial soft mint-green glow in center */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(167, 232, 182, 0.25) 0%, rgba(255, 255, 255, 0) 70%)",
          filter: "blur(40px)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* Drifting organic green spores */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 2,
          pointerEvents: "none",
        }}
      >
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: "50%",
              backgroundColor: "#10b981", // Organic Emerald
              opacity: p.opacity,
              boxShadow: "0 0 10px rgba(16, 185, 129, 0.15)",
              transition: "transform 0.1s linear",
            }}
          />
        ))}
      </div>

      {/* Centered Contents */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          ref={contentRef}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "280px",
            textAlign: "center",
          }}
        >
          {/* Logo Image */}
          <div
            className="preloader-logo-wrap"
            style={{
              marginBottom: "24px",
              opacity: 0,
            }}
          >
            <Image
              src="/images/logo-full.png"
              alt="Greenminds India"
              width={180}
              height={40}
              priority
              style={{ objectFit: "contain" }}
            />
          </div>

          {/* Sleek Horizontal Progress Bar */}
          <div
            className="preloader-divider"
            style={{
              position: "relative",
              width: "100%",
              height: "2px",
              background: "rgba(15, 89, 69, 0.06)",
              borderRadius: "9999px",
              overflow: "hidden",
              marginBottom: "16px",
              transformOrigin: "center center",
            }}
          >
            <div
              ref={progressBarRef}
              style={{
                height: "100%",
                width: "0%",
                background: "linear-gradient(90deg, #0f5945 0%, #10b981 50%, #c6f19d 100%)",
                boxShadow: "0px 0px 4px rgba(16, 185, 129, 0.4)",
                borderRadius: "9999px",
              }}
            />
          </div>

          {/* Dynamic Eco-Intelligence Footer */}
          <div
            className="preloader-footer"
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
              opacity: 0,
            }}
          >
            {/* Elegant Modern Spaced Percentage Counter */}
            <div
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                color: "#0f5945", // Deep forest green counter
                letterSpacing: "5px",
              }}
            >
              {count}%
            </div>

            {/* Ecological Phase Log */}
            <div
              style={{
                fontSize: "9.5px",
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 600,
                color: "rgba(15, 33, 18, 0.45)", // Muted dark forest green
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                lineHeight: 1.4,
                minHeight: "14px",
              }}
            >
              {statusMessage}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
