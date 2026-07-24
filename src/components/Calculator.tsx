"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { Flame, Car, Wheat, RefreshCw, Info, HelpCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Calculator() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Refs for dynamic GSAP counter animations
  const totalTonnesRef = useRef<HTMLSpanElement>(null);
  const totalKgRef = useRef<HTMLSpanElement>(null);
  const co2Ref = useRef<HTMLSpanElement>(null);
  const ch4Ref = useRef<HTMLSpanElement>(null);
  const n2oRef = useRef<HTMLSpanElement>(null);

  const [activeTab, setActiveTab] = useState<"ag" | "en" | "tr">("en");

  // Agriculture inputs
  const [cropArea, setCropArea] = useState<number>(10);
  const [fertilizer, setFertilizer] = useState<number>(500);
  const [livestock, setLivestock] = useState<number>(50);

  // Energy inputs
  const [electricity, setElectricity] = useState<number>(1200);
  const [naturalGas, setNaturalGas] = useState<number>(300);
  const [coal, setCoal] = useState<number>(100);

  // Transportation inputs
  const [distance, setDistance] = useState<number>(5000);
  const [fuelType, setFuelType] = useState<string>("petrol");
  const [flights, setFlights] = useState<number>(10);

  // Calculate emissions dynamically with useMemo
  const emissions = useMemo(() => {
    const totalAg = (cropArea * 150) + (fertilizer * 5.8) + (livestock * 2.5 * 30);
    const totalEn = (electricity * 0.82) + (naturalGas * 1.9) + (coal * 2.4);

    let kmFactor = 0.19;
    if (fuelType === "diesel") kmFactor = 0.18;
    else if (fuelType === "cng") kmFactor = 0.095;
    else if (fuelType === "electric") kmFactor = 0.075;

    const totalTr = (distance * kmFactor) + (flights * 150);

    const agCO2 = totalAg * 0.20;
    const agCH4 = totalAg * 0.45;
    const agN2O = totalAg * 0.35;

    const enCO2 = totalEn * 0.95;
    const enCH4 = totalEn * 0.04;
    const enN2O = totalEn * 0.01;

    const trCO2 = totalTr * 0.98;
    const trCH4 = totalTr * 0.01;
    const trN2O = totalTr * 0.01;

    let co2 = 0;
    let ch4 = 0;
    let n2o = 0;

    if (activeTab === "ag") {
      co2 = agCO2;
      ch4 = agCH4;
      n2o = agN2O;
    } else if (activeTab === "en") {
      co2 = enCO2;
      ch4 = enCH4;
      n2o = enN2O;
    } else if (activeTab === "tr") {
      co2 = trCO2;
      ch4 = trCH4;
      n2o = trN2O;
    }

    const total = co2 + ch4 + n2o;

    return {
      co2: Math.round(co2),
      ch4: Math.round(ch4),
      n2o: Math.round(n2o),
      total: Math.round(total)
    };
  }, [
    activeTab,
    cropArea,
    fertilizer,
    livestock,
    electricity,
    naturalGas,
    coal,
    distance,
    fuelType,
    flights
  ]);

  // Dynamic GSAP counter tweening
  useEffect(() => {
    const targets = {
      totalTonnes: totalTonnesRef.current,
      totalKg: totalKgRef.current,
      co2: co2Ref.current,
      ch4: ch4Ref.current,
      n2o: n2oRef.current
    };

    const prevValues = {
      totalTonnes: parseFloat(targets.totalTonnes?.innerText || "0"),
      totalKg: parseInt(targets.totalKg?.innerText?.replace(/,/g, "") || "0"),
      co2: parseInt(targets.co2?.innerText?.replace(/,/g, "") || "0"),
      ch4: parseInt(targets.ch4?.innerText?.replace(/,/g, "") || "0"),
      n2o: parseInt(targets.n2o?.innerText?.replace(/,/g, "") || "0")
    };

    const animeObj = { ...prevValues };

    const tween = gsap.to(animeObj, {
      totalTonnes: emissions.total / 1000,
      totalKg: emissions.total,
      co2: emissions.co2,
      ch4: emissions.ch4,
      n2o: emissions.n2o,
      duration: 0.65,
      ease: "power2.out",
      onUpdate: () => {
        if (targets.totalTonnes) targets.totalTonnes.innerText = animeObj.totalTonnes.toFixed(2);
        if (targets.totalKg) targets.totalKg.innerText = Math.round(animeObj.totalKg).toLocaleString();
        if (targets.co2) targets.co2.innerText = Math.round(animeObj.co2).toLocaleString();
        if (targets.ch4) targets.ch4.innerText = Math.round(animeObj.ch4).toLocaleString();
        if (targets.n2o) targets.n2o.innerText = Math.round(animeObj.n2o).toLocaleString();
      }
    });

    return () => {
      tween.kill();
    };
  }, [emissions]);

  useGSAP(() => {
    // 1. Stagger top header elements
    gsap.fromTo(
      [".calc-tagline", ".calc-title", ".calc-desc"],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        }
      }
    );

    // 2. Stagger widget columns
    gsap.fromTo(
      [".calc-left-col", ".calc-right-col"],
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".calculator-widget",
          start: "top 75%",
        }
      }
    );
  }, { scope: containerRef });

  const resetInputs = () => {
    setCropArea(10);
    setFertilizer(500);
    setLivestock(50);
    setElectricity(1200);
    setNaturalGas(300);
    setCoal(100);
    setDistance(5000);
    setFuelType("petrol");
    setFlights(10);
  };

  const tabs = [
    { id: "ag", label: "Agriculture", icon: <Wheat size={18} />, color: "#16a34a" },
    { id: "en", label: "Energy", icon: <Flame size={18} />, color: "#b45309" },
    { id: "tr", label: "Transportation", icon: <Car size={18} />, color: "#0369a1" }
  ];

  return (
    <section id="calculator" ref={containerRef} className="section" style={{ background: "var(--color-background)" }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "var(--space-2xl)", maxWidth: "800px", margin: "0 auto var(--space-2xl)" }}>
          <span
            className="calc-tagline"
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--color-secondary)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              display: "block",
              marginBottom: "8px"
            }}
          >
            Interactive Tool
          </span>
          <h2
            className="calc-title"
            style={{
              fontSize: "clamp(26px, 4vw, 38px)",
              color: "var(--color-primary)",
              marginBottom: "16px"
            }}
          >
            Organizational Footprint Estimator
          </h2>
          <p className="calc-desc" style={{ color: "var(--color-muted-text)", fontSize: "16px", lineHeight: 1.6 }}>
            Select a domain, fill in your consumption metrics, and see your greenhouse gas outputs calculated in real-time.
          </p>
        </div>

        {/* Calculator Widget Container */}
        <div className="calculator-widget">
          {/* Form Side */}
          <div className="card shadow-left calc-left-col" style={{ padding: "var(--space-xl)", background: "#ffffff", boxSizing: "border-box" }}>
            {/* Tabs */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "var(--space-xl)", overflowX: "auto" }}>
              {tabs.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as "ag" | "en" | "tr")}
                    style={{
                      flex: 1,
                      minWidth: "120px",
                      padding: "12px 16px",
                      borderRadius: "12px",
                      border: "1px solid",
                      borderColor: isActive ? tab.color : "var(--color-border)",
                      background: isActive ? `${tab.color}10` : "transparent",
                      color: isActive ? tab.color : "var(--color-primary)",
                      fontWeight: 700,
                      fontSize: "14px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      transition: "all 150ms cubic-bezier(0.23, 1, 0.32, 1)",
                      boxSizing: "border-box"
                    }}
                    className="calc-tab-btn"
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Inputs Panel based on Tab */}
            <div style={{ minHeight: "260px" }}>
              {activeTab === "ag" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-primary)" }}>
                        Crop Area
                      </label>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-secondary)" }}>
                        {cropArea} Acres
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={cropArea}
                      onChange={(e) => setCropArea(Number(e.target.value))}
                      style={{ width: "100%", accentColor: "#16a34a" }}
                    />
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-primary)" }}>
                        Nitrogen Fertilizer
                      </label>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-secondary)" }}>
                        {fertilizer} kg/month
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      step="50"
                      value={fertilizer}
                      onChange={(e) => setFertilizer(Number(e.target.value))}
                      style={{ width: "100%", accentColor: "#16a34a" }}
                    />
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-primary)" }}>
                        Livestock (Cattle/Sheep)
                      </label>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-secondary)" }}>
                        {livestock} heads
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      step="5"
                      value={livestock}
                      onChange={(e) => setLivestock(Number(e.target.value))}
                      style={{ width: "100%", accentColor: "#16a34a" }}
                    />
                  </div>
                </div>
              )}

              {activeTab === "en" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-primary)" }}>
                        Electricity Consumption
                      </label>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-secondary)" }}>
                        {electricity} kWh/month
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      step="100"
                      value={electricity}
                      onChange={(e) => setElectricity(Number(e.target.value))}
                      style={{ width: "100%", accentColor: "#b45309" }}
                    />
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-primary)" }}>
                        Natural Gas
                      </label>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-secondary)" }}>
                        {naturalGas} m³/month
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      step="20"
                      value={naturalGas}
                      onChange={(e) => setNaturalGas(Number(e.target.value))}
                      style={{ width: "100%", accentColor: "#b45309" }}
                    />
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-primary)" }}>
                        Coal Consumption
                      </label>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-secondary)" }}>
                        {coal} kg/month
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="10"
                      value={coal}
                      onChange={(e) => setCoal(Number(e.target.value))}
                      style={{ width: "100%", accentColor: "#b45309" }}
                    />
                  </div>
                </div>
              )}

              {activeTab === "tr" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-primary)" }}>
                        Road Transport Distance
                      </label>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-secondary)" }}>
                        {distance} km/month
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="50000"
                      step="500"
                      value={distance}
                      onChange={(e) => setDistance(Number(e.target.value))}
                      style={{ width: "100%", accentColor: "#0369a1" }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-primary)", display: "block", marginBottom: "8px" }}>
                      Primary Vehicle Fuel Type
                    </label>
                    <select
                      value={fuelType}
                      onChange={(e) => setFuelType(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "12px",
                        borderRadius: "12px",
                        border: "1px solid var(--color-border)",
                        outline: "none",
                        fontSize: "14px",
                        fontWeight: 600,
                        background: "#fafafa"
                      }}
                    >
                      <option value="petrol">Petrol (Gasoline)</option>
                      <option value="diesel">Diesel</option>
                      <option value="cng">CNG (Compressed Natural Gas)</option>
                      <option value="electric">Electric (Grid Charging Baseline)</option>
                    </select>
                  </div>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <label style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-primary)" }}>
                        Business Flights
                      </label>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-secondary)" }}>
                        {flights} hours/month
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={flights}
                      onChange={(e) => setFlights(Number(e.target.value))}
                      style={{ width: "100%", accentColor: "#0369a1" }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Reset Button */}
            <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "var(--space-md)", marginTop: "24px", display: "flex", justifyContent: "flex-end" }}>
              <button
                onClick={resetInputs}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--color-muted-text)",
                  fontWeight: 600,
                  fontSize: "13px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "all 150ms ease"
                }}
                className="reset-btn"
              >
                <RefreshCw size={14} />
                Reset Values
              </button>
            </div>
          </div>

          {/* Results Side */}
          <div
            className="card results-card calc-right-col"
            style={{
              padding: "var(--space-xl)",
              background: "var(--color-card-dark)",
              color: "#ffffff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxSizing: "border-box"
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-lg)" }}>
                <h3 style={{ fontSize: "20px", fontFamily: "'Outfit', sans-serif", margin: 0 }}>Emissions Output</h3>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    padding: "4px 10px",
                    borderRadius: "9999px",
                    background: "rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.8)"
                  }}
                >
                  India GHG Protocol
                </span>
              </div>

              {/* Huge Footprint Number */}
              <div style={{ marginBottom: "var(--space-xl)" }}>
                <div style={{ fontSize: "14px", color: "#a7f3d0", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Total Footprint Baseline
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                  <span
                    style={{ fontSize: "clamp(36px, 6vw, 56px)", fontWeight: 800, fontFamily: "'Outfit', sans-serif", color: "#34d399" }}
                  >
                    <span ref={totalTonnesRef}>{(emissions.total / 1000).toFixed(2)}</span>
                  </span>
                  <span style={{ fontSize: "16px", color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>
                    tonnes CO₂e
                  </span>
                </div>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", marginTop: "4px", margin: 0 }}>
                  Equivalent to <span ref={totalKgRef}>{emissions.total.toLocaleString()}</span> kg CO₂e
                </p>
              </div>

              {/* Gas Breakdown Bars */}
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-md)" }}>
                {/* CO2 */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "6px" }}>
                    <span>Carbon Dioxide (CO₂)</span>
                    <span style={{ fontWeight: 600 }}><span ref={co2Ref}>{emissions.co2.toLocaleString()}</span> kg</span>
                  </div>
                  <div style={{ height: "6px", width: "100%", background: "rgba(255,255,255,0.1)", borderRadius: "3px", overflow: "hidden" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: emissions.total ? `${(emissions.co2 / emissions.total) * 100}%` : "0%" }}
                      transition={{ duration: 0.5 }}
                      style={{ height: "100%", background: "#34d399", borderRadius: "3px" }}
                    />
                  </div>
                </div>

                {/* CH4 */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "6px" }}>
                    <span>Methane (CH₄)</span>
                    <span style={{ fontWeight: 600 }}><span ref={ch4Ref}>{emissions.ch4.toLocaleString()}</span> kg</span>
                  </div>
                  <div style={{ height: "6px", width: "100%", background: "rgba(255,255,255,0.1)", borderRadius: "3px", overflow: "hidden" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: emissions.total ? `${(emissions.ch4 / emissions.total) * 100}%` : "0%" }}
                      transition={{ duration: 0.5 }}
                      style={{ height: "100%", background: "var(--color-mint)", borderRadius: "3px" }}
                    />
                  </div>
                </div>

                {/* N2O */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "6px" }}>
                    <span>Nitrous Oxide (N₂O)</span>
                    <span style={{ fontWeight: 600 }}><span ref={n2oRef}>{emissions.n2o.toLocaleString()}</span> kg</span>
                  </div>
                  <div style={{ height: "6px", width: "100%", background: "rgba(255,255,255,0.1)", borderRadius: "3px", overflow: "hidden" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: emissions.total ? `${(emissions.n2o / emissions.total) * 100}%` : "0%" }}
                      transition={{ duration: 0.5 }}
                      style={{ height: "100%", background: "#f87171", borderRadius: "3px" }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Compliance Info box */}
            <div
              style={{
                marginTop: "var(--space-xl)",
                padding: "12px 16px",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.08)",
                fontSize: "12px",
                lineHeight: 1.45,
                color: "rgba(255,255,255,0.7)",
                display: "flex",
                gap: "10px",
                boxSizing: "border-box"
              }}
            >
              <Info size={18} style={{ flexShrink: 0, marginTop: "1px" }} />
              <div>
                This baseline calculation conforms to the Greenhouse Gas Protocol Corporate Standard, matching SEBI&apos;s BRSR and CBAM compliance metrics.
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .calculator-widget {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-xl);
          max-width: 1000px;
          margin: 0 auto;
        }
        @media (min-width: 769px) {
          .calculator-widget {
            grid-template-columns: 1.15fr 0.85fr;
            gap: var(--space-2xl);
          }
        }
        .calc-tab-btn {
          transition: all 250ms cubic-bezier(0.23, 1, 0.32, 1) !important;
        }
        @media (hover: hover) and (pointer: fine) {
          .calc-tab-btn:hover {
            transform: translateY(-2px) !important;
            box-shadow: 0 4px 12px rgba(15,33,18,0.05) !important;
          }
        }
        .calc-tab-btn:active {
          transform: scale(0.97) !important;
        }
        .reset-btn {
          transition: color 200ms ease, opacity 200ms ease, transform 200ms ease !important;
        }
        .reset-btn:hover {
          color: var(--color-primary) !important;
          transform: translateY(-1px);
        }
        .reset-btn:active {
          transform: scale(0.97) !important;
        }
        .results-card {
          border-color: rgba(255,255,255,0.06) !important;
          box-shadow: 0 10px 40px rgba(6,78,59,0.15) !important;
        }
      `}</style>
    </section>
  );
}
