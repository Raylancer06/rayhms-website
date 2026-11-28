"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

type EngineMode = "front" | "back";
type SandboxTab = "emr" | "bed" | "gst" | "queue" | "wa";
type WardFilter = "all" | "icu" | "pvt" | "gen";
type WaEvent = "rx" | "lab" | "bill";

interface RxItem {
  name: string;
  comp: string;
  dosage: string;
  timing: string;
}

interface BedItem {
  id: string;
  type: "icu" | "pvt" | "gen";
  status: "occupied" | "vacant";
}

const INITIAL_BEDS: BedItem[] = [
  { id: "ICU-01", type: "icu", status: "occupied" },
  { id: "ICU-02", type: "icu", status: "vacant" },
  { id: "ICU-03", type: "icu", status: "occupied" },
  { id: "ICU-04", type: "icu", status: "vacant" },
  { id: "PVT-101", type: "pvt", status: "occupied" },
  { id: "PVT-102", type: "pvt", status: "vacant" },
  { id: "PVT-103", type: "pvt", status: "occupied" },
  { id: "PVT-104", type: "pvt", status: "occupied" },
  { id: "GEN-01", type: "gen", status: "occupied" },
  { id: "GEN-02", type: "gen", status: "occupied" },
  { id: "GEN-03", type: "gen", status: "vacant" },
  { id: "GEN-04", type: "gen", status: "occupied" },
  { id: "GEN-05", type: "gen", status: "occupied" },
  { id: "GEN-06", type: "gen", status: "vacant" },
  { id: "GEN-07", type: "gen", status: "occupied" },
  { id: "GEN-08", type: "gen", status: "vacant" },
];

const FACILITY_ROLES = [
  {
    badge: "Doctors & Specialists",
    title: "10-Second e-Rx & Clinical EMR",
    desc: "Pre-loaded Indian drug catalog (Dolo, Pan-D, Augmentin), 1-click dosage schedules, vitals history, and instant WhatsApp PDF Rx.",
  },
  {
    badge: "Reception & Front Desk",
    title: "OPD Queue, Tokens & Voice TV",
    desc: "Manage walk-ins and online website bookings together with automated waiting room TV token display and voice announcements.",
  },
  {
    badge: "Pharmacy & Diagnostics",
    title: "FEFO Batch Stock & NABL Lab",
    desc: "Convert prescriptions to GST pharmacy bills in 1 click, track batch expiry, and dispatch QR-verified lab PDFs on WhatsApp.",
  },
  {
    badge: "Accounts, HR & Directors",
    title: "GST, Payroll (PF/ESI) & MIS",
    desc: "Dual-engine 0% clinical + 12% pharmacy GST, GSTR-1 export, doctor payouts, staff PF/ESI/PT/TDS payroll, and multi-branch MIS.",
  },
];

const MODULE_ICONS: Record<string, React.ReactNode> = {
  opd: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  ),
  ipd: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4v16" /><path d="M2 8h18a2 2 0 0 1 2 2v10" /><path d="M2 17h20" /><path d="M6 8v9" />
    </svg>
  ),
  gst: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
      <path d="M8 7h8" /><path d="M8 11h8" /><path d="M8 15h5" />
    </svg>
  ),
  pharma: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </svg>
  ),
  lab: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6" /><path d="M10 9h4" /><path d="M10 3v6l-4 9a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3l-4-9V3" />
    </svg>
  ),
  ot: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  tv: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="14" x="2" y="4" rx="2" /><path d="M8 21h8" /><path d="M12 18v3" />
    </svg>
  ),
  tpa: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" />
    </svg>
  ),
  hr: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  blood: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  mis: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" />
    </svg>
  ),
  abdm: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
    </svg>
  ),
};

const MODULES_CORE = [
  {
    icon: "opd",
    title: "OPD & 10-Second Rapid EMR",
    desc: "Fast prescription writing with preloaded Indian drug directory (Dolo 650, Pan-D, Augmentin), vitals tracking, and Hindi/English dosage timings.",
    tags: ["600+ Indian Rx", "Vitals Log", "WhatsApp Rx"],
  },
  {
    icon: "ipd",
    title: "IPD & Visual Bed Matrix",
    desc: "Color-coded occupancy across General, Semi-Private, ICU, CCU, and NICU wards with nursing station notes and unified final discharge billing.",
    tags: ["Live Census", "Bed Transfers", "Nursing Logs"],
  },
  {
    icon: "gst",
    title: "Dual-Engine Indian GST Billing",
    desc: "Separates Nil-rated clinical care (SAC 9993, 0%) from taxable retail pharmacy (HSN 3004, 12%) with April 1st sequential FY invoice numbers.",
    tags: ["SAC 9993 0%", "HSN 3004 12%", "GSTR-1 & Tally"],
  },
  {
    icon: "pharma",
    title: "Pharmacy & FEFO Batch Inventory",
    desc: "1-click conversion from OPD digital Rx to pharmacy POS bill with FEFO batch expiry alerts, supplier purchase orders, and reorder flags.",
    tags: ["Barcode POS", "FEFO Expiry", "Vendor POs"],
  },
  {
    icon: "lab",
    title: "Pathology & Radiology LIMS",
    desc: "NABL-style templates for CBC, LFT, KFT, and USG with automatic out-of-range highlights and direct WhatsApp PDF report delivery.",
    tags: ["NABL Reports", "QR Verified PDF", "Lab Queue"],
  },
  {
    icon: "ot",
    title: "Operation Theatre & Anaesthesia",
    desc: "OT table scheduling, surgeon & anaesthetist rosters, PAC clearance, intra-operative vitals charts, and digital surgical consent archives.",
    tags: ["OT Roster", "PAC Notes", "Consent Logs"],
  },
  {
    icon: "tv",
    title: "Lobby Queue TV & Voice Calling",
    desc: "Eliminates crowded corridors by turning any Smart TV into a live queue board with automated voice callouts for each consultation room.",
    tags: ["Smart TV Feed", "Voice Speech API", "Zero Hardware"],
  },
  {
    icon: "tpa",
    title: "TPA, Mediclaim & Ayushman (PM-JAY)",
    desc: "Cashless pre-authorization logging, patient co-pay split billing, corporate debtor ledgers, and NHA Ayushman Bharat package workflows.",
    tags: ["Pre-Auth Forms", "Co-Pay Split", "PM-JAY Ledger"],
  },
  {
    icon: "hr",
    title: "HR, Attendance & Statutory Payroll",
    desc: "Complete hospital ERP for staff attendance, shift rosters, and Indian statutory payroll compliant with PF, ESI, PT, and TDS deductions.",
    tags: ["PF & ESI", "PT & TDS", "Shift Rosters"],
  },
  {
    icon: "blood",
    title: "Blood Bank & Emergency Triage",
    desc: "ABO/Rh component stock matrix (PRBC, FFP, Platelets), Red/Yellow/Green emergency triage scoring, and ambulance trip logs.",
    tags: ["ABO/Rh Matrix", "Trauma Triage", "Ambulance"],
  },
  {
    icon: "mis",
    title: "Doctor Payouts & MIS Analytics",
    desc: "Automated surgeon & referral commission splits with monthly TDS settlement statements and real-time director MIS revenue dashboards.",
    tags: ["Surgeon Split", "Referral Payout", "Director MIS"],
  },
  {
    icon: "abdm",
    title: "ABDM / ABHA & Custom Website",
    desc: "14-digit ABHA creation (M1/M2/M3 ready) paired with your own custom-domain hospital website synced directly to reception.",
    tags: ["14-Digit ABHA", "yourhospital.com", "Online Booking"],
  },
];

const COMPARISON_ROWS = [
  ["Dual-Engine Indian GST (0% Exempt + 12% Retail)", "Manual / Spreadsheet work", "Flat % tax (Fails in India)", "Automatic line-item split + GSTR-1"],
  ["Public Hospital Website on Custom Domain", "Not included (Hire agency)", "Generic static template", "Branded website + Live OPD sync"],
  ["WhatsApp e-Prescription & Report Delivery", "None (Paper prints only)", "SMS / Paid add-on", "Official Meta WhatsApp Cloud API"],
  ["HR, Payroll (PF/ESI/PT/TDS) & Vendor POs", "Separate accounting tool", "Missing", "Built-in Hospital ERP + MIS"],
  ["Waiting Room TV Queue & Voice Calling", "Expensive separate hardware", "Static table", "Interactive Smart TV voice caller"],
  ["Per-Invoice Throttling / Wallet Locks", "No meters", "Prepaid wallet per bill", "Unlimited bills (Zero lockouts)"],
];

const FAQS = [
  {
    q: "Do I need to buy expensive servers or specialized hardware?",
    a: "Not at all. RayHMS runs securely on the cloud. Use any existing Windows PC, Mac, tablet, or mobile phone, and print on standard laser, inkjet, or 2-inch/3-inch ESC/POS thermal receipt printers.",
  },
  {
    q: "Will my hospital get its own website under our domain?",
    a: "Yes! Every package includes a custom domain (yourhospital.com) with a modern patient website displaying your doctors, departments, and online appointment requests synced directly to reception.",
  },
  {
    q: "Is the billing compliant with Indian GST and CA audits?",
    a: "Yes. Clinical consultations and beds under SAC 9993 are Nil-rated (0% GST Exempt), while retail pharmacy under HSN 3004 splits accurately into CGST/SGST or IGST with April 1st sequential FY invoice numbers and 1-click GSTR-1/Tally exports.",
  },
  {
    q: "How long does setup and staff training take?",
    a: "Your custom hospital website and RayHMS cloud workspace are configured and live within 24 to 48 hours, with remote staff onboarding for reception, doctors, pharmacy, and billing.",
  },
];

export default function HomePage() {
  const [engineMode, setEngineMode] = useState<EngineMode>("front");
  const [frontBooked, setFrontBooked] = useState(false);
  const [sandboxTab, setSandboxTab] = useState<SandboxTab>("emr");

  // Sandbox 1: e-Rx
  const [rxList, setRxList] = useState<RxItem[]>([
    { name: "Dolo 650 Tablet", comp: "Paracetamol 650mg", dosage: "1-0-1", timing: "Post Meal" },
  ]);
  const [customDrug, setCustomDrug] = useState("");
  const [customDose, setCustomDose] = useState("1-0-1");
  const [rxDispatched, setRxDispatched] = useState(false);

  // Sandbox 2: Bed Matrix
  const [beds, setBeds] = useState<BedItem[]>(INITIAL_BEDS);
  const [wardFilter, setWardFilter] = useState<WardFilter>("all");

  // Sandbox 3: GST Engine
  const [consultAmt, setConsultAmt] = useState(800);
  const [bedAmt, setBedAmt] = useState(1500);
  const [pharmaAmt, setPharmaAmt] = useState(600);
  const [gstRegion, setGstRegion] = useState<"intra" | "inter">("intra");

  // Sandbox 4: Queue TV
  const [tvClock, setTvClock] = useState("--:--:--");
  const [tvToken, setTvToken] = useState(24);

  // Sandbox 5: WhatsApp Bot
  const [waEvent, setWaEvent] = useState<WaEvent>("rx");

  // ROI Calculator
  const [roiPatients, setRoiPatients] = useState(50);
  const [roiFee, setRoiFee] = useState(700);
  const [roiBeds, setRoiBeds] = useState(20);

  // Pricing & FAQ
  const [isAnnual, setIsAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  // Modal & Form State
  const [modalOpen, setModalOpen] = useState(false);
  const [demoHosp, setDemoHosp] = useState("");
  const [demoName, setDemoName] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoPlan, setDemoPlan] = useState("Nursing Home Suite (₹29,999/yr)");
  const [demoNotes, setDemoNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{ name: string; hosp: string } | null>(null);

  // Dynamic Contact Settings & Floating WhatsApp
  const [waOpen, setWaOpen] = useState(false);
  const [waText, setWaText] = useState("Hi RayHMS team, I would like a live 1-on-1 demo.");
  const [waNumber, setWaNumber] = useState("918318270300");
  const [waDisplay, setWaDisplay] = useState("+91 83182 70300");
  const [salesEmail, setSalesEmail] = useState("sales@rayhms.com");
  const [scrollPct, setScrollPct] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("double-engine");

  useEffect(() => {
    const sections = ["double-engine", "all-modules", "interactive-suite", "comparison-matrix", "pricing", "compliance"];
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docH > 0 ? Math.min(100, Math.round((y / docH) * 100)) : 0);

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveNav(sections[i]);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".rh-reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          setWaNumber(d.settings.whatsappNumber || "918318270300");
          setWaDisplay(d.settings.whatsappDisplay || "+91 83182 70300");
          setSalesEmail(d.settings.salesEmail || "sales@rayhms.com");
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const updateClock = () => setTvClock(new Date().toLocaleTimeString("en-IN"));
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const openWhatsApp = (msg: string) => {
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  const openDemoModal = (planPrefill?: string) => {
    if (planPrefill) setDemoPlan(planPrefill);
    setSubmittedInfo(null);
    setModalOpen(true);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hospitalName: demoHosp,
          contactName: demoName,
          phone: demoPhone,
          email: demoEmail,
          plan: demoPlan,
          message: demoNotes,
        }),
      });
      setSubmittedInfo({ name: demoName, hosp: demoHosp });
      setDemoHosp("");
      setDemoName("");
      setDemoPhone("");
      setDemoEmail("");
      setDemoNotes("");
    } finally {
      setSubmitting(false);
    }
  };

  const playQueueVoiceCall = () => {
    const nextToken = tvToken + 1;
    setTvToken(nextToken);
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        [523.25, 659.25, 783.99].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.12);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.12 + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.12);
          osc.stop(ctx.currentTime + idx * 0.12 + 0.26);
        });
      }
    } catch {
      // Audio blocked by browser
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(`Token number ${nextToken}, please proceed to Room 102.`);
      utter.lang = "en-IN";
      utter.rate = 0.9;
      window.speechSynthesis.speak(utter);
    }
  };

  // Computed GST
  const exemptTotal = Math.max(0, consultAmt) + Math.max(0, bedAmt);
  const taxableTotal = Math.max(0, pharmaAmt);
  const gstTax = taxableTotal * 0.12;
  const grandGstBill = exemptTotal + taxableTotal + gstTax;

  // Computed Beds
  const occupiedCount = beds.filter((b) => b.status === "occupied").length;
  const vacantCount = beds.length - occupiedCount;
  const visibleBeds = wardFilter === "all" ? beds : beds.filter((b) => b.type === wardFilter);

  // Computed ROI
  const annualOpdRev = roiPatients * roiFee * 26 * 12;
  const annualBedRev = roiBeds * 1200 * 0.7 * 365;
  const annualSavings = Math.round((annualOpdRev + annualBedRev) * 0.035);
  const hoursSaved = Math.round(((roiPatients * 0.35 + roiBeds * 0.5) * 26 * 12) / 60);

  return (
    <>
      <div className="rh-scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />

      {/* Top Clinical Announcement Strip */}
      <div className="rh-topbar">
        <span className="rh-topbar-badge">2026 Indian HMS + ERP</span>
        <span>Dual-Engine Indian GST (SAC 9993 + HSN 3004), HR/Payroll (PF/ESI) &amp; Meta WhatsApp API live.</span>
        <a href="#interactive-suite">Try Live Interactive Sandboxes →</a>
      </div>

      {/* Native White Sticky Header — Seamless RayHMS Logo */}
      <header className={`rh-header ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="container rh-nav-wrap">
          <a href="#" className="rh-logo-link" aria-label="RayHMS Home">
            <Image src="/assets/rayhms-logo.png" alt="RayHMS Hospital Management System" width={165} height={44} priority />
          </a>

          <ul className="rh-nav">
            <li><a href="#double-engine" className={activeNav === "double-engine" ? "active" : ""} onClick={() => setActiveNav("double-engine")}>Double Engine</a></li>
            <li><a href="#all-modules" className={activeNav === "all-modules" ? "active" : ""} onClick={() => setActiveNav("all-modules")}>Modules</a></li>
            <li><a href="#interactive-suite" className={activeNav === "interactive-suite" ? "active" : ""} onClick={() => setActiveNav("interactive-suite")}>Live Sandboxes</a></li>
            <li><a href="#comparison-matrix" className={activeNav === "comparison-matrix" ? "active" : ""} onClick={() => setActiveNav("comparison-matrix")}>Why RayHMS</a></li>
            <li><a href="#pricing" className={activeNav === "pricing" ? "active" : ""} onClick={() => setActiveNav("pricing")}>Pricing</a></li>
            <li><a href="#compliance" className={activeNav === "compliance" ? "active" : ""} onClick={() => setActiveNav("compliance")}>FAQ</a></li>
          </ul>

          <div className="rh-nav-actions">
            <button
              type="button"
              onClick={() => openWhatsApp("Hello RayHMS team, I would like a live demo of the hospital system.")}
              className="rh-btn rh-btn-outline"
            >
              WhatsApp Desk
            </button>
            <button type="button" onClick={() => openDemoModal()} className="rh-btn rh-btn-primary">
              Book Free Demo
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="rh-hero">
          <div className="container">
            <div className="rh-hero-grid">
              <div>
                <div className="rh-eyebrow-pill">
                  <span className="rh-pulse-dot" /> All-in-One Indian Healthcare OS, ERP &amp; Branded Website
                </div>
                <h1>
                  The Smarter Way to Run Your{" "}
                  <span className="rh-grad-accent">Hospital, Clinic &amp; Pharmacy.</span>
                </h1>
                <p className="rh-hero-sub">
                  Manage OPD, IPD bed matrix, dual-engine Indian GST billing, pathology LIMS, and PF/ESI payroll in one unified cloud OS — while launching your hospital&apos;s own patient website (<strong style={{ color: "var(--rh-navy)" }}>yourhospital.com</strong>) in 48 hours.
                </p>

                <div className="rh-cta-row">
                  <button type="button" onClick={() => openDemoModal()} className="rh-btn rh-btn-primary rh-btn-lg">
                    Book a Live 1-on-1 Demo
                  </button>
                  <a href="#interactive-suite" className="rh-btn rh-btn-outline rh-btn-lg">
                    Launch Interactive Sandbox
                  </a>
                </div>
              </div>

              <div className="rh-hero-visual">
                <Image
                  src="/assets/hero-3d.jpg"
                  alt="RayHMS Cloud Hospital Operating System and Branded Hospital Website Platform"
                  width={680}
                  height={460}
                  className="rh-hero-img"
                  priority
                />
                <div className="rh-hero-kpi-bar">
                  <div>
                    <strong>SAC 9993 + HSN</strong>
                    <small>Dual Indian GST</small>
                  </div>
                  <div>
                    <strong>Meta API</strong>
                    <small>WhatsApp e-Rx PDF</small>
                  </div>
                  <div>
                    <strong>48 Hours</strong>
                    <small>Custom Domain Live</small>
                  </div>
                </div>
              </div>
            </div>

            {/* 6-Item Clinical Trust Strip */}
            <div className="rh-trust-grid">
              <div className="rh-trust-card">
                <strong>Dual Indian GST</strong>
                <span>SAC 9993 + HSN 3004</span>
              </div>
              <div className="rh-trust-card">
                <strong>Meta Cloud API</strong>
                <span>Auto e-Rx on WhatsApp</span>
              </div>
              <div className="rh-trust-card">
                <strong>Lobby Queue TV</strong>
                <span>Voice Token Calling</span>
              </div>
              <div className="rh-trust-card">
                <strong>Hospital ERP &amp; HR</strong>
                <span>PF / ESI / PT / TDS Payroll</span>
              </div>
              <div className="rh-trust-card">
                <strong>Thermal &amp; A4</strong>
                <span>2&quot;/3&quot; ESC/POS + Laser</span>
              </div>
              <div className="rh-trust-card">
                <strong>Zero Hardware</strong>
                <span>No Local Server Needed</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: BUILT FOR EVERY ROLE IN YOUR HOSPITAL */}
        <section className="rh-section">
          <div className="container">
            <div className="rh-sec-head rh-reveal">
              <span className="rh-eyebrow">Built for Every Role &amp; Department</span>
              <h2>One Unified System for Doctors, Nurses, Pharmacy &amp; Accounts</h2>
              <p>Role-based cloud access ensures every team member sees only what they need, across desktops, tablets, and phones.</p>
            </div>
            <div className="rh-grid-4">
              {FACILITY_ROLES.map((r, idx) => (
                <div key={r.badge} className={`rh-card rh-reveal rh-delay-${(idx % 4) + 1}`}>
                  <span className="rh-tag" style={{ marginBottom: 10, display: "inline-block" }}>{r.badge}</span>
                  <h3 style={{ fontSize: 17, marginBottom: 8 }}>{r.title}</h3>
                  <p style={{ fontSize: 13.5, color: "var(--rh-muted)", margin: 0 }}>{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION: THE DOUBLE ENGINE */}
        <section id="double-engine" className="rh-section rh-section-soft">
          <div className="container">
            <div className="rh-sec-head">
              <span className="rh-eyebrow">The Core Differentiator · Double Engine</span>
              <h2>
                &ldquo;Most software gives you a backend.{" "}
                <span className="rh-grad-accent">RayHMS gives you an entire Digital Hospital.</span>&rdquo;
              </h2>
              <p>
                Stop paying separate web agencies for your hospital website and software vendors for billing. RayHMS delivers both, synced in real time.
              </p>

              <div className="rh-tabs-bar">
                <button
                  type="button"
                  onClick={() => setEngineMode("front")}
                  className={`rh-tab-btn ${engineMode === "front" ? "active" : ""}`}
                >
                  Engine 1: Public Hospital Website
                </button>
                <button
                  type="button"
                  onClick={() => setEngineMode("back")}
                  className={`rh-tab-btn ${engineMode === "back" ? "active" : ""}`}
                >
                  Engine 2: Cloud Hospital OS
                </button>
              </div>
            </div>

            <div className="rh-shell rh-reveal">
              <div className="rh-shell-bar">
                <div className="rh-dots">
                  <span style={{ background: "#ef4444" }} />
                  <span style={{ background: "#f59e0b" }} />
                  <span style={{ background: "#10b981" }} />
                </div>
                <div className="rh-url-box font-mono">
                  {engineMode === "front"
                    ? "https://www.citycarehospital.com"
                    : "https://portal.citycarehospital.com/admin/dashboard"}
                </div>
                <span className="rh-tag">● SSL Active (Custom Domain)</span>
              </div>

              {engineMode === "front" ? (
                <div key="engine-front" className="rh-grid-2 rh-panel-anim">
                  <div>
                    <span className="rh-eyebrow">Engine 1 · Public Hospital Website</span>
                    <h3 style={{ fontSize: 25, marginBottom: 10 }}>
                      A Modern Patient Portal Under Your Own Domain
                    </h3>
                    <p style={{ color: "var(--rh-muted)", fontSize: 14.5 }}>
                      Patients visit your own domain, explore doctors, departments, and specialties, and book OPD slots online that appear immediately on your reception desk.
                    </p>
                    <ul className="rh-check-ul">
                      <li>✓ Custom domain (<strong>cityhospital.com</strong>) with SSL included</li>
                      <li>✓ Mobile-responsive doctor profiles &amp; department pages</li>
                      <li>✓ Direct online appointment booking synced to reception</li>
                    </ul>
                  </div>
                  <div className="rh-card" style={{ background: "var(--rh-surface)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                      <div>
                        <strong style={{ color: "var(--rh-navy)", display: "block" }}>City Care Multi-Specialty Hospital</strong>
                        <small style={{ color: "var(--rh-muted)" }}>Online OPD Appointment Desk</small>
                      </div>
                      <span className="rh-tag">Open Now</span>
                    </div>
                    <div className="rh-field">
                      <label>Select Department &amp; Doctor</label>
                      <select className="rh-input" defaultValue="Cardiology">
                        <option value="Cardiology">Cardiology (Dr. Rajesh Sharma, MD, DM)</option>
                        <option value="Medicine">General Medicine (Dr. Priya Nair, MBBS, DNB)</option>
                        <option value="Ortho">Orthopedics (Dr. Amit Verma, MS)</option>
                      </select>
                    </div>
                    <div className="rh-form-row" style={{ marginBottom: 14 }}>
                      <input type="text" readOnly value="Today (Walk-in Available)" className="rh-input" />
                      <input type="text" readOnly value="11:30 AM (Token #18)" className="rh-input font-mono" style={{ color: "var(--rh-blue)", fontWeight: 700 }} />
                    </div>
                    <button
                      type="button"
                      onClick={() => setFrontBooked(true)}
                      className="rh-btn rh-btn-primary rh-btn-full"
                    >
                      Simulate Online Patient Booking
                    </button>
                    {frontBooked && (
                      <p style={{ color: "#047857", fontSize: 12.5, textAlign: "center", marginTop: 10, marginBottom: 0, fontWeight: 600 }}>
                        ✓ Booking Confirmed! Token #18 generated &amp; pushed to Reception Desk.
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="rh-grid-2">
                  <div>
                    <span className="rh-eyebrow">Engine 2 · Hospital Operating System</span>
                    <h3 style={{ fontSize: 25, marginBottom: 10 }}>
                      Complete Clinical, Pharmacy, Billing &amp; ERP Control
                    </h3>
                    <p style={{ color: "var(--rh-muted)", fontSize: 14.5 }}>
                      Empower doctors, receptionists, nurses, lab technicians, and cashiers with one unified cloud system accessible from any desktop, tablet, or phone.
                    </p>
                    <ul className="rh-check-ul">
                      <li>✓ Visual IPD Bed Matrix across ICU, CCU, Private &amp; General wards</li>
                      <li>✓ 10-second e-Rx with 600+ pre-seeded Indian medicines</li>
                      <li>✓ Role-based access, PF/ESI payroll, vendor POs &amp; MIS reports</li>
                    </ul>
                  </div>
                  <div className="rh-card" style={{ padding: 12 }}>
                    <Image
                      src="/assets/abdm-cloud.jpg"
                      alt="RayHMS Cloud Hospital Operating System and ABDM Integration"
                      width={520}
                      height={320}
                      style={{ width: "100%", height: "auto", borderRadius: 12, display: "block" }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION: 50+ MODULES */}
        <section id="all-modules" className="rh-section">
          <div className="container">
            <div className="rh-sec-head">
              <span className="rh-eyebrow">50+ Integrated Healthcare &amp; ERP Modules</span>
              <h2>
                50+ Modules for Every Department. <span className="rh-grad-accent">Zero Fragmented Tools.</span>
              </h2>
              <p>
                RayHMS unifies 50+ clinical, diagnostic, pharmacy, Indian GST billing, and HR/ERP workflows in one cloud platform. Explore key highlights below or contact us for your specialty&apos;s full module walkthrough.
              </p>
            </div>

            <div className="rh-grid-3">
              {MODULES_CORE.map((m, idx) => (
                <article key={m.title} className={`rh-mod-card rh-reveal rh-delay-${(idx % 3) + 1}`}>
                  <div className="rh-mod-icon" aria-hidden="true">
                    {MODULE_ICONS[m.icon]}
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                  <div className="rh-tag-row">
                    {m.tags.map((t) => (
                      <span key={t} className="rh-tag">{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="rh-card rh-reveal" style={{ marginTop: 28, background: "var(--rh-surface)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 18 }}>
              <div style={{ maxWidth: 680 }}>
                <span className="rh-tag" style={{ marginBottom: 8, display: "inline-block" }}>50+ Modules &amp; Specialty Workflows</span>
                <h3 style={{ marginBottom: 4 }}>Need Dialysis, Cath Lab, IVF, Dental, or Multi-Branch Modules?</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--rh-muted)" }}>
                  Contact our onboarding team to explore all 50+ RayHMS modules and book a personalized 1-on-1 demo for your facility.
                </p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button type="button" onClick={() => openDemoModal()} className="rh-btn rh-btn-primary">
                  Contact &amp; Book Demo
                </button>
                <button type="button" onClick={() => openWhatsApp("Hi RayHMS team, please share the full 50+ modules list and book a demo.")} className="rh-btn rh-btn-wa">
                  WhatsApp for 50+ List
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: 5-TAB LIVE INTERACTIVE SANDBOX */}
        <section id="interactive-suite" className="rh-section rh-section-soft">
          <div className="container">
            <div className="rh-sec-head rh-sec-head-wide">
              <span className="rh-eyebrow">Hands-On Interactive Sandbox</span>
              <h2>Test the Core RayHMS Engines Live</h2>
              <p>Try the 10-second e-Rx builder, live IPD bed grid, dual GST split calculator, voice TV caller, and WhatsApp bot.</p>

              <div className="rh-tabs-bar">
                <button type="button" onClick={() => setSandboxTab("emr")} className={`rh-tab-btn ${sandboxTab === "emr" ? "active" : ""}`}>1. 10-Second e-Rx EMR</button>
                <button type="button" onClick={() => setSandboxTab("bed")} className={`rh-tab-btn ${sandboxTab === "bed" ? "active" : ""}`}>2. Live Bed Matrix</button>
                <button type="button" onClick={() => setSandboxTab("gst")} className={`rh-tab-btn ${sandboxTab === "gst" ? "active" : ""}`}>3. Dual Indian GST Engine</button>
                <button type="button" onClick={() => setSandboxTab("queue")} className={`rh-tab-btn ${sandboxTab === "queue" ? "active" : ""}`}>4. Waiting Room Voice TV</button>
                <button type="button" onClick={() => setSandboxTab("wa")} className={`rh-tab-btn ${sandboxTab === "wa" ? "active" : ""}`}>5. WhatsApp Delivery Bot</button>
              </div>
            </div>

            <div className="rh-shell rh-reveal">
              {/* TAB 1: EMR */}
              {sandboxTab === "emr" && (
                <div key="sb-emr" className="rh-panel-anim">
                  <div className="rh-shell-bar">
                    <div>
                      <span className="rh-eyebrow">Clinical Desk Experience</span>
                      <h3 style={{ margin: 0 }}>Doctor Prescription Console (Indian Drug Catalog)</h3>
                    </div>
                    <span className="rh-tag">EMR Fast-Write Mode</span>
                  </div>
                  <div className="rh-grid-2" style={{ alignItems: "start" }}>
                    <div style={{ display: "grid", gap: 14 }}>
                      <div className="rh-card" style={{ padding: 14, background: "var(--rh-surface)", display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                        <span>Patient: <strong>Anandita Verma (F/32)</strong></span>
                        <span className="font-mono" style={{ color: "var(--rh-blue)", fontWeight: 700 }}>UHID: CH-2026-9041</span>
                      </div>
                      <div className="rh-chip-row">
                        <button type="button" className="rh-chip-btn" onClick={() => setRxList([...rxList, { name: "Dolo 650 Tablet", comp: "Paracetamol 650mg", dosage: "1-0-1", timing: "Post Meal" }])}>+ Dolo 650 (1-0-1)</button>
                        <button type="button" className="rh-chip-btn" onClick={() => setRxList([...rxList, { name: "Pan-D Capsule", comp: "Pantoprazole 40mg + Domperidone", dosage: "1-0-0", timing: "Empty Stomach" }])}>+ Pan-D (1-0-0)</button>
                        <button type="button" className="rh-chip-btn" onClick={() => setRxList([...rxList, { name: "Augmentin 625 Duo", comp: "Amoxycillin 500mg + Clav 125mg", dosage: "1-0-1", timing: "After Food 5 Days" }])}>+ Augmentin 625</button>
                        <button type="button" className="rh-chip-btn" onClick={() => setRxList([...rxList, { name: "Azithral 500", comp: "Azithromycin 500mg", dosage: "1-0-0", timing: "Once Daily" }])}>+ Azithral 500</button>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: 8 }}>
                        <input
                          type="text"
                          className="rh-input"
                          placeholder="Custom Drug Name..."
                          value={customDrug}
                          onChange={(e) => setCustomDrug(e.target.value)}
                        />
                        <select className="rh-input font-mono" value={customDose} onChange={(e) => setCustomDose(e.target.value)}>
                          <option value="1-0-1">1-0-1</option>
                          <option value="1-0-0">1-0-0</option>
                          <option value="0-0-1">0-0-1</option>
                          <option value="1-1-1">1-1-1</option>
                        </select>
                        <button
                          type="button"
                          className="rh-btn rh-btn-primary"
                          onClick={() => {
                            if (!customDrug.trim()) return;
                            setRxList([...rxList, { name: customDrug.trim(), comp: "Oral formulation", dosage: customDose, timing: "As directed" }]);
                            setCustomDrug("");
                          }}
                        >
                          Add
                        </button>
                      </div>
                      <button
                        type="button"
                        className="rh-btn rh-btn-wa rh-btn-full"
                        onClick={() => setRxDispatched(true)}
                      >
                        Save Rx &amp; Send to Patient&apos;s WhatsApp
                      </button>
                      {rxDispatched && (
                        <div style={{ color: "#047857", fontSize: 13, textAlign: "center", fontWeight: 700 }}>
                          ✓ Prescription PDF generated &amp; dispatched via Meta WhatsApp Cloud API!
                        </div>
                      )}
                    </div>

                    <div className="rh-card" style={{ background: "var(--rh-surface-alt)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--rh-border)", paddingBottom: 10, marginBottom: 12 }}>
                        <div>
                          <strong style={{ color: "var(--rh-navy)", display: "block" }}>DR. V. K. AGGARWAL</strong>
                          <small style={{ color: "var(--rh-muted)" }}>MBBS, MD (Medicine) · Reg: MCI-48192</small>
                        </div>
                        <small className="font-mono" style={{ color: "var(--rh-blue)", fontWeight: 700 }}>Rx #2026-OPD-9812</small>
                      </div>
                      <div style={{ display: "grid", gap: 8 }}>
                        {rxList.map((item, idx) => (
                          <div key={`${item.name}-${idx}`} style={{ background: "#ffffff", border: "1px solid var(--rh-border)", padding: 10, borderRadius: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div>
                              <strong style={{ color: "var(--rh-navy)", fontSize: 13 }}>{idx + 1}. {item.name}</strong>
                              <div style={{ fontSize: 11.5, color: "var(--rh-muted)" }}>{item.comp} · {item.timing}</div>
                            </div>
                            <div style={{ textAlign: "right" }}>
                              <span className="rh-tag">{item.dosage}</span>
                              <button
                                type="button"
                                onClick={() => setRxList(rxList.filter((_, i) => i !== idx))}
                                style={{ display: "block", marginLeft: "auto", marginTop: 4, background: "none", border: 0, color: "#dc2626", fontSize: 11, fontWeight: 600, cursor: "pointer" }}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: BED MATRIX */}
              {sandboxTab === "bed" && (
                <div key="sb-bed" className="rh-panel-anim">
                  <div className="rh-shell-bar">
                    <div>
                      <span className="rh-eyebrow">Inpatient Census Control</span>
                      <h3 style={{ margin: 0 }}>Interactive Multi-Ward Bed Occupancy Matrix</h3>
                    </div>
                    <div className="font-mono" style={{ display: "flex", gap: 14, fontSize: 13 }}>
                      <span style={{ color: "#b91c1c", fontWeight: 700 }}>Occupied: {occupiedCount}</span>
                      <span style={{ color: "#047857", fontWeight: 700 }}>Vacant: {vacantCount}</span>
                    </div>
                  </div>
                  <div className="rh-tabs-bar" style={{ marginTop: 0, marginBottom: 18 }}>
                    {(["all", "icu", "pvt", "gen"] as WardFilter[]).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setWardFilter(f)}
                        className={`rh-tab-btn ${wardFilter === f ? "active" : ""}`}
                      >
                        {f === "all" ? "All Wards (16)" : f === "icu" ? "ICU (4)" : f === "pvt" ? "Private (4)" : "General (8)"}
                      </button>
                    ))}
                  </div>
                  <div className="rh-bed-grid-16">
                    {visibleBeds.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() =>
                          setBeds(
                            beds.map((item) =>
                              item.id === b.id
                                ? { ...item, status: item.status === "occupied" ? "vacant" : "occupied" }
                                : item
                            )
                          )
                        }
                        className={`rh-bed-tile ${b.status === "occupied" ? "rh-bed-occ" : "rh-bed-vac"}`}
                      >
                        <strong style={{ display: "block", fontSize: 12 }}>{b.id}</strong>
                        <small style={{ fontSize: 10, textTransform: "uppercase", fontWeight: 700 }}>{b.status}</small>
                      </button>
                    ))}
                  </div>
                  <p style={{ fontSize: 12.5, color: "var(--rh-muted)", marginTop: 14, marginBottom: 0 }}>
                    Click any bed tile to toggle admission/discharge status and sync room charges to the IPD bill.
                  </p>
                </div>
              )}

              {/* TAB 3: DUAL GST */}
              {sandboxTab === "gst" && (
                <div key="sb-gst" className="rh-panel-anim">
                  <div className="rh-shell-bar">
                    <div>
                      <span className="rh-eyebrow">Section 31 &amp; Rule 46 Compliant</span>
                      <h3 style={{ margin: 0 }}>Dual-Engine Split Billing (0% Clinical vs. 12% Pharmacy)</h3>
                    </div>
                    <span className="rh-tag">FY 2026-27 · HOSP/26-27/00481</span>
                  </div>
                  <div className="rh-grid-2" style={{ alignItems: "start" }}>
                    <div style={{ display: "grid", gap: 10 }}>
                      <div className="rh-field">
                        <label>Clinical Consultation (SAC 9993 · 0% Exempt) — ₹</label>
                        <input type="number" min={0} className="rh-input font-mono" value={consultAmt} onChange={(e) => setConsultAmt(Number(e.target.value))} />
                      </div>
                      <div className="rh-field">
                        <label>IPD Bed &amp; Nursing (SAC 999312 · 0% Exempt) — ₹</label>
                        <input type="number" min={0} className="rh-input font-mono" value={bedAmt} onChange={(e) => setBedAmt(Number(e.target.value))} />
                      </div>
                      <div className="rh-field">
                        <label>Pharmacy / Consumables (HSN 3004 · 12% GST) — ₹</label>
                        <input type="number" min={0} className="rh-input font-mono" value={pharmaAmt} onChange={(e) => setPharmaAmt(Number(e.target.value))} />
                      </div>
                      <div className="rh-field">
                        <label>Supply Region</label>
                        <select className="rh-input" value={gstRegion} onChange={(e) => setGstRegion(e.target.value as "intra" | "inter")}>
                          <option value="intra">Intra-State Supply (CGST 6% + SGST 6%)</option>
                          <option value="inter">Inter-State Supply (IGST 12%)</option>
                        </select>
                      </div>
                    </div>

                    <div className="rh-card font-mono" style={{ background: "var(--rh-surface-alt)", display: "grid", gap: 10, fontSize: 13 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px dashed var(--rh-border-strong)", paddingBottom: 10 }}>
                        <strong style={{ color: "var(--rh-navy)" }}>Live Tax Invoice Breakdown</strong>
                        <span style={{ color: "var(--rh-muted)" }}>GSTIN: 09AAACH2341M1Z5</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ color: "var(--rh-muted)" }}>Exempt Clinical Care (0% GST):</span>
                        <span style={{ color: "var(--rh-navy)", fontWeight: 700 }}>₹{exemptTotal.toFixed(2)}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ color: "var(--rh-muted)" }}>Taxable Pharmacy (HSN 3004):</span>
                        <span style={{ color: "var(--rh-navy)", fontWeight: 700 }}>₹{taxableTotal.toFixed(2)}</span>
                      </div>
                      {gstRegion === "intra" ? (
                        <>
                          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--rh-teal)", fontWeight: 600 }}>
                            <span>CGST @ 6%:</span><span>₹{(gstTax / 2).toFixed(2)}</span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--rh-teal)", fontWeight: 600 }}>
                            <span>SGST @ 6%:</span><span>₹{(gstTax / 2).toFixed(2)}</span>
                          </div>
                        </>
                      ) : (
                        <div style={{ display: "flex", justifyContent: "space-between", color: "var(--rh-teal)", fontWeight: 600 }}>
                          <span>IGST @ 12%:</span><span>₹{gstTax.toFixed(2)}</span>
                        </div>
                      )}
                      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid var(--rh-navy)", paddingTop: 12, fontSize: 16, fontWeight: 800 }}>
                        <span style={{ color: "var(--rh-navy)" }}>Net Payable:</span>
                        <span style={{ color: "var(--rh-blue)" }}>₹{grandGstBill.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: WAITING ROOM VOICE TV */}
              {sandboxTab === "queue" && (
                <div key="sb-queue" className="rh-panel-anim">
                  <div className="rh-shell-bar">
                    <div>
                      <span className="rh-eyebrow">Front-Lobby Atmosphere</span>
                      <h3 style={{ margin: 0 }}>Waiting Lounge TV Display &amp; Voice Synthesizer</h3>
                    </div>
                    <button type="button" onClick={playQueueVoiceCall} className="rh-btn rh-btn-primary">
                      Call Next Patient (Test Audio Voice)
                    </button>
                  </div>
                  <div className="rh-tv-shell">
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, paddingBottom: 10, borderBottom: "1px solid rgba(255,255,255,0.14)" }}>
                      <strong style={{ color: "#e2e8f0", fontSize: 12.5 }}>● OPD CONSULTATION QUEUE DISPLAY</strong>
                      <span className="font-mono" style={{ color: "#5eead4", fontWeight: 700 }}>{tvClock}</span>
                    </div>
                    <div className="rh-tv-grid">
                      <div className="rh-tv-active">
                        <div>
                          <small style={{ color: "#34d399", fontWeight: 700 }}>NOW CONSULTING</small>
                          <div className="rh-tv-token">Token #{tvToken}</div>
                          <div style={{ color: "#e2e8f0", fontSize: 13 }}>Dr. V. K. Aggarwal — Cardiology</div>
                        </div>
                        <div className="rh-tv-room">Room 102</div>
                      </div>
                      <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 14, padding: 18, display: "grid", gap: 8 }}>
                        <strong style={{ color: "#94a3b8", fontSize: 11.5 }}>UP NEXT IN QUEUE</strong>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span>Token #{tvToken + 1}</span><span style={{ color: "#5eead4" }}>Room 104</span></div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span>Token #{tvToken + 2}</span><span style={{ color: "#5eead4" }}>Room 102</span></div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span>Token #{tvToken + 3}</span><span style={{ color: "#5eead4" }}>Room 101</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: WHATSAPP BOT */}
              {sandboxTab === "wa" && (
                <div key="sb-wa" className="rh-panel-anim">
                  <div className="rh-shell-bar">
                    <div>
                      <span className="rh-eyebrow">Meta Cloud API Automation</span>
                      <h3 style={{ margin: 0 }}>Automated WhatsApp Document &amp; Appointment Delivery</h3>
                    </div>
                    <span className="rh-tag">Official Meta Cloud API</span>
                  </div>
                  <div className="rh-grid-2">
                    <div style={{ display: "grid", gap: 14 }}>
                      <p style={{ color: "var(--rh-muted)", margin: 0 }}>
                        RayHMS automatically generates digitally signed PDFs and delivers prescriptions, lab reports, and GST invoices directly to the patient&apos;s WhatsApp.
                      </p>
                      <div className="rh-chip-row">
                        <button type="button" className="rh-chip-btn" onClick={() => setWaEvent("rx")}>📄 Send e-Prescription</button>
                        <button type="button" className="rh-chip-btn" onClick={() => setWaEvent("lab")}>🧪 Send Lab Report PDF</button>
                        <button type="button" className="rh-chip-btn" onClick={() => setWaEvent("bill")}>🧾 Send GST Tax Invoice</button>
                      </div>
                    </div>
                    <div className="rh-wa-phone">
                      <div className="rh-wa-phone-head">
                        <div style={{ width: 34, height: 34, borderRadius: "50%", background: "#0d9488", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>CH</div>
                        <div>
                          <strong style={{ display: "block", fontSize: 13, color: "#fff" }}>City Care Hospital ✓</strong>
                          <small style={{ fontSize: 11, color: "#d1fae5" }}>Official Patient Helpdesk</small>
                        </div>
                      </div>
                      <div className="rh-wa-phone-body">
                        <div className="rh-wa-bubble">
                          {waEvent === "rx" && "Dear Ramesh Gupta, your OPD e-Prescription from Dr. V. K. Aggarwal has been finalized."}
                          {waEvent === "lab" && "Dear Ramesh Gupta, your verified NABL Pathology Lab report (CBC + LFT) is ready."}
                          {waEvent === "bill" && "Dear Ramesh Gupta, thank you for your payment. Attached is your GST Tax Invoice."}
                          <div style={{ marginTop: 10, background: "rgba(0,0,0,0.06)", padding: 8, borderRadius: 8, fontSize: 11.5, fontWeight: 600 }}>
                            📎 {waEvent === "rx" ? "Prescription_UHID_10482.pdf" : waEvent === "lab" ? "Lab_Report_NABL_4821.pdf" : "Tax_Invoice_HOSP_26_27.pdf"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION: COMPARISON MATRIX */}
        <section id="comparison-matrix" className="rh-section">
          <div className="container">
            <div className="rh-sec-head">
              <span className="rh-eyebrow">Why Hospitals Switch to RayHMS</span>
              <h2>RayHMS vs. Legacy Software &amp; Generic Scripts</h2>
              <p>Everything you need for Indian clinical compliance, ERP, and online patient growth in one place.</p>
            </div>
            <div className="rh-table-wrap rh-reveal">
              <table className="rh-table">
                <thead>
                  <tr>
                    <th>Features &amp; Capabilities</th>
                    <th>Legacy Offline Software</th>
                    <th>Generic Global Scripts</th>
                    <th className="rh-col-ray">RayHMS Turnkey Suite</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row[0]}>
                      <td style={{ color: "var(--rh-navy)", fontWeight: 700 }}>{row[0]}</td>
                      <td style={{ color: "#b91c1c" }}>{row[1]}</td>
                      <td style={{ color: "#b45309" }}>{row[2]}</td>
                      <td className="rh-col-ray">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION: INTERACTIVE ROI CALCULATOR */}
        <section id="roi-calc" className="rh-section rh-section-soft">
          <div className="container">
            <div className="rh-sec-head">
              <span className="rh-eyebrow">Tangible Impact</span>
              <h2>Calculate Your Hospital&apos;s Annual ROI</h2>
              <p>Estimate unbilled pharmacy leakage recovered and staff hours saved each year.</p>
            </div>
            <div className="rh-shell rh-grid-2 rh-reveal">
              <div style={{ display: "grid", gap: 18 }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, marginBottom: 6 }}>
                    <span>Average Daily OPD Footfall</span>
                    <strong className="font-mono" style={{ color: "var(--rh-blue)" }}>{roiPatients} Patients / day</strong>
                  </div>
                  <input type="range" min={10} max={300} step={5} value={roiPatients} onChange={(e) => setRoiPatients(Number(e.target.value))} style={{ width: "100%" }} />
                </div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, marginBottom: 6 }}>
                    <span>Average Consultation / Procedure Fee</span>
                    <strong className="font-mono" style={{ color: "var(--rh-blue)" }}>₹{roiFee}</strong>
                  </div>
                  <input type="range" min={200} max={3000} step={50} value={roiFee} onChange={(e) => setRoiFee(Number(e.target.value))} style={{ width: "100%" }} />
                </div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, marginBottom: 6 }}>
                    <span>Total Inpatient Beds</span>
                    <strong className="font-mono" style={{ color: "var(--rh-blue)" }}>{roiBeds} Beds</strong>
                  </div>
                  <input type="range" min={0} max={150} step={5} value={roiBeds} onChange={(e) => setRoiBeds(Number(e.target.value))} style={{ width: "100%" }} />
                </div>
              </div>
              <div className="rh-card" style={{ background: "var(--rh-navy)", color: "#fff", textAlign: "center" }}>
                <span className="rh-tag">Estimated Annual Value</span>
                <div style={{ fontSize: 40, fontWeight: 900, color: "#5eead4", margin: "10px 0 4px" }}>
                  ₹{annualSavings.toLocaleString("en-IN")}
                </div>
                <p style={{ fontSize: 13, color: "#cbd5e1", marginBottom: 18 }}>
                  Saved from unbilled pharmacy &amp; manual paperwork
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, borderTop: "1px solid rgba(255,255,255,0.14)", paddingTop: 14, marginBottom: 18 }}>
                  <div>
                    <strong style={{ display: "block", fontSize: 18 }}>{hoursSaved} Hrs</strong>
                    <small style={{ color: "#cbd5e1" }}>Desk hours saved/yr</small>
                  </div>
                  <div>
                    <strong style={{ display: "block", fontSize: 18 }}>16 Days</strong>
                    <small style={{ color: "#cbd5e1" }}>Payback window</small>
                  </div>
                </div>
                <button type="button" onClick={() => openDemoModal()} className="rh-btn rh-btn-primary rh-btn-full">
                  Capture These Savings Now
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: TRANSPARENT PRICING */}
        <section id="pricing" className="rh-section">
          <div className="container">
            <div className="rh-sec-head">
              <span className="rh-eyebrow">Transparent, Predictable Pricing</span>
              <h2>Unlimited Hospital Operations. Zero Hidden Meters.</h2>
              <p>No per-bill meters, no invoice limits, and no unexpected desk lockouts.</p>
              <div className="rh-tabs-bar">
                <button type="button" onClick={() => setIsAnnual(true)} className={`rh-tab-btn ${isAnnual ? "active" : ""}`}>
                  Annual Billing (2 Months Free)
                </button>
                <button type="button" onClick={() => setIsAnnual(false)} className={`rh-tab-btn ${!isAnnual ? "active" : ""}`}>
                  Monthly Billing
                </button>
              </div>
            </div>

            <div className="rh-grid-3">
              <div className="rh-price-card">
                <div>
                  <span className="rh-tag">Solo / Polyclinic</span>
                  <h3 style={{ marginTop: 12 }}>Clinic &amp; OPD Suite</h3>
                  <p style={{ fontSize: 13.5, color: "var(--rh-muted)" }}>Best for solo practitioners, polyclinics, and diagnostic centers.</p>
                  <div style={{ margin: "18px 0" }}>
                    <strong style={{ fontSize: 34, color: "var(--rh-navy)" }}>{isAnnual ? "₹14,999" : "₹1,499"}</strong>
                    <span style={{ color: "var(--rh-muted)", fontSize: 13.5 }}>{isAnnual ? " / year" : " / month"}</span>
                  </div>
                  <ul className="rh-check-ul">
                    <li>✓ Branded Doctor Website on Custom Domain</li>
                    <li>✓ Unlimited OPD Billing &amp; Records</li>
                    <li>✓ 10-Second e-Rx (600+ Indian Drugs)</li>
                    <li>✓ WhatsApp Appointment &amp; Rx Alerts</li>
                    <li>✓ GST Tax Invoices &amp; Thermal Printing</li>
                  </ul>
                </div>
                <button type="button" onClick={() => openDemoModal("Clinic & OPD Suite (₹14,999/yr)")} className="rh-btn rh-btn-outline rh-btn-full" style={{ marginTop: 22 }}>
                  Get Started
                </button>
              </div>

              <div className="rh-price-card rh-price-featured">
                <div>
                  <span className="rh-eyebrow">Most Popular · 10–30 Beds</span>
                  <h3 style={{ marginTop: 6 }}>Nursing Home Suite</h3>
                  <p style={{ fontSize: 13.5, color: "var(--rh-muted)" }}>Complete inpatient control for maternity homes, surgical clinics, and nursing homes.</p>
                  <div style={{ margin: "18px 0" }}>
                    <strong style={{ fontSize: 34, color: "var(--rh-navy)" }}>{isAnnual ? "₹29,999" : "₹2,999"}</strong>
                    <span style={{ color: "var(--rh-muted)", fontSize: 13.5 }}>{isAnnual ? " / year" : " / month"}</span>
                  </div>
                  <ul className="rh-check-ul">
                    <li>✓ Everything in Clinic Suite +</li>
                    <li>✓ Full IPD &amp; Visual Bed Matrix (ICU, Wards)</li>
                    <li>✓ Waiting Room TV Queue &amp; Voice Calling</li>
                    <li>✓ Integrated Pharmacy &amp; Expiry Alerts</li>
                    <li>✓ Dual-Engine GST &amp; 1-Click GSTR-1</li>
                    <li>✓ Pathology &amp; Lab Report PDF Generator</li>
                  </ul>
                </div>
                <button type="button" onClick={() => openDemoModal("Nursing Home Suite (₹29,999/yr)")} className="rh-btn rh-btn-primary rh-btn-full" style={{ marginTop: 22 }}>
                  Launch Your Hospital
                </button>
              </div>

              <div className="rh-price-card">
                <div>
                  <span className="rh-tag">Enterprise · 30+ Beds</span>
                  <h3 style={{ marginTop: 12 }}>Multi-Specialty Suite</h3>
                  <p style={{ fontSize: 13.5, color: "var(--rh-muted)" }}>For multi-counter hospitals, TPA insurance desks, and multi-branch networks.</p>
                  <div style={{ margin: "18px 0" }}>
                    <strong style={{ fontSize: 34, color: "var(--rh-navy)" }}>{isAnnual ? "₹49,999" : "₹4,999"}</strong>
                    <span style={{ color: "var(--rh-muted)", fontSize: 13.5 }}>{isAnnual ? " / year" : " / month"}</span>
                  </div>
                  <ul className="rh-check-ul">
                    <li>✓ Everything in Nursing Home Suite +</li>
                    <li>✓ Multi-Counter Cashier Shift Audits</li>
                    <li>✓ TPA, Cashless &amp; Ayushman Workflows</li>
                    <li>✓ HR, PF/ESI Payroll &amp; Vendor POs</li>
                    <li>✓ Dedicated Account Manager &amp; Support</li>
                  </ul>
                </div>
                <button type="button" onClick={() => openDemoModal("Multi-Specialty Suite (₹49,999/yr)")} className="rh-btn rh-btn-outline rh-btn-full" style={{ marginTop: 22 }}>
                  Talk to Enterprise Specialist
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: COMPLIANCE & FAQ */}
        <section id="compliance" className="rh-section rh-section-soft">
          <div className="container">
            <div className="rh-sec-head">
              <span className="rh-eyebrow">Legal &amp; Operational Clarity</span>
              <h2>Frequently Asked Questions</h2>
            </div>
            <div className="rh-faq-wrap">
              {FAQS.map((item, idx) => (
                <div key={item.q} className="rh-faq-item">
                  <button
                    type="button"
                    className="rh-faq-btn"
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span style={{ color: "var(--rh-blue)" }}>{openFaq === idx ? "−" : "+"}</span>
                  </button>
                  {openFaq === idx && <div className="rh-faq-body">{item.a}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION: FINAL CTA & CONNECTED DEMO BOOKING FORM */}
        <section id="demo" className="rh-section">
          <div className="container">
            <div className="rh-cta-band rh-grid-2">
              <div>
                <span className="rh-tag" style={{ marginBottom: 14, display: "inline-block" }}>Live in 24 to 48 Hours</span>
                <h2 style={{ fontSize: 34, marginBottom: 12 }}>
                  Ready to modernize your hospital operations?
                </h2>
                <p style={{ color: "#cbd5e1", marginBottom: 22 }}>
                  Book a live 15-minute walkthrough and see RayHMS configured with your custom hospital website, waiting room TV display, and GST billing.
                </p>
                <div style={{ display: "grid", gap: 8, fontSize: 13.5, color: "#e2e8f0", marginBottom: 20 }}>
                  <div>WhatsApp Direct: <strong style={{ color: "#5eead4" }}>{waDisplay}</strong></div>
                  <div>Sales &amp; Onboarding Email: <strong style={{ color: "#5eead4" }}>{salesEmail}</strong></div>
                </div>
                <button
                  type="button"
                  onClick={() => openWhatsApp("Hi RayHMS team, let us discuss our hospital setup.")}
                  className="rh-btn rh-btn-wa rh-btn-lg"
                >
                  Chat with Us on WhatsApp
                </button>
              </div>

              <div className="rh-card">
                {submittedInfo ? (
                  <div style={{ textAlign: "center", padding: "24px 10px" }}>
                    <div style={{ fontSize: 34, color: "#16a34a", marginBottom: 8 }}>✓</div>
                    <h3>Demo Request Received!</h3>
                    <p style={{ color: "var(--rh-muted)", fontSize: 13.5 }}>
                      Thank you, <strong>{submittedInfo.name}</strong> ({submittedInfo.hosp}). Your inquiry has been routed to <strong>{salesEmail}</strong>.
                    </p>
                    <button type="button" className="rh-btn rh-btn-outline" onClick={() => setSubmittedInfo(null)}>
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit}>
                    <h3 style={{ marginBottom: 4 }}>Schedule Your 1-on-1 Demo</h3>
                    <p style={{ fontSize: 12.5, color: "var(--rh-teal)", fontWeight: 600, marginTop: 0, marginBottom: 16 }}>
                      Connected directly to {salesEmail}
                    </p>
                    <div className="rh-field">
                      <label>Hospital / Clinic Name *</label>
                      <input type="text" required className="rh-input" placeholder="Apex Health Hospital" value={demoHosp} onChange={(e) => setDemoHosp(e.target.value)} />
                    </div>
                    <div className="rh-form-row">
                      <div className="rh-field">
                        <label>Your Name *</label>
                        <input type="text" required className="rh-input" placeholder="Dr. Sameer Khan" value={demoName} onChange={(e) => setDemoName(e.target.value)} />
                      </div>
                      <div className="rh-field">
                        <label>WhatsApp / Phone *</label>
                        <input type="tel" required className="rh-input" placeholder="+91 98XXXXXXXX" value={demoPhone} onChange={(e) => setDemoPhone(e.target.value)} />
                      </div>
                    </div>
                    <div className="rh-form-row">
                      <div className="rh-field">
                        <label>Email Address *</label>
                        <input type="email" required className="rh-input" placeholder="director@hospital.com" value={demoEmail} onChange={(e) => setDemoEmail(e.target.value)} />
                      </div>
                      <div className="rh-field">
                        <label>Suite</label>
                        <select className="rh-input" value={demoPlan} onChange={(e) => setDemoPlan(e.target.value)}>
                          <option value="Clinic & OPD Suite (₹14,999/yr)">Clinic &amp; OPD Suite</option>
                          <option value="Nursing Home Suite (₹29,999/yr)">Nursing Home (10–30 Beds)</option>
                          <option value="Multi-Specialty Suite (₹49,999/yr)">Multi-Specialty (30+ Beds)</option>
                        </select>
                      </div>
                    </div>
                    <div className="rh-field">
                      <label>Notes / Bed Count (Optional)</label>
                      <input type="text" className="rh-input" placeholder="e.g. Need custom domain + GST pharmacy" value={demoNotes} onChange={(e) => setDemoNotes(e.target.value)} />
                    </div>
                    <button type="submit" disabled={submitting} className="rh-btn rh-btn-primary rh-btn-full">
                      {submitting ? "Sending..." : "Confirm Demo Booking"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="rh-footer">
        <div className="container">
          <div className="rh-footer-grid">
            <div>
              <Image src="/assets/dark_logo.png" alt="RayHMS Dark Logo" width={175} height={48} style={{ height: 46, width: "auto", display: "block", marginBottom: 12 }} />
              <p style={{ margin: "10px 0 0" }}>
                Turnkey Healthcare Operating System, Hospital ERP &amp; Branded Website platform by{" "}
                <a href="https://raylancer.com" target="_blank" rel="noopener noreferrer">
                  Raylancer Services OPC Private Limited
                </a>.
              </p>
            </div>
            <div>
              <strong style={{ color: "#fff", display: "block", marginBottom: 10 }}>Quick Links</strong>
              <div style={{ display: "grid", gap: 6 }}>
                <a href="#double-engine">Double Engine</a>
                <a href="#all-modules">50+ Modules</a>
                <a href="#interactive-suite">Live Sandboxes</a>
                <a href="#pricing">Pricing</a>
                <a href="#compliance">Compliance &amp; FAQ</a>
              </div>
            </div>
            <div>
              <strong style={{ color: "#fff", display: "block", marginBottom: 10 }}>Contact &amp; Support</strong>
              <div style={{ display: "grid", gap: 6 }}>
                <span>WhatsApp: {waDisplay}</span>
                <a href={`mailto:${salesEmail}`}>Email: {salesEmail}</a>
                <span>Cloud Deployment: Pan-India</span>
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 18, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
            <span>© {new Date().getFullYear()} RayHMS · Raylancer Services OPC Private Limited.</span>
            <span>rayhms.com</span>
          </div>
        </div>
      </footer>

      {/* MODAL BOOKING POPUP */}
      {modalOpen && (
        <div className="rh-modal-backdrop" role="dialog" aria-modal="true" aria-label="Book Live Demo">
          <div className="rh-modal-card">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              style={{ position: "absolute", top: 14, right: 16, background: "none", border: 0, color: "#64748b", fontSize: 22, cursor: "pointer" }}
              aria-label="Close modal"
            >
              ×
            </button>
            {submittedInfo ? (
              <div style={{ textAlign: "center", padding: "18px 8px" }}>
                <div style={{ fontSize: 34, color: "#16a34a", marginBottom: 8 }}>✓</div>
                <h3>Demo Scheduled!</h3>
                <p style={{ color: "var(--rh-muted)", fontSize: 13.5 }}>
                  Thank you, <strong>{submittedInfo.name}</strong>. Your inquiry for <strong>{submittedInfo.hosp}</strong> has been sent to <strong>{salesEmail}</strong>.
                </p>
                <button type="button" className="rh-btn rh-btn-primary" onClick={() => setModalOpen(false)}>
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit}>
                <h3 style={{ marginBottom: 4 }}>Schedule Live 1-on-1 Walkthrough</h3>
                <p style={{ fontSize: 12.5, color: "var(--rh-teal)", fontWeight: 600, marginTop: 0, marginBottom: 16 }}>
                  Connected to {salesEmail} &amp; /admin dashboard
                </p>
                <div className="rh-field">
                  <label>Your Full Name / Dr. Name *</label>
                  <input type="text" required className="rh-input" placeholder="Dr. Sameer Khan" value={demoName} onChange={(e) => setDemoName(e.target.value)} />
                </div>
                <div className="rh-field">
                  <label>Hospital / Clinic Name *</label>
                  <input type="text" required className="rh-input" placeholder="Apex Health Hospital" value={demoHosp} onChange={(e) => setDemoHosp(e.target.value)} />
                </div>
                <div className="rh-field">
                  <label>WhatsApp / Phone *</label>
                  <input type="tel" required className="rh-input" placeholder="+91 98765 43210" value={demoPhone} onChange={(e) => setDemoPhone(e.target.value)} />
                </div>
                <div className="rh-field">
                  <label>Email *</label>
                  <input type="email" required className="rh-input" placeholder="director@hospital.com" value={demoEmail} onChange={(e) => setDemoEmail(e.target.value)} />
                </div>
                <div className="rh-field">
                  <label>Selected Plan</label>
                  <select className="rh-input" value={demoPlan} onChange={(e) => setDemoPlan(e.target.value)}>
                    <option value="Clinic & OPD Suite (₹14,999/yr)">Clinic &amp; OPD Suite (₹14,999/yr)</option>
                    <option value="Nursing Home Suite (₹29,999/yr)">Nursing Home Suite (₹29,999/yr)</option>
                    <option value="Multi-Specialty Suite (₹49,999/yr)">Multi-Specialty Suite (₹49,999/yr)</option>
                  </select>
                </div>
                <button type="submit" disabled={submitting} className="rh-btn rh-btn-primary rh-btn-full">
                  {submitting ? "Submitting..." : "Confirm Demo Booking"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* FLOATING WHATSAPP CHATBOX */}
      <div className="rh-wa-wrap">
        {waOpen && (
          <div className="rh-wa-box" role="dialog" aria-label="WhatsApp Chatbox">
            <div className="rh-wa-head">
              <div>
                <strong style={{ fontSize: 13.5 }}>RayHMS Sales Desk</strong>
                <div style={{ fontSize: 11, opacity: 0.9 }}>{waDisplay}</div>
              </div>
              <button type="button" onClick={() => setWaOpen(false)} style={{ background: "none", border: 0, color: "#fff", fontSize: 18, cursor: "pointer" }}>×</button>
            </div>
            <div style={{ padding: 14, display: "grid", gap: 10 }}>
              <div style={{ background: "var(--rh-surface)", padding: 10, borderRadius: 10, fontSize: 12.5, color: "var(--rh-navy)" }}>
                Hello! Ask us about your hospital domain, GST billing, or live sandbox demo.
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <button type="button" className="rh-chip-btn" onClick={() => setWaText("I want a live 1-on-1 demo of RayHMS.")}>Live Demo</button>
                <button type="button" className="rh-chip-btn" onClick={() => setWaText("Share details on Nursing Home Suite.")}>Pricing</button>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <input type="text" className="rh-input" value={waText} onChange={(e) => setWaText(e.target.value)} />
                <button type="button" className="rh-btn rh-btn-wa" onClick={() => openWhatsApp(waText)}>Send</button>
              </div>
            </div>
          </div>
        )}
        <button type="button" className="rh-wa-fab" onClick={() => setWaOpen(!waOpen)} aria-label="Open WhatsApp Chat">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-.984-.328-1.703-.641-2.984-1.297-4.938-4.313-5.094-4.516-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.031-2.484.266-.297.594-.375.797-.375.203 0 .391.016.563.016.188 0 .438-.078.688.531.25.609.859 2.109.938 2.266.078.156.125.344.016.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.531-.156.156-.328.328-.141.656.188.328.828 1.375 1.781 2.219 1.234 1.094 2.266 1.438 2.594 1.594.328.156.516.141.703-.078.188-.219.813-.953 1.031-1.281.219-.328.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
          </svg>
        </button>
      </div>
    </>
  );
}
