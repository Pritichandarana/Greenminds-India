import { ProcessTab } from "@/components/ServiceProcessTabs";

export const SERVICE_PROCESS_DATA: Record<string, { serviceName: string; tabs: ProcessTab[] }> = {
  "carbon-footprint-assessment": {
    serviceName: "Carbon Footprint Assessment",
    tabs: [
      {
        id: "boundary",
        label: "Boundary Definition",
        title: "Organizational & Operational Boundary Definition",
        description: "We map physical sites, operational control boundaries, and legal ownership parameters in accordance with ISO 14064-1 and GHG Protocol Standards.",
        cards: [
          { step: "01", title: "Consolidation Approach", description: "Select operational or financial control approaches tailored to corporate structure." },
          { step: "02", title: "Facility Mapping", description: "Identify manufacturing plants, offices, warehouses, and logistics hubs." },
          { step: "03", title: "Baseline Year Selection", description: "Establish representational historical baselines for emission tracking." }
        ]
      },
      {
        id: "scope12",
        label: "Scope 1 & 2 Accounting",
        title: "Direct & Energy Indirect Emissions Quantification",
        description: "Calculate direct emissions from boilers, furnaces, fleets, and process reactions alongside indirect emissions from purchased grid electricity and steam.",
        cards: [
          { step: "01", title: "Primary Fuel Audit", description: "Log diesel, natural gas, furnace oil, coal, and LPG consumption data." },
          { step: "02", title: "Grid Factor Application", description: "Apply location-based CEA grid emission factors and market-based PPA factors." },
          { step: "03", title: "Fugitive Gas Check", description: "Quantify HVAC refrigerant leakages and industrial process gas releases." }
        ]
      },
      {
        id: "scope3",
        label: "Scope 3 Value Chain",
        title: "Upstream & Downstream Scope 3 Footprint Mapping",
        description: "Audit all 15 Scope 3 categories, including purchased goods and services, capital equipment, upstream transportation, and product end-of-life disposal.",
        cards: [
          { step: "01", title: "Vendor Data Extraction", description: "Gather primary activity logs directly from key raw material suppliers." },
          { step: "02", title: "EEIO & LCA Modeling", description: "Use spend-based and hybrid LCA emission factors for unmonitored vendor tiers." },
          { step: "03", title: "Freight & Business Travel", description: "Track air travel, employee commuting, and inbound/outbound logistics nodes." }
        ]
      },
      {
        id: "inventory",
        label: "Emissions Inventory",
        title: "Audit-Ready Carbon Inventory & Factor Books",
        description: "Compile transparent calculation workbooks featuring traceable emission factors, conversion tables, and complete audit documentation.",
        cards: [
          { step: "01", title: "Factor Traceability", description: "Document IPCC, DEFRA, and India-specific GHG factor citations." },
          { step: "02", title: "Uncertainty Analysis", description: "Evaluate data confidence levels and parameter measurement error margins." },
          { step: "03", title: "Automated Worksheets", description: "Build dynamic Excel & software model templates for annual updates." }
        ]
      },
      {
        id: "iso14064",
        label: "ISO 14064 Verification",
        title: "Third-Party Verification & Assurance Support",
        description: "Prepare full verifier dossiers and provide on-site technical support during third-party audits by accredited certification bodies.",
        cards: [
          { step: "01", title: "Pre-Audit Healthcheck", description: "Identify documentation gaps and calculation inconsistencies prior to verification." },
          { step: "02", title: "Verifier Liaison", description: "Coordinate directly with accredited ISO 14064 auditor teams." },
          { step: "03", title: "Assurance Statement", description: "Secure Reasonable or Limited Assurance statements for stakeholder trust." }
        ]
      },
      {
        id: "roadmap",
        label: "Decarbonization Roadmap",
        title: "Target Setting & Science-Based Mitigation",
        description: "Formulate near-term science-based reduction targets and evaluate cost-effective energy efficiency and renewable procurement options.",
        cards: [
          { step: "01", title: "Abatement Prioritization", description: "Rank mitigation opportunities by capital cost and emissions reduction potential." },
          { step: "02", title: "Renewable PPA Modeling", description: "Structure solar/wind power purchase agreements and rooftop solar transitions." },
          { step: "03", title: "Target Tracking KPIs", description: "Establish quarterly carbon intensity KPIs for facility managers." }
        ]
      }
    ]
  },

  "esg-consulting": {
    serviceName: "ESG Consulting",
    tabs: [
      {
        id: "materiality",
        label: "Materiality Assessment",
        title: "Double Materiality & Stakeholder Priority Mapping",
        description: "Identify and prioritize financial and impact ESG topics material to your business, investors, customers, and regulatory authorities.",
        cards: [
          { step: "01", title: "Peer Benchmarking", description: "Analyze industry peers and global leaders to identify critical ESG topics." },
          { step: "02", title: "Stakeholder Surveys", description: "Engage executive leadership, buyers, employees, and local communities." },
          { step: "03", title: "Materiality Matrix", description: "Map high-impact ESG risks and opportunities onto a priority matrix." }
        ]
      },
      {
        id: "frameworks",
        label: "Framework Alignment",
        title: "GRI, SASB, TCFD & BRSR Core Alignment",
        description: "Structure your environmental, social, and governance disclosures according to globally recognized reporting frameworks.",
        cards: [
          { step: "01", title: "GRI Standard Mapping", description: "Align disclosures with Universal and Sector-specific GRI Standards." },
          { step: "02", title: "SASB Sector Metrics", description: "Report industry-specific financial material sustainability indicators." },
          { step: "03", title: "TCFD Climate Risk", description: "Evaluate physical and transition climate risks under IPCC warming scenarios." }
        ]
      },
      {
        id: "gap",
        label: "Gap Analysis",
        title: "Corporate Governance & Disclosure Gap Audit",
        description: "Assess existing corporate policies, data tracking systems, and governance codes against international standards.",
        cards: [
          { step: "01", title: "Policy Review", description: "Evaluate environmental, labor, human rights, and anti-corruption policies." },
          { step: "02", title: "Data Readiness", description: "Audit data collection workflows across EHS, HR, and procurement departments." },
          { step: "03", title: "Remediation Action Plan", description: "Provide prioritized recommendations to eliminate disclosure gaps." }
        ]
      },
      {
        id: "engagement",
        label: "Stakeholder Engagement",
        title: "Supplier & Employee ESG Capacity Building",
        description: "Drive internal culture change and engage value chain partners through targeted ESG training workshops and supplier codes.",
        cards: [
          { step: "01", title: "Leadership Briefings", description: "Conduct Board & C-suite briefings on ESG risks, regulations, and value." },
          { step: "02", title: "Supplier Code of Conduct", description: "Draft and rollout vendor ESG compliance codes for key suppliers." },
          { step: "03", title: "EHS Staff Training", description: "Train facility managers on carbon accounting and safety KPI reporting." }
        ]
      },
      {
        id: "ratings",
        label: "ESG Rating Optimization",
        title: "S&P DJSI, MSCI & CDP Rating Upgrades",
        description: "Optimize survey responses and evidence documentation to raise scores on major institutional ESG benchmarking platforms.",
        cards: [
          { step: "01", title: "CDP Climate Submission", description: "Draft comprehensive CDP responses to secure Leadership Level ratings." },
          { step: "02", title: "S&P CSA Optimization", description: "Compile evidence packages matching S&P Global Corporate Sustainability criteria." },
          { step: "03", title: "MSCI Data Verification", description: "Review and correct public data profiles evaluated by MSCI research analysts." }
        ]
      },
      {
        id: "roadmap",
        label: "Sustainability Roadmap",
        title: "5-Year Corporate ESG Strategy & Target Setting",
        description: "Translate materiality findings into actionable 5-year ESG roadmaps with clear governance ownership and budget allocations.",
        cards: [
          { step: "01", title: "KPI Target Definition", description: "Set quantitative targets for energy, water, safety, diversity, and ethics." },
          { step: "02", title: "Governance Committee", description: "Establish ESG Board Committee charters and executive incentive links." },
          { step: "03", title: "Annual Reporting Cycle", description: "Publish annual integrated sustainability reports for global stakeholders." }
        ]
      }
    ]
  },

  "cbam-advisory": {
    serviceName: "CBAM Advisory",
    tabs: [
      {
        id: "preaudit",
        label: "Pre-Audit Emissions Data",
        title: "Facility Installation Boundary & Process Mapping",
        description: "Determine CBAM scope for steel, aluminum, cement, fertilizer, and chemical goods exported to the European Union.",
        cards: [
          { step: "01", title: "CN Code Verification", description: "Match product Combined Nomenclature (CN) codes with EU CBAM Annex I lists." },
          { step: "02", title: "Installation Boundary", description: "Define production line boundaries for direct and indirect precursor processes." },
          { step: "03", title: "Precursor Fuel Audit", description: "Trace raw material precursor carbon intensities from upstream suppliers." }
        ]
      },
      {
        id: "installations",
        label: "Installation Mapping",
        title: "Direct & Precursor Embedded Carbon Calculation",
        description: "Compute actual embedded emissions per tonne of finished product using official EU CBAM calculation methodologies.",
        cards: [
          { step: "01", title: "Direct Process Emissions", description: "Calculate fuel combustion and chemical reaction emissions per production run." },
          { step: "02", title: "Indirect Electricity", description: "Apply grid emission factors and actual green PPA certificates to electricity." },
          { step: "03", title: "Specific Embedded Carbon", description: "Express emissions in tCO2e per metric tonne of exported CN product." }
        ]
      },
      {
        id: "calc",
        label: "Embedded Emissions Calc",
        title: "Default Factor vs Actual Emissions Audit",
        description: "Eliminate punitive EU default emission factors by establishing audited plant-level primary emissions data.",
        cards: [
          { step: "01", title: "Primary Data Collection", description: "Gather continuous emission monitoring and fuel weight meter records." },
          { step: "02", title: "Default Comparison", description: "Demonstrate cost savings of actual emissions vs high EU default penalties." },
          { step: "03", title: "Verification Worksheets", description: "Maintain transparent calculation sheets ready for EU accredited verifiers." }
        ]
      },
      {
        id: "xml",
        label: "XML Dossier Preparation",
        title: "EU CBAM Communication Template & XML Export",
        description: "Compile official EU CBAM installation communication spreadsheets and generate validated XML files for EU importers.",
        cards: [
          { step: "01", title: "Official Template Filing", description: "Populate quarterly EU CBAM communication Excel sheets accurately." },
          { step: "02", title: "XML File Generation", description: "Export validated XML structure required for EU Trader Portal upload." },
          { step: "03", title: "Importer Support", description: "Provide direct documentation packs to European buyer customs brokers." }
        ]
      },
      {
        id: "liaison",
        label: "EU Registry Liaison",
        title: "EU Customs & Authorised Declarant Coordination",
        description: "Liaise with European buyers and customs authorities to ensure smooth clearance at EU port terminals.",
        cards: [
          { step: "01", title: "Declarant Inquiry Resolution", description: "Answer technical queries raised by EU importer CBAM declarants." },
          { step: "02", title: "Customs Audit Trail", description: "Provide supporting utility bills and laboratory test certificates upon request." },
          { step: "03", title: "Quarterly Updates", description: "Update product emission profiles as plant efficiency projects complete." }
        ]
      },
      {
        id: "safeguards",
        label: "Customs Tariff Safeguards",
        title: "Decarbonization Upgrades to Reduce CBAM Tax",
        description: "Implement targeted plant energy efficiency and scrap utilization projects to lower CBAM certificate financial exposure.",
        cards: [
          { step: "01", title: "Fuel Switch Evaluation", description: "Evaluate biomass, natural gas, and green hydrogen furnace options." },
          { step: "02", title: "Scrap Ratio Optimization", description: "Increase recycled scrap content to lower specific carbon intensity." },
          { step: "03", title: "Tariff Exposure Shield", description: "Protect export profit margins ahead of 2026 definitive CBAM payments." }
        ]
      }
    ]
  },

  "brsr-reporting": {
    serviceName: "BRSR Reporting",
    tabs: [
      {
        id: "gap",
        label: "Gap Assessment",
        title: "SEBI BRSR Core & 9 NGRBC Principles Audit",
        description: "Evaluate corporate disclosure readiness across the 9 Principles of National Guidelines on Responsible Business Conduct (NGRBC).",
        cards: [
          { step: "01", title: "Essential Indicators", description: "Audit mandatory Essential Indicators across environmental and social KPIs." },
          { step: "02", title: "Leadership Indicators", description: "Identify voluntary Leadership Indicators to differentiate your report." },
          { step: "03", title: "BRSR Core Scope", description: "Assess readiness for SEBI mandated BRSR Core reasonable assurance parameters." }
        ]
      },
      {
        id: "doc",
        label: "Documentation Support",
        title: "Cross-Departmental Data Collection & Standardization",
        description: "Establish robust data workflows across HR, EHS, procurement, legal, and finance departments to gather primary proof files.",
        cards: [
          { step: "01", title: "Energy & Emissions", description: "Compile utility bills, fuel registers, and renewable energy certificates." },
          { step: "02", title: "Labor & Safety KPIs", description: "Document gender diversity, LTIFR safety rates, and employee training hours." },
          { step: "03", title: "CSR & Community Impact", description: "Structure project expenditure receipts and community impact studies." }
        ]
      },
      {
        id: "score",
        label: "Score Optimization",
        title: "SEBI Listing Protection & ESG Score Enhancement",
        description: "Format qualitative governance descriptions and quantitative disclosures to maximize ESG index scores and satisfy analysts.",
        cards: [
          { step: "01", title: "Principle 6 Deep Dive", description: "Structure environmental emissions, water intensity, and waste disclosures." },
          { step: "02", title: "Value Chain Tracing", description: "Map top supply chain vendors for BRSR Core value chain reporting." },
          { step: "03", title: "Investor Readiness", description: "Ensure disclosures address domestic mutual fund ESG criteria." }
        ]
      },
      {
        id: "materiality",
        label: "Materiality Assessment",
        title: "Business Model Sustainability & Risk Disclosure",
        description: "Document environmental and social risks affecting business continuity, financial performance, and capital allocation.",
        cards: [
          { step: "01", title: "Risk Identification", description: "Evaluate water scarcity, climate transition, and labor safety risks." },
          { step: "02", title: "Financial Impact", description: "Quantify financial implications of sustainability risks and opportunities." },
          { step: "03", title: "Mitigation Disclosure", description: "Describe operational controls implemented to manage identified risks." }
        ]
      },
      {
        id: "stakeholder",
        label: "Stakeholder Engagement",
        title: "Employee, Community & Investor Consultations",
        description: "Formally document engagement mechanisms with key stakeholder groups as required under NGRBC Principle 4.",
        cards: [
          { step: "01", title: "Grievance Redressal", description: "Audit whistleblowing, workplace safety, and consumer grievance channels." },
          { step: "02", title: "Community Development", description: "Engage local communities surrounding manufacturing plant sites." },
          { step: "03", title: "Investor Dialogues", description: "Incorporate ESG feedback from institutional shareholder meetings." }
        ]
      },
      {
        id: "assurance",
        label: "Assurance & Review",
        title: "BRSR Core Third-Party Assurance Facilitation",
        description: "Prepare evidence dossiers and manage audit queries during external assurance by certified audit agencies.",
        cards: [
          { step: "01", title: "Assurance Dossier", description: "Organize primary source files matching every BRSR Core data point." },
          { step: "02", title: "Auditor Liaison", description: "Facilitate site visits and data verification interviews with auditors." },
          { step: "03", title: "SEBI Portal Filing", description: "Format XBRL XML files for seamless upload on NSE & BSE portals." }
        ]
      }
    ]
  },

  "ecovadis-consulting": {
    serviceName: "EcoVadis Consulting",
    tabs: [
      {
        id: "gap",
        label: "Scorecard Gap Analysis",
        title: "Comprehensive EcoVadis Questionnaire & Scorecard Review",
        description: "Evaluate your company's existing policies, measures, and reporting against the 21 EcoVadis CSR criteria across 4 themes.",
        cards: [
          { step: "01", title: "4-Theme Audit", description: "Review Environment, Labor & Human Rights, Ethics, and Sustainable Procurement." },
          { step: "02", title: "Current Score Analysis", description: "Identify specific point losses on past scorecards and scorecard benchmark gaps." },
          { step: "03", title: "Priority Roadmap", description: "Highlight high-yield quick wins to raise ratings ahead of submission." }
        ]
      },
      {
        id: "policy",
        label: "Policy & Code Drafting",
        title: "Customized Corporate Policy & Management System Drafting",
        description: "Write tailored corporate policies, labor codes, and environmental handbooks that meet strict EcoVadis analyst criteria.",
        cards: [
          { step: "01", title: "Environmental Policy", description: "Draft formal policies covering energy, emissions, water, waste, and materials." },
          { step: "02", title: "Labor & Human Rights", description: "Formulate anti-harassment, non-discrimination, and health & safety manuals." },
          { step: "03", title: "Supplier Code of Conduct", description: "Establish formal sustainable procurement guidelines for vendor networks." }
        ]
      },
      {
        id: "evidence",
        label: "Evidence Documentation",
        title: "KPI Proof File Assembly & Document Translation",
        description: "Compile concrete proof files—including GPCB consents, EHS audit logs, training rosters, and energy bills—accepted by EcoVadis.",
        cards: [
          { step: "01", title: "Proof Verification", description: "Ensure supporting documents are dated within acceptable 8-year time limits." },
          { step: "02", title: "Language Translation", description: "Translate local Gujarati / Hindi regulatory papers into English with certification." },
          { step: "03", title: "Document Formatting", description: "Highlight key clauses within PDF uploads for rapid analyst verification." }
        ]
      },
      {
        id: "submission",
        label: "Assessment Submission",
        title: "Platform Data Entry & Questionnaire Optimization",
        description: "Manage the entire online submission process on the EcoVadis portal, ensuring precise answer mapping and document linking.",
        cards: [
          { step: "01", title: "Questionnaire Filing", description: "Select optimal responses aligned with company size and industry sector." },
          { step: "02", title: "Evidence Tagging", description: "Link specific pages of uploaded proof files to individual questionnaire items." },
          { step: "03", title: "Final Quality Audit", description: "Perform senior consultant review before pressing final portal submission." }
        ]
      },
      {
        id: "cap",
        label: "Corrective Action Plan",
        title: "EcoVadis CAP Management & Re-assessment Support",
        description: "Manage the post-scorecard Corrective Action Plan (CAP) on the platform to demonstrate continuous improvement to buyers.",
        cards: [
          { step: "01", title: "Buyer Visibility CAP", description: "Populate CAP response fields to satisfy global client procurement teams." },
          { step: "02", title: "Action Implementation", description: "Guide internal teams on implementing missing EHS and ethics controls." },
          { step: "03", title: "Annual Re-Assessment", description: "Prepare updated documentation for the next annual scorecard renewal." }
        ]
      },
      {
        id: "medal",
        label: "Medal Upgrade Strategy",
        title: "Targeted Roadmap for Gold & Platinum Medal Status",
        description: "Implement strategic initiatives in sustainable procurement and carbon management to push your score into Gold/Platinum percentiles.",
        cards: [
          { step: "01", title: "Procurement Deep Dive", description: "Rollout supplier ESG assessments to unlock high-weight procurement points." },
          { step: "02", title: "Carbon Module Add-on", description: "Complete the EcoVadis Carbon Action Module with audited GHG inventories." },
          { step: "03", title: "Commercial Positioning", description: "Leverage Gold medal status in international buyer vendor tenders." }
        ]
      }
    ]
  },

  "gpcb-compliance": {
    serviceName: "GPCB Compliance",
    tabs: [
      {
        id: "ctecton",
        label: "CTE / CTO Applications",
        title: "Consent to Establish & Consent to Operate Filings",
        description: "Prepare comprehensive engineering applications for GPCB CTE (Construction) and CTO (Operation/Renewal) clearances.",
        cards: [
          { step: "01", title: "Project Dossier Assembly", description: "Compile manufacturing flowcharts, raw material lists, and water balances." },
          { step: "02", title: "Consolidated Consents", description: "Apply for combined Water, Air, and Hazardous Waste CCA clearances." },
          { step: "03", title: "Capacity Expansion", description: "File CTE expansion dossiers for facility production increases." }
        ]
      },
      {
        id: "etpstp",
        label: "ETP / STP Engineering",
        title: "Wastewater Treatment Plant Design & Certification",
        description: "Design and certify Effluent Treatment Plants (ETP) and Sewage Treatment Plants (STP) matching GPCB discharge norms.",
        cards: [
          { step: "01", title: "Effluent Sampling", description: "Analyze COD, BOD, TDS, TSS, and heavy metal characteristics." },
          { step: "02", title: "Treatment Process Design", description: "Engineer primary, secondary biological, and tertiary ZLD treatment systems." },
          { step: "03", title: "Adequacy Certificates", description: "Issue Chartered Engineer ETP adequacy certificates for board filings." }
        ]
      },
      {
        id: "stack",
        label: "Stack Height Adequacy",
        title: "Air Pollution Control Equipment & Stack Design",
        description: "Calculate required chimney stack heights and design Air Pollution Control Devices (APCD) such as scrubbers, bagfilters, and ESPs.",
        cards: [
          { step: "01", title: "Stack Height Calculations", description: "Compute minimum stack heights based on boiler fuel type and capacity." },
          { step: "02", title: "APCD Design Verification", description: "Certify wet scrubber, cyclone, and bagfilter efficiency for flue gases." },
          { step: "03", title: "Ambient Air Monitoring", description: "Conduct stack emission and ambient air quality sampling audits." }
        ]
      },
      {
        id: "xgn",
        label: "XGN Portal Filings",
        title: "Gujarat XGN Online Portal Application Management",
        description: "Manage end-to-end filings, document uploads, and fee payments on GPCB's XGN (Extended Green Node) web portal.",
        cards: [
          { step: "01", title: "Online Form Filling", description: "Input raw material, product, fuel, and wastewater parameters on XGN." },
          { step: "02", title: "Document Uploads", description: "Upload land documents, plant layout plans, and lab test reports." },
          { step: "03", title: "Application Tracking", description: "Monitor application status across regional officer review stages." }
        ]
      },
      {
        id: "showcause",
        label: "Show-Cause Resolution",
        title: "Notice Compliance & Legal Representation Support",
        description: "Audit plant parameters and draft technical replies to resolve GPCB show-cause notices, closure orders, and bank guarantee queries.",
        cards: [
          { step: "01", title: "Site Inspection Audit", description: "Inspect plant facilities immediately following board notice issuance." },
          { step: "02", title: "Technical Reply Drafting", description: "Draft point-by-point compliance reports backed by lab analysis test data." },
          { step: "03", title: "Officer Hearing Liaison", description: "Represent client technical management during Regional Office hearings." }
        ]
      },
      {
        id: "audit",
        label: "Environmental Audit",
        title: "Annual Environmental Statement (Form V) & Audits",
        description: "Compile mandatory Form V Environmental Statements and manage Third-Party Environmental Audits under GPCB schemes.",
        cards: [
          { step: "01", title: "Form V Filing", description: "Calculate annual water, raw material, and pollution load metrics for Form V." },
          { step: "02", title: "Hazardous Waste Manifests", description: "Reconcile Form 10 hazardous waste manifests with TSDF disposal sites." },
          { step: "03", title: "Audit Scheme Support", description: "Coordinate Schedule I / Schedule II environmental auditor site inspections." }
        ]
      }
    ]
  },

  "iso-certifications": {
    serviceName: "ISO Certifications",
    tabs: [
      {
        id: "iso14001",
        label: "ISO 14001 EMS Systems",
        title: "Environmental Management System Implementation",
        description: "Build customized ISO 14001:2015 EMS systems to manage environmental aspects, legal compliance, and continuous operational improvement.",
        cards: [
          { step: "01", title: "Aspect-Impact Matrix", description: "Identify plant environmental aspects and evaluate significance impact scores." },
          { step: "02", title: "Legal Register", description: "Compile comprehensive registers of state and national environmental laws." },
          { step: "03", title: "Operational Controls", description: "Establish SOPs for chemical handling, waste storage, and emergency response." }
        ]
      },
      {
        id: "iso14064",
        label: "ISO 14064 Carbon Audit",
        title: "GHG Verification & Carbon Standard Compliance",
        description: "Prepare organizational greenhouse gas inventories matching ISO 14064-1 & ISO 14064-2 specification guidelines.",
        cards: [
          { step: "01", title: "Inventory Quantification", description: "Map direct, indirect, and value chain GHG sources across operations." },
          { step: "02", title: "GHG Management Plan", description: "Document data collection protocols and quality control management systems." },
          { step: "03", title: "Verification Readiness", description: "Prepare verification dossiers for accredited certification bodies." }
        ]
      },
      {
        id: "iso50001",
        label: "ISO 50001 Energy Mgmt",
        title: "Energy Management System Implementation",
        description: "Design ISO 50001:2018 EnMS systems to optimize energy performance, reduce utility bills, and track Baseline Energy Uses (SEUs).",
        cards: [
          { step: "01", title: "Significant Energy Uses", description: "Identify major energy-consuming equipment, boilers, pumps, and HVAC." },
          { step: "02", title: "Energy Performance EnPIs", description: "Establish EnPI baseline indicators per unit of production output." },
          { step: "03", title: "Energy Savings Plan", description: "Formulate capital payback plans for high-efficiency motor & VFD upgrades." }
        ]
      },
      {
        id: "preaudit",
        label: "Gap & Pre-Audit Checks",
        title: "Internal Audit & Management Review Preparation",
        description: "Conduct rigorous internal audits and executive Management Review Meetings (MRM) prior to external certification audits.",
        cards: [
          { step: "01", title: "Internal Audit Execution", description: "Perform clause-by-clause internal audits across all plant departments." },
          { step: "02", title: "Corrective Action Log", description: "Issue non-conformity reports (NCR) and verify corrective implementations." },
          { step: "03", title: "Management Review", description: "Structure executive MRM agendas and record formal management minutes." }
        ]
      },
      {
        id: "manuals",
        label: "Documentation Manuals",
        title: "System Manuals, SOPs & Audit Register Creation",
        description: "Develop clear, plant-specific ISO manuals, standard operating procedures, and monitoring registers tailored to your facility.",
        cards: [
          { step: "01", title: "Custom System Manual", description: "Draft ISO policy manuals reflecting actual plant operations." },
          { step: "02", title: "Departmental SOPs", description: "Create visual SOP flowcharts for shopfloor personnel." },
          { step: "03", title: "Calibration Registers", description: "Structure equipment calibration and monitoring record sheets." }
        ]
      },
      {
        id: "support",
        label: "Third-Party Audit Support",
        title: "Stage 1 & Stage 2 External Certification Audit Liaison",
        description: "Provide on-site consultant presence during Stage 1 and Stage 2 certification audits by bodies like TUV, BSI, SGS, and DNV.",
        cards: [
          { step: "01", title: "Stage 1 Review", description: "Assist client during preliminary documentation review by ISO auditors." },
          { step: "02", title: "Stage 2 Site Audit", description: "Guide auditors through shopfloor inspections and staff interviews." },
          { step: "03", title: "NC Resolution", description: "Draft audit response reports to close any identified non-conformities." }
        ]
      }
    ]
  },

  "net-zero-strategy": {
    serviceName: "Net Zero Strategy",
    tabs: [
      {
        id: "sbti",
        label: "SBTi Target Setting",
        title: "Science-Based Target Initiative (SBTi) Alignment",
        description: "Set near-term (2030) and long-term (2050) net-zero targets aligned with 1.5°C climate science and SBTi corporate criteria.",
        cards: [
          { step: "01", title: "Baseline Emission Lock", description: "Verify base year Scope 1, 2, and 3 emissions inventory accuracy." },
          { step: "02", title: "1.5°C Trajectory Modeling", description: "Calculate annual percentage reduction rates required for SBTi validation." },
          { step: "03", title: "SBTi Filing Dossier", description: "Prepare official target submission forms for SBTi technical review." }
        ]
      },
      {
        id: "hotspots",
        label: "Hotspot Identification",
        title: "Decarbonization Hotspot & Energy Audit",
        description: "Identify key emission hotspots across thermal heating, electrical power, chemical processing, and freight transport.",
        cards: [
          { step: "01", title: "Thermal Energy Audit", description: "Evaluate boiler efficiency, steam trap losses, and waste heat recovery." },
          { step: "02", title: "Scope 2 Grid Reliance", description: "Analyze facility electricity demand patterns and peak power loads." },
          { step: "03", title: "Material Footprint", description: "Pinpoint high-carbon raw material inputs in production processes." }
        ]
      },
      {
        id: "macc",
        label: "MACC Abatement Curve",
        title: "Marginal Abatement Cost Curve (MACC) Modeling",
        description: "Construct financial MACC models to evaluate cost per metric tonne of CO2 avoided across all decarbonization options.",
        cards: [
          { step: "01", title: "CapEx & OpEx Modeling", description: "Calculate capital investment and operating savings for each green project." },
          { step: "02", title: "Cost per Tonne Saved", description: "Rank projects from negative cost (cost-saving) to high-capital options." },
          { step: "03", title: "Phased Investment Plan", description: "Schedule project deployment over a 5 to 10 year capital budget timeline." }
        ]
      },
      {
        id: "renewable",
        label: "Renewable Transition",
        title: "Clean Energy Procurement & Solar PPA Structuring",
        description: "Transition facilities to 100% clean power through open-access solar/wind PPAs, captive rooftop solar, and green tariffs.",
        cards: [
          { step: "01", title: "Open Access Solar PPA", description: "Evaluate off-site Group Captive and Third-Party solar power agreements." },
          { step: "02", title: "Rooftop PV Design", description: "Assess roof load capacity and return-on-investment for rooftop solar installations." },
          { step: "03", title: "I-REC Certificates", description: "Source International Renewable Energy Certificates (I-RECs) for residual grid power." }
        ]
      },
      {
        id: "supplychain",
        label: "Supply Chain Decarbonization",
        title: "Scope 3 Supplier Engagement & Decarbonization",
        description: "Engage top tier suppliers to measure their carbon footprints and adopt clean energy practices, reducing Scope 3 intensity.",
        cards: [
          { step: "01", title: "Vendor Carbon Audits", description: "Distribute standardized carbon accounting tools to key suppliers." },
          { step: "02", title: "Decarbonization Toolkits", description: "Provide energy efficiency guidance and capacity building to vendor units." },
          { step: "03", title: "Procurement Preference", description: "Incorporate carbon intensity scores into corporate vendor procurement criteria." }
        ]
      },
      {
        id: "offsets",
        label: "Carbon Offsets Verification",
        title: "High-Integrity Carbon Credit Sourcing & Offsetting",
        description: "Source verified, high-integrity carbon removal credits (Verra, Gold Standard) to neutralize unavoidable residual emissions.",
        cards: [
          { step: "01", title: "Residual Emission Lock", description: "Determine net residual emissions after exhausting all technical reduction options." },
          { step: "02", title: "Credit Due Diligence", description: "Verify additionality, permanence, and co-benefits of registry projects." },
          { step: "03", title: "Net Zero Certification", description: "Retire verified carbon credits to achieve PAS 2060 / ISO 14068 Net Zero status." }
        ]
      }
    ]
  }
};
