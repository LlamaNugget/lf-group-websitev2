/**
 * SINGLE SOURCE OF TRUTH FOR LOGISTIC FACILITATORS (LF)
 * -----------------------------------------------------
 * Edit this file to replace placeholder content with real company details.
 * You do NOT need to touch any HTML, CSS, or rendering component files.
 *
 * PHOTO PLACEHOLDERS:
 * Leave `image.src` as "" to show the styled architectural placeholder frame.
 * When real photos are ready, place them in `src/assets/` and set e.g.:
 *   src: "assets/freight-fleet.jpg"
 *
 * DEMO MODE:
 * Fields marked with `placeholder: true` display a subtle "PLACEHOLDER" tag
 * when Demo Mode is ON. Set `placeholder: false` as you finalize each section,
 * and set `meta.demoModeDefault = false` before launch.
 */

export const SITE_CONTENT = {
  meta: {
    siteTitle: "Logistic Facilitators (LF) | Integrated Logistics Holding Group",
    siteDescription:
      "Logistic Facilitators (LF) is a strategic holding company uniting specialist operating companies across freight, warehousing, customs compliance, and fleet advisory.",
    brandShort: "LF",
    brandFull: "Logistic Facilitators",
    brandLegal: "Logistic Facilitators (LF) Group Ltd.",
    demoModeDefault: true,
    demoBannerText:
      "Demo Template Preview — Placeholder copy and image slots are marked so you can swap in real details in src/data/siteContent.js."
  },

  navigation: [
    { id: "home", label: "Home", href: "#home" },
    { id: "structure", label: "Group & Structure", href: "#structure" },
    { id: "companies", label: "Companies", href: "#companies" },
    { id: "services", label: "Services", href: "#services" },
    { id: "governance", label: "Governance", href: "#governance" },
    { id: "contact", label: "Contact", href: "#contact" }
  ],

  hero: {
    eyebrow: "LOGISTIC FACILITATORS (LF) • HOLDING GROUP",
    headline: "One group. Every link in the supply chain.",
    subheadline:
      "Logistic Facilitators (LF) is the parent holding company coordinating specialist operating businesses across heavy haulage, bonded warehousing, customs clearance, and fleet advisory—giving enterprise clients one accountable partner.",
    subheadlinePlaceholder: true,
    primaryCta: { label: "Explore Group Companies", href: "#companies" },
    secondaryCta: { label: "Inspect Holding Structure", href: "#structure" },
    heroImage: {
      src: "",
      alt: "Logistic Facilitators (LF) flagship operations backdrop"
    },
    quickLinks: [
      {
        code: "01",
        title: "Group Architecture",
        description: "See how LF governs and connects its specialist subsidiaries.",
        href: "#structure"
      },
      {
        code: "02",
        title: "Operating Companies",
        description: "Inspect the 4 specialist entities sitting under LF.",
        href: "#companies"
      },
      {
        code: "03",
        title: "Service Explorer",
        description: "Search and filter every capability across the group.",
        href: "#services"
      }
    ]
  },

  groupOverview: {
    eyebrow: "ABOUT THE HOLDING COMPANY",
    heading: "Built to unify specialist logistics under one executive standard.",
    lead:
      "Instead of forcing commercial clients to coordinate four separate contractors, Logistic Facilitators (LF) governs independent operating companies that share capital, safety standards, and operational visibility.",
    leadPlaceholder: true,
    metrics: [
      {
        id: "companies",
        value: "4",
        label: "Operating Companies",
        note: "Specialist subsidiaries under one roof",
        placeholder: true
      },
      {
        id: "corridors",
        value: "14+",
        label: "Regional Corridors",
        note: "Active domestic & cross-border routes",
        placeholder: true
      },
      {
        id: "ontime",
        value: "98.6%",
        label: "Target SLA Reliability",
        note: "Group-wide on-time dispatch benchmark",
        placeholder: true
      },
      {
        id: "support",
        value: "24/7",
        label: "Control Desk Coverage",
        note: "Unified escalation & tracking oversight",
        placeholder: true
      }
    ],
    pillars: [
      {
        number: "01",
        title: "Single-Point Accountability",
        description:
          "Engage one specialist subsidiary or bundle multiple LF companies under a unified group service agreement with clear executive escalation.",
        placeholder: true
      },
      {
        number: "02",
        title: "Shared Governance & Safety",
        description:
          "Every company in the LF portfolio adheres to common compliance, fleet maintenance, insurance, and health-and-safety benchmarks.",
        placeholder: true
      },
      {
        number: "03",
        title: "End-to-End Corridor Synergy",
        description:
          "Cargo moves smoothly from border clearance to bonded storage to final-mile haulage without handoff blind spots or duplicate paperwork.",
        placeholder: true
      }
    ]
  },

  holdingStructure: {
    eyebrow: "GROUP ARCHITECTURE",
    heading: "How Logistic Facilitators (LF) connects its portfolio.",
    description:
      "Select the holding company or any operating subsidiary below to inspect its mandate, governance relationship, and core capabilities.",
    parent: {
      id: "lf-holding",
      code: "LF-HQ",
      name: "Logistic Facilitators (LF)",
      role: "Parent Holding Company",
      tagline: "Capital stewardship, group strategy, compliance oversight, and key-account coordination.",
      summary:
        "Logistic Facilitators (LF) sits above the operating subsidiaries to set corporate governance, align commercial partnerships, and enable seamless multi-company contracting for mining, industrial, retail, and infrastructure clients.",
      responsibilities: [
        "Group strategy, brand stewardship, and capital allocation",
        "Unified HSSE (Health, Safety, Security & Environment) standards",
        "Multi-subsidiary tender management and enterprise SLAs",
        "Centralized risk, insurance, and compliance governance"
      ],
      placeholder: true
    }
  },

  companies: [
    {
      id: "lf-freight",
      code: "LF-01",
      name: "LF Freight & Haulage",
      shortName: "Freight & Haulage",
      sector: "Heavy Transport & Linehaul",
      category: "Transport",
      tagline: "Dedicated long-haul, cross-border, and industrial cargo movement.",
      summary:
        "Operates commercial linehaul and project cargo fleets engineered for scheduled industrial supply, bulk commodities, and high-value containerized freight.",
      image: {
        src: "",
        alt: "LF Freight & Haulage fleet photograph",
        slotCode: "MEDIA-01",
        dimensions: "1200 × 750px",
        placeholderTitle: "Fleet & Linehaul Photo Placeholder",
        placeholderHint: "Add a real truck, convoy, or yard photo to src/assets/ and set image.src"
      },
      highlights: [
        "Cross-border & domestic linehaul",
        "GPS-tracked fleet with geofenced alerts",
        "Abnormal & project cargo escort planning"
      ],
      services: [
        {
          id: "srv-linehaul",
          name: "Cross-Border & Domestic Linehaul",
          category: "Transport",
          summary: "Scheduled full-truckload (FTL) and consolidated cargo movement across major commercial corridors.",
          deliverables: ["Dedicated & ad-hoc fleet capacity", "Live GPS milestone reporting", "Proof-of-delivery digital handoff"]
        },
        {
          id: "srv-project-cargo",
          name: "Industrial & Project Cargo",
          category: "Transport",
          summary: "Specialized flatbeds, lowbeds, and route-surveyed haulage for heavy plant, mining, and construction equipment.",
          deliverables: ["Route & bridge-clearance surveys", "Permit & escort coordination", "Site-ready offloading schedules"]
        },
        {
          id: "srv-contract-fleet",
          name: "Dedicated Contract Transport",
          category: "Transport",
          summary: "Ring-fenced vehicles and vetted drivers assigned exclusively to recurring enterprise supply routes.",
          deliverables: ["SLA-backed turnaround times", "Preventative fleet maintenance", "Monthly KPI performance reviews"]
        }
      ],
      targetSectors: ["Mining & Energy", "Manufacturing", "Construction", "Wholesale Distribution"],
      slaHighlight: "98.6% target on-time dispatch across contracted corridors",
      placeholder: true
    },
    {
      id: "lf-warehousing",
      code: "LF-02",
      name: "LF Warehousing & Distribution",
      shortName: "Warehousing & Storage",
      sector: "Fulfillment, Cross-Dock & Bonded Storage",
      category: "Storage",
      tagline: "Secure storage, inventory control, and rapid regional dispatch.",
      summary:
        "Provides structured ambient and bonded warehousing, high-accuracy inventory management, cross-docking, and regional distribution hub services.",
      image: {
        src: "",
        alt: "LF Warehousing & Distribution facility photograph",
        slotCode: "MEDIA-02",
        dimensions: "1200 × 750px",
        placeholderTitle: "Warehouse Facility Photo Placeholder",
        placeholderHint: "Add a real storage bay, racking, or loading dock photo to src/assets/"
      },
      highlights: [
        "Bonded & general cargo storage bays",
        "Barcode-verified stock & cycle counts",
        "Fast-turnaround cross-docking"
      ],
      services: [
        {
          id: "srv-bonded-storage",
          name: "Bonded & General Warehousing",
          category: "Storage",
          summary: "High-security palletized and bulk storage with 24/7 access control, CCTV, and fire suppression.",
          deliverables: ["Short- and long-term bay allocation", "24/7 perimeter & access monitoring", "Insurance-compliant handling"]
        },
        {
          id: "srv-cross-dock",
          name: "Cross-Docking & Consolidation",
          category: "Storage",
          summary: "Deconsolidation of inbound containers and rapid re-sorting for onward regional delivery.",
          deliverables: ["Same-day container destuffing", "Palletizing, shrink-wrap & labeling", "Multi-drop load staging"]
        },
        {
          id: "srv-inventory",
          name: "Inventory & Order Fulfillment",
          category: "Storage",
          summary: "Pick-and-pack fulfillment with batch/serial tracking and scheduled stock reconciliation reports.",
          deliverables: ["FIFO / FEFO stock rotation", "Weekly stock-on-hand visibility", "Returns & reverse-logistics intake"]
        }
      ],
      targetSectors: ["FMCG & Retail", "Industrial Spares", "Healthcare Supplies", "Import/Export"],
      slaHighlight: "99.4% target inventory count accuracy with 24-hour dock turnaround",
      placeholder: true
    },
    {
      id: "lf-customs",
      code: "LF-03",
      name: "LF Customs & Trade Compliance",
      shortName: "Customs & Clearing",
      sector: "Border Clearance & Regulatory Advisory",
      category: "Compliance",
      tagline: "Predictable border clearance, tariff accuracy, and transit documentation.",
      summary:
        "Handles import/export declarations, customs brokerage, transit bonds, and regulatory permits so cargo clears borders without avoidable demurrage.",
      image: {
        src: "",
        alt: "LF Customs & Trade Compliance port and border operations photograph",
        slotCode: "MEDIA-03",
        dimensions: "1200 × 750px",
        placeholderTitle: "Customs & Border Photo Placeholder",
        placeholderHint: "Add a real border post, container terminal, or clearing team photo"
      },
      highlights: [
        "Pre-arrival customs declaration filing",
        "HS tariff classification & duty audits",
        "Transit bond & permit facilitation"
      ],
      services: [
        {
          id: "srv-clearing",
          name: "Import & Export Customs Clearing",
          category: "Compliance",
          summary: "End-to-end customs entry preparation, valuation verification, and release coordination at ports and land borders.",
          deliverables: ["Pre-arrival document auditing", "Electronic declaration submission", "Border release & escort handoff"]
        },
        {
          id: "srv-tariff",
          name: "Tariff & Regulatory Advisory",
          category: "Compliance",
          summary: "Accurate HS code classification, duty rebate guidance, and compliance checks for restricted or specialized goods.",
          deliverables: ["HS code & duty structure reviews", "Import/export permit applications", "Audit-ready compliance files"]
        },
        {
          id: "srv-transit-bonds",
          name: "Transit Bond & Corridor Documentation",
          category: "Compliance",
          summary: "Bond execution and acquittal management for in-transit cargo moving across regional trade corridors.",
          deliverables: ["Transit bond issuance & tracking", "Timely bond acquittal follow-up", "Border-delay exception reporting"]
        }
      ],
      targetSectors: ["Cross-Border Traders", "Mining Procurement", "Agribusiness", "Industrial Importers"],
      slaHighlight: "Pre-clearance filing initiated 48 hours prior to border arrival",
      placeholder: true
    },
    {
      id: "lf-advisory",
      code: "LF-04",
      name: "LF Fleet & Supply Advisory",
      shortName: "Fleet & Advisory",
      sector: "Asset Leasing, Control Tower & Optimization",
      category: "Advisory",
      tagline: "Commercial fleet leasing, visibility systems, and supply chain design.",
      summary:
        "Supports enterprise operations with commercial vehicle leasing, route-cost modeling, fleet telematics oversight, and turnkey logistics setup.",
      image: {
        src: "",
        alt: "LF Fleet & Supply Advisory operations desk photograph",
        slotCode: "MEDIA-04",
        dimensions: "1200 × 750px",
        placeholderTitle: "Operations Desk Photo Placeholder",
        placeholderHint: "Add a real control room, office, or leased fleet photo to src/assets/"
      },
      highlights: [
        "Commercial fleet & light-utility leasing",
        "Control-tower tracking & KPI dashboards",
        "Supply chain cost & route audits"
      ],
      services: [
        {
          id: "srv-fleet-lease",
          name: "Commercial Fleet & Equipment Leasing",
          category: "Advisory",
          summary: "Flexible medium- and long-term commercial vehicle leasing bundled with maintenance and replacement cover.",
          deliverables: ["Scheduled servicing & compliance", "Telematics & driver-safety scoring", "Rapid backup vehicle cover"]
        },
        {
          id: "srv-control-tower",
          name: "4PL Control-Tower Coordination",
          category: "Advisory",
          summary: "Centralized dispatch oversight uniting LF subsidiaries and approved partner carriers into one status feed.",
          deliverables: ["Single executive status reporting", "Exception escalation protocols", "Carrier SLA benchmarking"]
        },
        {
          id: "srv-network-design",
          name: "Supply Chain & Route Optimization",
          category: "Advisory",
          summary: "Practical audits of transport spend, warehouse placement, and corridor bottlenecks to cut landed cost.",
          deliverables: ["Landed-cost breakdown modeling", "Corridor lead-time diagnostics", "Phased implementation roadmap"]
        }
      ],
      targetSectors: ["Enterprise Corporates", "NGOs & Development Projects", "Infrastructure Contractors", "Multi-Site Retailers"],
      slaHighlight: "Unified monthly executive reporting across all leased & managed assets",
      placeholder: true
    }
  ],

  governance: {
    eyebrow: "CREDIBILITY & LEADERSHIP",
    heading: "Structured for institutional trust.",
    description:
      "Replace these placeholder credentials and leadership profiles with your brother's actual company milestones, registrations, and executive team.",
    standards: [
      {
        code: "STD-01",
        title: "HSSE & Road Safety Protocol",
        detail: "Zero-incident culture with mandatory pre-trip inspections, fatigue management, and documented safety briefings.",
        placeholder: true
      },
      {
        code: "STD-02",
        title: "Compliance & Tax Good Standing",
        detail: "Structured corporate registration, statutory compliance, and transparent invoicing across all operating entities.",
        placeholder: true
      },
      {
        code: "STD-03",
        title: "Goods-in-Transit & Liability Cover",
        detail: "Layered commercial insurance frameworks aligned to cargo value and enterprise client procurement requirements.",
        placeholder: true
      },
      {
        code: "STD-04",
        title: "Digital Visibility & Audit Trails",
        detail: "Standardized waybills, digital proof-of-delivery records, and clear SLA scorecards for corporate partners.",
        placeholder: true
      }
    ],
    leadership: [
      {
        initials: "GM",
        name: "[Group Managing Director Name]",
        role: "Founder & Group Managing Director",
        bio: "Leads overall group vision, capital strategy, and strategic partnerships across all Logistic Facilitators (LF) subsidiaries.",
        placeholder: true
      },
      {
        initials: "CO",
        name: "[Head of Operations Name]",
        role: "Director of Group Operations",
        bio: "Oversees fleet readiness, corridor execution, warehousing standards, and unified SLA delivery across operating units.",
        placeholder: true
      },
      {
        initials: "FC",
        name: "[Finance & Compliance Lead]",
        role: "Head of Finance & Governance",
        bio: "Directs corporate governance, statutory compliance, risk management, and enterprise commercial contracting.",
        placeholder: true
      }
    ]
  },

  faqs: [
    {
      question: "How does working with a holding group like LF benefit our business?",
      answer:
        "You get the specialist focus of dedicated operating companies—for transport, storage, customs, or fleet—backed by the governance, accountability, and single-point coordination of Logistic Facilitators (LF).",
      placeholder: true
    },
    {
      question: "Can we contract just one subsidiary, or do we need a full group bundle?",
      answer:
        "Either works. Clients frequently start with a single subsidiary—such as customs clearing or dedicated haulage—and expand into integrated multi-company packages as their operations grow.",
      placeholder: true
    },
    {
      question: "How do I update this website once our real subsidiary names and services are finalized?",
      answer:
        "All text, company names, services, metrics, and contact details live inside a single file: src/data/siteContent.js. Update the values there, set placeholder: false, and push to GitHub—Vercel rebuilds automatically.",
      placeholder: false
    },
    {
      question: "Does this website store customer inquiry data in a database?",
      answer:
        "No. By design, this is a lightweight, front-end-only corporate showcase. The inquiry composer formats your message cleanly for your email client or clipboard with zero backend maintenance required.",
      placeholder: false
    }
  ],

  contact: {
    eyebrow: "GET IN TOUCH",
    heading: "Start a conversation with Logistic Facilitators (LF).",
    description:
      "Tell us which operating company or logistics requirement you're exploring. Because this demo is front-end only, submitting prepares a structured brief you can copy or launch directly in your email app.",
    details: [
      {
        label: "Group Head Office",
        value: "[Plot / Street Address, City, Country]",
        placeholder: true
      },
      {
        label: "General & Group Inquiries",
        value: "info@logisticfacilitators.example",
        href: "mailto:info@logisticfacilitators.example",
        placeholder: true
      },
      {
        label: "Commercial Desk",
        value: "+000 000 000 000",
        href: "tel:+000000000000",
        placeholder: true
      },
      {
        label: "Operating Hours",
        value: "Mon – Fri, 08:00 – 17:00 (24/7 Active Operations Desk)",
        placeholder: true
      }
    ],
    recipientEmail: "info@logisticfacilitators.example"
  },

  footer: {
    tagline:
      "Logistic Facilitators (LF) — Strategic holding group uniting specialist logistics, freight, warehousing, and trade compliance companies.",
    copyrightHolder: "Logistic Facilitators (LF)",
    placeholderNote: "Demo template with marked placeholder content. Edit src/data/siteContent.js to customize."
  }
};
