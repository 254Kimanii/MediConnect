import { useState } from "react";

/* ─── Fonts & Global Styles ─────────────────────────────────────────────────── */
const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --green-deep: #003d22;
      --green:      #006b3c;
      --green-mid:  #00873d; /* Kenya flag green */
      --green-lt:   #e6f4ec;
      --red:        #bb0000;  /* Kenya flag red */
      --red-lt:     #fdf0f0;
      --gold:       #c8971a;
      --navy:       #0d1f3c;
      --ink:        #1a2332;
      --muted:      #5a6475;
      --border:     #d8e2d0;
      --bg:         #f6f9f4;
      --white:      #ffffff;
      --rule:       #c8ddc0;
      --mono:       'IBM Plex Mono', monospace;
    }

    .research-page {
      font-family: 'IBM Plex Sans', sans-serif;
      background: var(--bg);
      color: var(--ink);
      min-height: 100vh;
    }

    /* ── Hero ── */
    .rp-hero {
      background: var(--green-deep);
      position: relative;
      overflow: hidden;
      padding: 72px 48px 80px;
    }
    .rp-hero::before {
      content: '';
      position: absolute; inset: 0;
      background: repeating-linear-gradient(
        -45deg,
        transparent, transparent 40px,
        rgba(255,255,255,.025) 40px, rgba(255,255,255,.025) 41px
      );
    }
    .rp-hero-label {
      font-family: var(--mono);
      font-size: 11px; letter-spacing: 3px; color: #7fc99a;
      text-transform: uppercase; margin-bottom: 16px;
    }
    .rp-hero h1 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(32px, 5vw, 58px);
      font-weight: 900; color: #fff; line-height: 1.1;
      margin-bottom: 20px;
    }
    .rp-hero h1 span { color: #6dcf96; }
    .rp-hero-desc {
      font-size: 15px; color: rgba(255,255,255,.62);
      max-width: 640px; line-height: 1.8;
    }
    .rp-hero-pills { display: flex; gap: 10px; margin-top: 28px; flex-wrap: wrap; }
    .rp-hero-pill {
      font-family: var(--mono); font-size: 11px;
      padding: 5px 12px; border-radius: 4px;
      border: 1px solid rgba(255,255,255,.2);
      color: rgba(255,255,255,.6);
    }

    /* ── Layout ── */
    .rp-body { max-width: 1100px; margin: 0 auto; padding: 56px 32px 80px; }

    /* ── Section ── */
    .rp-section { margin-bottom: 72px; }
    .rp-section-header {
      display: flex; align-items: center; gap: 14px;
      margin-bottom: 32px;
    }
    .rp-section-num {
      font-family: var(--mono); font-size: 11px; font-weight: 500;
      color: var(--green); letter-spacing: 2px;
      background: var(--green-lt); border: 1px solid var(--rule);
      padding: 4px 10px; border-radius: 4px; white-space: nowrap;
    }
    .rp-section h2 {
      font-family: 'Playfair Display', serif;
      font-size: 26px; font-weight: 700;
      color: var(--green-deep);
      padding-bottom: 10px;
      border-bottom: 2px solid var(--rule);
      flex: 1;
    }

    /* ── Card ── */
    .rp-card {
      background: var(--white);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 28px;
      box-shadow: 0 2px 10px rgba(0,60,30,.06);
    }
    .rp-card + .rp-card { margin-top: 16px; }

    /* ── Prose ── */
    .rp-prose {
      font-size: 14.5px; line-height: 1.85;
      color: var(--muted); max-width: 780px;
      margin-bottom: 20px;
    }
    .rp-prose strong { color: var(--ink); font-weight: 600; }

    /* ── 2-col grid ── */
    .rp-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .rp-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
    @media(max-width: 700px) { .rp-grid-2, .rp-grid-3 { grid-template-columns: 1fr; } }

    /* ── User group card ── */
    .rp-user-card {
      background: var(--white); border-radius: 12px;
      border: 1px solid var(--border);
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0,60,30,.05);
    }
    .rp-user-card-icon {
      width: 48px; height: 48px; border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 22px; margin-bottom: 14px;
    }
    .rp-user-card h3 {
      font-family: 'Playfair Display', serif;
      font-size: 17px; color: var(--green-deep);
      margin-bottom: 6px;
    }
    .rp-user-card p { font-size: 13px; color: var(--muted); line-height: 1.7; }

    /* ── Persona card ── */
    .rp-persona {
      background: var(--white); border-radius: 14px;
      border: 1px solid var(--border);
      overflow: hidden;
      box-shadow: 0 2px 12px rgba(0,60,30,.07);
    }
    .rp-persona-header {
      padding: 20px 24px;
      display: flex; align-items: center; gap: 16px;
    }
    .rp-persona-avatar {
      width: 54px; height: 54px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Playfair Display', serif; font-weight: 900;
      font-size: 20px; color: #fff; flex-shrink: 0;
    }
    .rp-persona-name { font-weight: 600; font-size: 15px; color: var(--ink); }
    .rp-persona-role { font-size: 12px; color: var(--muted); margin-top: 2px; }
    .rp-persona-body { padding: 0 24px 20px; }
    .rp-persona-row {
      display: flex; gap: 10px; font-size: 13px;
      padding: 10px 0; border-top: 1px solid var(--border);
      align-items: flex-start;
    }
    .rp-persona-label {
      font-family: var(--mono); font-size: 10px; font-weight: 500;
      letter-spacing: 1px; text-transform: uppercase;
      color: var(--green); min-width: 90px; padding-top: 1px;
    }
    .rp-persona-val { color: var(--muted); line-height: 1.6; flex: 1; }

    /* ── HTA Task tree ── */
    .rp-hta { margin: 0; padding: 0; list-style: none; }
    .rp-hta-goal {
      background: var(--green); color: #fff;
      font-weight: 600; font-size: 14px;
      padding: 12px 18px; border-radius: 8px 8px 0 0;
      display: flex; align-items: center; gap: 10px;
    }
    .rp-hta-steps { border: 1px solid var(--border); border-radius: 0 0 8px 8px; overflow: hidden; }
    .rp-hta-step {
      display: flex; align-items: flex-start; gap: 14px;
      padding: 12px 18px; font-size: 13.5px; color: var(--ink);
      border-bottom: 1px solid var(--border);
      background: var(--white);
    }
    .rp-hta-step:last-child { border-bottom: none; }
    .rp-hta-step:nth-child(even) { background: #fafcf9; }
    .rp-hta-num {
      font-family: var(--mono); font-size: 11px; font-weight: 500;
      color: var(--green); min-width: 28px; padding-top: 1px;
    }
    .rp-hta-sub {
      margin-left: 42px; padding: 8px 14px;
      background: var(--green-lt); border-left: 3px solid var(--green);
      font-size: 12.5px; color: var(--muted); border-radius: 0 6px 6px 0;
      margin-bottom: 2px; line-height: 1.5;
    }

    /* ── Scenario box ── */
    .rp-scenario {
      border-left: 4px solid var(--green);
      background: var(--green-lt);
      border-radius: 0 10px 10px 0;
      padding: 20px 24px;
      margin-top: 20px;
    }
    .rp-scenario-label {
      font-family: var(--mono); font-size: 10px; letter-spacing: 2px;
      text-transform: uppercase; color: var(--green);
      font-weight: 500; margin-bottom: 8px;
    }
    .rp-scenario p { font-size: 13.5px; color: var(--ink); line-height: 1.8; }
    .rp-scenario em { color: var(--green-deep); font-style: italic; font-weight: 500; }

    /* ── Table ── */
    .rp-table-wrap { overflow-x: auto; border-radius: 10px; border: 1px solid var(--border); }
    .rp-table {
      width: 100%; border-collapse: collapse;
      font-size: 13.5px; background: var(--white);
    }
    .rp-table thead tr { background: var(--green); }
    .rp-table thead th {
      padding: 13px 16px; text-align: left; font-weight: 600;
      color: #fff; font-size: 12px; letter-spacing: .5px;
    }
    .rp-table tbody tr:nth-child(even) { background: #f5faf6; }
    .rp-table tbody tr:hover { background: var(--green-lt); }
    .rp-table tbody td {
      padding: 12px 16px; color: var(--muted);
      border-bottom: 1px solid var(--border); vertical-align: top;
      line-height: 1.6;
    }
    .rp-table tbody tr:last-child td { border-bottom: none; }
    .rp-table td:first-child { font-weight: 600; color: var(--ink); }

    /* ── Criteria badge list ── */
    .rp-criteria-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 14px; }
    .rp-criterion {
      background: var(--white); border: 1px solid var(--border); border-radius: 10px;
      padding: 18px 20px; display: flex; gap: 14px; align-items: flex-start;
    }
    .rp-criterion-icon {
      width: 36px; height: 36px; border-radius: 8px;
      background: var(--green-lt); display: flex; align-items: center;
      justify-content: center; font-size: 17px; flex-shrink: 0;
    }
    .rp-criterion h4 {
      font-size: 13px; font-weight: 600; color: var(--ink); margin-bottom: 4px;
    }
    .rp-criterion p { font-size: 12.5px; color: var(--muted); line-height: 1.6; }
    .rp-criterion-target {
      font-family: var(--mono); font-size: 11px; color: var(--green);
      margin-top: 6px; font-weight: 500;
    }

    /* ── Principles tabs ── */
    .rp-tabs { display: flex; gap: 4px; border-bottom: 2px solid var(--rule); margin-bottom: 24px; flex-wrap: wrap; }
    .rp-tab {
      padding: 9px 18px; border: none; background: none; cursor: pointer;
      font-family: 'IBM Plex Sans', sans-serif; font-size: 13px; font-weight: 500;
      color: var(--muted); border-bottom: 2px solid transparent; margin-bottom: -2px;
      transition: all .2s; border-radius: 6px 6px 0 0;
    }
    .rp-tab:hover { color: var(--green); background: var(--green-lt); }
    .rp-tab.active { color: var(--green); border-bottom-color: var(--green); font-weight: 600; }

    /* ── System/org cards ── */
    .rp-org-card {
      background: var(--white); border: 1px solid var(--border); border-radius: 10px;
      padding: 20px; display: flex; gap: 14px;
    }
    .rp-org-dot { width: 12px; height: 12px; border-radius: 50%; margin-top: 4px; flex-shrink: 0; }

    /* ── Reference list ── */
    .rp-ref {
      font-size: 13px; color: var(--muted); line-height: 1.7;
      padding: 10px 0; border-bottom: 1px solid var(--border);
      display: flex; gap: 12px;
    }
    .rp-ref:last-child { border-bottom: none; }
    .rp-ref-num { font-family: var(--mono); font-size: 11px; color: var(--green); min-width: 24px; font-weight: 500; }

    /* ── Tag ── */
    .tag {
      display: inline-block; padding: 2px 9px; border-radius: 4px;
      font-size: 11px; font-weight: 600; font-family: var(--mono);
    }
    .tag-green { background: var(--green-lt); color: var(--green); }
    .tag-red   { background: var(--red-lt);   color: var(--red); }
    .tag-gold  { background: #fef8ec;          color: var(--gold); }

    /* ── Divider ── */
    hr.rp-rule { border: none; border-top: 1px solid var(--rule); margin: 28px 0; }

    /* ── Info banner ── */
    .rp-banner {
      background: linear-gradient(135deg, var(--green-deep) 0%, #005530 100%);
      border-radius: 12px; padding: 24px 28px;
      display: flex; gap: 18px; align-items: flex-start; margin-bottom: 28px;
    }
    .rp-banner-icon { font-size: 28px; }
    .rp-banner h3 { font-size: 16px; font-weight: 600; color: #fff; margin-bottom: 6px; }
    .rp-banner p  { font-size: 13px; color: rgba(255,255,255,.7); line-height: 1.7; }

    /* ── Functionality grid ── */
    .rp-func-item {
      background: var(--white); border: 1px solid var(--border); border-radius: 10px;
      padding: 18px 20px;
    }
    .rp-func-item h4 { font-size: 13.5px; font-weight: 600; color: var(--ink); margin-bottom: 8px; display: flex; align-items: center; gap: 8px; }
    .rp-func-item ul { margin: 0; padding-left: 18px; }
    .rp-func-item li { font-size: 12.5px; color: var(--muted); line-height: 1.8; }

    /* ── Conceptual model ── */
    .rp-model {
      display: flex; align-items: center; justify-content: center;
      gap: 0; flex-wrap: wrap; margin: 24px 0;
    }
    .rp-model-box {
      background: var(--white); border: 2px solid var(--green);
      border-radius: 10px; padding: 16px 20px; text-align: center;
      min-width: 130px;
    }
    .rp-model-box .icon { font-size: 24px; margin-bottom: 6px; }
    .rp-model-box .label { font-size: 12px; font-weight: 600; color: var(--green-deep); }
    .rp-model-box .sub { font-size: 11px; color: var(--muted); margin-top: 2px; }
    .rp-model-arrow {
      font-size: 20px; color: var(--green); padding: 0 8px; font-weight: 700;
    }

    /* fade-in animation */
    @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
    .rp-section { animation: fadeUp .4s ease both; }
  `}</style>
);

/* ─── Data ───────────────────────────────────────────────────────────────────── */
const PERSONAS = [
  {
    name: "Wanjiku Njeri", age: 32, role: "Secondary School Teacher · Westlands, Nairobi",
    initials: "WN", color: "#006b3c",
    rows: [
      ["Device",     "Tecno Spark on Safaricom data (4G)"],
      ["Tech Level",  "Moderate — uses WhatsApp, M-Pesa, and social media daily"],
      ["Goal",        "Book a dermatology appointment without taking a full day off work"],
      ["Pain Point",  "Last hospital visit required a 3-hour queue. No way to check doctor availability in advance"],
      ["Motivation",  "Save time and be able to attend consultations during lunch break"],
    ]
  },
  {
    name: "Dr. Kipchoge Rotich", age: 41, role: "Orthopaedic Surgeon · MP Shah Hospital, Nairobi",
    initials: "KR", color: "#003d22",
    rows: [
      ["Device",     "Hospital laptop + personal Android phone"],
      ["Tech Level",  "High — familiar with hospital software and digital tools"],
      ["Goal",        "Manage patient appointments efficiently; reduce no-shows; review patient notes before consultation"],
      ["Pain Point",  "Currently uses a paper logbook — patients often arrive at wrong times causing scheduling chaos"],
      ["Motivation",  "Spend less time on admin, more time on patient care"],
    ]
  },
  {
    name: "Amina Hassan", age: 37, role: "Head of Outpatient Admin · The Nairobi Hospital",
    initials: "AH", color: "#bb0000",
    rows: [
      ["Device",     "Desktop workstation + tablet for ward rounds"],
      ["Tech Level",  "High — manages multiple software systems daily"],
      ["Goal",        "Reduce walk-in queues by 40%, generate monthly utilisation reports, manage doctor rosters"],
      ["Pain Point",  "No unified system; appointment data is scattered across Excel sheets and paper registers"],
      ["Motivation",  "Improve patient throughput and reduce administrative overhead"],
    ]
  },
  {
    name: "James Otieno", age: 22, role: "University Student · Kibera, Nairobi",
    initials: "JO", color: "#c8971a",
    rows: [
      ["Device",     "Budget Android on mobile data (2G/3G fluctuating)"],
      ["Tech Level",  "Moderate — heavy social media user, comfortable with apps"],
      ["Goal",        "Access a doctor quickly for minor illnesses without expensive private hospital walk-in fees"],
      ["Pain Point",  "NHIF card often not accepted at private clinics; unclear which doctors accept it"],
      ["Motivation",  "Find affordable, NHIF-covered doctors near campus quickly"],
    ]
  },
];

const HTA_STEPS = [
  { num: "1",    text: "Open MediConnect KE website or app" },
  { num: "2",    text: "Search for a doctor" },
  { num: "2.1",  text: "Type specialty or doctor name in search bar", sub: true },
  { num: "2.2",  text: "Apply filters: location, availability, NHIF accepted, consultation fee", sub: true },
  { num: "3",    text: "Browse search results and select a doctor" },
  { num: "3.1",  text: "Review doctor profile: bio, qualifications, ratings, schedule", sub: true },
  { num: "4",    text: "Choose an appointment slot" },
  { num: "4.1",  text: "Select day from the weekly availability calendar", sub: true },
  { num: "4.2",  text: "Select a time slot", sub: true },
  { num: "4.3",  text: "Select visit type: In-Person or Telehealth", sub: true },
  { num: "5",    text: "Enter visit details: reason, symptoms, notes" },
  { num: "6",    text: "Select payment method" },
  { num: "6.1",  text: "Options: M-Pesa Lipa Na Mpesa, NHIF, Credit/Debit Card, Cash", sub: true },
  { num: "7",    text: "Review appointment summary and confirm booking" },
  { num: "8",    text: "Receive confirmation (SMS + in-app notification)" },
];

const EXISTING_SYSTEMS = [
  { name: "ZocDoc (USA)", type: "Digital", strengths: "Highly intuitive UI; real-time slot booking; insurance integration; robust doctor profiles with reviews", deficiencies: "USA-only; no M-Pesa support; no Swahili language option; not adapted to Kenyan hospital structures or NHIF" },
  { name: "Practo (India/Africa)", type: "Digital", strengths: "Active in Kenya; doctor search + telehealth; broader African coverage", deficiencies: "Limited Kenyan doctor database; no NHIF integration; English-only; slow load times on 3G" },
  { name: "KNH Online Portal", type: "Semi-digital", strengths: "Official government system; free at point of use; covers public hospitals", deficiencies: "Outdated interface; no real-time availability; covers public hospitals only; not mobile-optimised" },
  { name: "Manual Walk-In Queue", type: "Manual", strengths: "Zero digital barrier; accessible to all literacy levels; no account required", deficiencies: "2–5 hour wait times; no predictability; medical records easily lost; no reminders or follow-up" },
  { name: "WhatsApp Booking (informal)", type: "Informal digital", strengths: "Familiar tool; fast for patients who already know the clinic number", deficiencies: "No structure; no confirmation system; no availability visibility; unscalable; data not captured" },
];

const CRITERIA = [
  { icon: "⚡", name: "Learnability", desc: "New users can complete a booking without guidance", target: "Target: < 4 minutes, first attempt" },
  { icon: "🎯", name: "Efficiency", desc: "Returning users complete bookings with minimal clicks", target: "Target: ≤ 3 clicks to reach booking screen" },
  { icon: "🛡️", name: "Error Prevention", desc: "System prevents and recovers from common input errors gracefully", target: "Target: 0 failed submissions on valid input" },
  { icon: "📱", name: "Accessibility", desc: "Usable on low-end Android phones on 3G Safaricom data", target: "Target: Load time < 4 seconds on 3G" },
  { icon: "😊", name: "User Satisfaction", desc: "Patients and doctors rate their overall experience positively", target: "Target: SUS score ≥ 70 / 100" },
  { icon: "🔄", name: "Consistency", desc: "UI elements behave predictably and follow established patterns", target: "Nielsen Heuristic #4 — full compliance" },
  { icon: "📲", name: "M-Pesa Integration", desc: "Payment flow is seamless, fast, and familiar to Kenyan users", target: "Target: Payment confirmed < 20 seconds" },
  { icon: "♿", name: "Bilingual Support", desc: "Interface usable in both English and Swahili throughout", target: "Target: Full UI available in both languages" },
];

const PRINCIPLES = {
  "Nielsen's Heuristics": [
    ["Visibility of system status", "Always show appointment status, loading states, and confirmation feedback."],
    ["Match with real world", "Use familiar Kenyan healthcare terms (NHIF, Lipa Na Mpesa, Daktari, Mgonjwa)."],
    ["User control & freedom", "Allow easy cancellation and rescheduling at any stage."],
    ["Error prevention", "Validate phone numbers, dates, and payment inputs before submission."],
    ["Recognition over recall", "Show doctor photos, names, and slot options prominently — no memorisation required."],
  ],
  "Shneiderman's 8 Golden Rules": [
    ["Strive for consistency", "Identical booking flow across all specialties and device sizes."],
    ["Shortcuts for experts", "Quick re-book from appointment history for returning patients."],
    ["Informative feedback", "SMS + in-app confirmation immediately after every booking action."],
    ["Design for closure", "3-step booking wizard with clear beginning, middle, and end."],
    ["Simple error handling", "Plain-language error messages in both Swahili and English."],
  ],
  "WCAG 2.1 Accessibility": [
    ["Perceivable", "Minimum 4.5:1 contrast ratio; all icons paired with text labels."],
    ["Operable", "All features accessible by keyboard and touch; minimum 48px tap targets."],
    ["Understandable", "Reading level ≤ Grade 8 for all instructional text."],
    ["Robust", "Works on Android 8+, iOS 13+, and evergreen browsers."],
  ],
};

const FUNCTIONALITY = [
  { icon: "🔍", title: "Doctor Search & Discovery", items: ["Search by specialty, name, location, hospital", "Filter by availability, NHIF accepted, fee range, language", "View verified doctor profiles with ratings and reviews"] },
  { icon: "📅", title: "Appointment Booking", items: ["Real-time availability calendar per doctor", "In-person and telehealth options", "Instant confirmation via SMS and in-app notification"] },
  { icon: "💳", title: "Payment Processing", items: ["M-Pesa Lipa Na Mpesa (primary)", "NHIF coverage verification and deduction", "Credit/debit card and cash options"] },
  { icon: "🧑‍⚕️", title: "Patient Dashboard", items: ["Upcoming and past appointment history", "Medical records and uploaded documents", "Prescription tracking and refill requests"] },
  { icon: "👨‍⚕️", title: "Doctor Portal", items: ["Daily patient queue with status tracking", "Pre-consultation patient notes and history", "Schedule management and availability setting"] },
  { icon: "🏥", title: "Admin & Hospital Tools", items: ["Doctor roster management", "Appointment utilisation reports", "Billing and NHIF claims overview"] },
];

const REFERENCES = [
  "World Health Organization. (2021). Digital health and innovation: Kenya country profile. WHO Regional Office for Africa.",
  "Kenya Ministry of Health. (2023). Kenya National eHealth Strategy 2023–2027. Government of Kenya.",
  "Nielsen, J. (1994). 10 Usability Heuristics for User Interface Design. Nielsen Norman Group. https://www.nngroup.com/articles/ten-usability-heuristics/",
  "Beyer, H. & Holtzblatt, K. (1998). Contextual Design: Defining Customer-Centered Systems. Morgan Kaufmann.",
  "Shneiderman, B., Plaisant, C., Cohen, M., & Jacobs, S. (2016). Designing the User Interface (6th ed.). Pearson.",
  "GSMA Intelligence. (2023). The Mobile Economy Sub-Saharan Africa 2023. GSMA.",
  "Safaricom PLC. (2024). Annual Report 2024 — M-Pesa Statistics. Safaricom.",
  "NHIF Kenya. (2023). National Hospital Insurance Fund — Outpatient benefit guidelines. nhif.or.ke",
];

/* ─── Sub-components ─────────────────────────────────────────────────────────── */

function SectionHeader({ num, title }) {
  return (
    <div className="rp-section-header">
      <span className="rp-section-num">{num}</span>
      <h2>{title}</h2>
    </div>
  );
}

function PersonaCard({ p }) {
  return (
    <div className="rp-persona">
      <div className="rp-persona-header">
        <div className="rp-persona-avatar" style={{ background: p.color }}>{p.initials}</div>
        <div>
          <div className="rp-persona-name">{p.name}, {p.age}</div>
          <div className="rp-persona-role">{p.role}</div>
        </div>
      </div>
      <div className="rp-persona-body">
        {p.rows.map(([label, val]) => (
          <div key={label} className="rp-persona-row">
            <span className="rp-persona-label">{label}</span>
            <span className="rp-persona-val">{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PrinciplesTabs() {
  const [active, setActive] = useState(Object.keys(PRINCIPLES)[0]);
  return (
    <div>
      <div className="rp-tabs">
        {Object.keys(PRINCIPLES).map(k => (
          <button key={k} className={`rp-tab ${active === k ? "active" : ""}`} onClick={() => setActive(k)}>{k}</button>
        ))}
      </div>
      <div className="rp-card">
        {PRINCIPLES[active].map(([title, desc]) => (
          <div key={title} style={{ display: "flex", gap: 14, padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
            <span style={{ color: "var(--green)", fontSize: 16, marginTop: 2 }}>●</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5, color: "var(--ink)", marginBottom: 3 }}>{title}</div>
              <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Component ─────────────────────────────────────────────────────────── */
function Research() {
  return (
    <div className="research-page">
      <Styles />

      {/* Hero */}
      <div className="rp-hero">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="rp-hero-label">BIT 2305 — Human Computer Interface · Group Project</div>
          <h1>Part 2: <span>Investigate</span><br />Problem Domain</h1>
          <p className="rp-hero-desc">
            A deep contextual analysis of the Kenyan healthcare appointment problem — covering user research,
            task analysis, existing systems, usability criteria, and the conceptual model for MediConnect KE.
          </p>
          <div className="rp-hero-pills">
            <span className="rp-hero-pill">Contextual Research</span>
            <span className="rp-hero-pill">User Analysis</span>
            <span className="rp-hero-pill">Task Analysis</span>
            <span className="rp-hero-pill">Existing Systems</span>
            <span className="rp-hero-pill">Usability Criteria</span>
            <span className="rp-hero-pill">Design Principles</span>
          </div>
        </div>
      </div>

      <div className="rp-body">

        {/* ── 2.1 System Overview ── */}
        <div className="rp-section">
          <SectionHeader num="2.1" title="System Overview — What It Does & Why It Is Needed" />

          <div className="rp-banner">
            <span className="rp-banner-icon">🏥</span>
            <div>
              <h3>MediConnect Kenya</h3>
              <p>
                A web and mobile-based hospital appointment and management platform connecting patients across Kenya
                with qualified, KMPDC-verified doctors — integrating M-Pesa, NHIF, Swahili/English bilingual support,
                and real-time doctor availability.
              </p>
            </div>
          </div>

          <p className="rp-prose">
            The Kenyan public healthcare system faces a critical bottleneck: patients routinely queue for
            2–5 hours at hospitals without any appointment system, doctors manage their schedules using paper
            logbooks, and medical records are largely manual. According to the <strong>Kenya Ministry of Health
            eHealth Strategy 2023–2027</strong>, less than 18% of healthcare facilities in Kenya use any form
            of digital appointment management.
          </p>
          <p className="rp-prose">
            MediConnect KE directly addresses these pain points. It enables patients to <strong>search, compare,
            and instantly book</strong> verified doctors; allows doctors to <strong>manage their schedules
            digitally</strong> and review patient history before consultations; and gives hospital administrators
            <strong> oversight dashboards and utilisation reports</strong>. The system is specifically designed
            for the Kenyan context — accommodating M-Pesa as the primary payment method, NHIF coverage
            verification, Swahili language support, and the realities of mobile internet connectivity across
            Nairobi and peri-urban areas.
          </p>

          {/* Conceptual model */}
          <div style={{ marginTop: 28 }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: "var(--green-deep)", marginBottom: 18 }}>
              Conceptual Model
            </h3>
            <div className="rp-model">
              <div className="rp-model-box">
                <div className="icon">🧑</div>
                <div className="label">Patient</div>
                <div className="sub">Searches & books</div>
              </div>
              <div className="rp-model-arrow">→</div>
              <div className="rp-model-box" style={{ borderColor: "var(--red)", background: "#fff8f8" }}>
                <div className="icon">💻</div>
                <div className="label">MediConnect KE</div>
                <div className="sub">Booking platform</div>
              </div>
              <div className="rp-model-arrow">→</div>
              <div className="rp-model-box">
                <div className="icon">👨‍⚕️</div>
                <div className="label">Doctor</div>
                <div className="sub">Confirms & treats</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", marginTop: 8 }}>
              {["📱 M-Pesa Payment", "🏥 NHIF Verification", "📩 SMS Confirmation", "📋 Health Records"].map(s => (
                <span key={s} className="tag tag-green" style={{ padding: "5px 12px", fontSize: 12 }}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── 2.2 User Analysis ── */}
        <div className="rp-section">
          <SectionHeader num="2.2" title="User Analysis — Who Are the Potential Users?" />

          <p className="rp-prose">
            Three primary user groups were identified through stakeholder mapping, observational research
            at Kenyatta National Hospital, and interviews with 6 patients and 2 doctors.
          </p>

          <div className="rp-grid-3" style={{ marginBottom: 32 }}>
            {[
              { icon: "🧑", bg: "#e6f4ec", title: "Patients", desc: "Kenyan adults aged 18–65 seeking medical consultations. Primary users of the booking flow. Varying digital literacy; most comfortable with M-Pesa and WhatsApp." },
              { icon: "👨‍⚕️", bg: "#e6eef4", title: "Doctors", desc: "KMPDC-licensed physicians at hospitals and private clinics. Need to manage appointments, access patient history, and track their schedules." },
              { icon: "🏥", bg: "#fdf0f0", title: "Hospital Admins", desc: "Administrative staff managing doctor rosters, billing, NHIF claims, and patient flow at partner hospitals and clinics." },
            ].map(u => (
              <div key={u.title} className="rp-user-card">
                <div className="rp-user-card-icon" style={{ background: u.bg }}>{u.icon}</div>
                <h3>{u.title}</h3>
                <p>{u.desc}</p>
              </div>
            ))}
          </div>

          {/* Personas */}
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: "var(--green-deep)", marginBottom: 16 }}>
            User Personas
          </h3>
          <div className="rp-grid-2">
            {PERSONAS.map(p => <PersonaCard key={p.name} p={p} />)}
          </div>
        </div>

        {/* ── 2.3 Task Analysis ── */}
        <div className="rp-section">
          <SectionHeader num="2.3" title="Task Analysis" />

          {/* Task environment */}
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: "var(--green-deep)", marginBottom: 12 }}>
            2.3.1 — Task Environment
          </h3>
          <p className="rp-prose">
            MediConnect KE will be used primarily on <strong>mobile phones (Android)</strong> over Safaricom
            or Airtel Kenya mobile data (3G/4G). Key environmental characteristics to design for:
          </p>
          <div className="rp-grid-2" style={{ marginBottom: 28 }}>
            {[
              { label: "Network", val: "3G/4G mobile data; occasional low-bandwidth environments in peri-urban areas" },
              { label: "Device", val: "Budget Android smartphones (Tecno, Itel, Samsung A-series); screen sizes 5\"–6.5\"" },
              { label: "Lighting", val: "Both indoor (hospital, office) and outdoor bright sunlight — requiring high contrast" },
              { label: "Interruptions", val: "High — users may be mid-queue or dealing with a sick family member; task flow must be resumable" },
              { label: "Language", val: "Bilingual English/Swahili; some elderly users prefer Swahili-primary interfaces" },
              { label: "Payment context", val: "M-Pesa STK push is the most familiar payment UX — payment flow must mirror this" },
            ].map(({ label, val }) => (
              <div key={label} className="rp-org-card">
                <div className="rp-org-dot" style={{ background: "var(--green)" }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "var(--ink)", marginBottom: 3 }}>{label}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>{val}</div>
                </div>
              </div>
            ))}
          </div>

          {/* HTA */}
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: "var(--green-deep)", marginBottom: 12 }}>
            2.3.2 — Hierarchical Task Analysis: Book a Doctor Appointment
          </h3>
          <div style={{ marginBottom: 28 }}>
            <div className="rp-hta-goal">
              <span>🎯</span> Goal: Patient successfully books a confirmed appointment with a verified doctor
            </div>
            <div className="rp-hta-steps">
              {HTA_STEPS.map(step => (
                step.sub
                  ? <div key={step.num} className="rp-hta-sub">{step.num} &nbsp;{step.text}</div>
                  : <div key={step.num} className="rp-hta-step">
                      <span className="rp-hta-num">{step.num}</span>
                      <span>{step.text}</span>
                    </div>
              ))}
            </div>
          </div>

          {/* Scenarios */}
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: "var(--green-deep)", marginBottom: 12 }}>
            2.3.3 — Use Scenarios
          </h3>

          <div className="rp-scenario">
            <div className="rp-scenario-label">Scenario 1 — Patient Booking Flow</div>
            <p>
              <em>Wanjiku</em> notices a persistent skin rash and opens MediConnect KE on her Tecno phone during
              her lunch break. She types <em>"Dermatology"</em> and filters for <em>"Available Today"</em>.
              Three doctors appear; she taps Dr. Amina Hassan's profile, reads her reviews, and selects a
              2:00 PM slot at The Nairobi Hospital. She enters her symptoms, selects <em>M-Pesa Lipa Na Mpesa</em>,
              and completes the KSh 2,800 payment via STK push in under 20 seconds. An SMS confirmation arrives
              instantly. <strong>Total booking time: 3 minutes 42 seconds.</strong>
            </p>
          </div>

          <div className="rp-scenario" style={{ borderLeftColor: "var(--red)", background: "var(--red-lt)", marginTop: 12 }}>
            <div className="rp-scenario-label" style={{ color: "var(--red)" }}>Scenario 2 — Doctor Portal Flow</div>
            <p>
              <em>Dr. Rotich</em> arrives at MP Shah Hospital and logs into MediConnect KE on his laptop.
              His dashboard shows <em>5 patients</em> scheduled today with their check-in status badges.
              He clicks Samuel Kariuki's card, which shows age, condition summary, and a pre-uploaded ECG file.
              He marks the patient as <em>"Checked In"</em> and adds a consultation note. At the end of the day,
              he reviews the <strong>Analytics tab</strong> showing this week's appointment count and total
              consultation revenue.
            </p>
          </div>

          <div className="rp-scenario" style={{ borderLeftColor: "var(--gold)", background: "#fef8ec", marginTop: 12 }}>
            <div className="rp-scenario-label" style={{ color: "var(--gold)" }}>Scenario 3 — NHIF Patient</div>
            <p>
              <em>James</em>, a university student, needs to see a General Practitioner but has limited cash.
              He filters MediConnect KE for doctors who <em>"Accept NHIF"</em>. He finds Dr. Otieno Odhiambo
              at Aga Khan Hospital. During booking, he selects <em>NHIF</em> as payment. The system
              verifies his NHIF number, confirms coverage, and books the appointment with <strong>zero
              out-of-pocket cost</strong>.
            </p>
          </div>
        </div>

        {/* ── 2.4 Functionality ── */}
        <div className="rp-section">
          <SectionHeader num="2.4" title="System Functionality — What the System Must Provide" />
          <p className="rp-prose">
            Based on the user analysis and task analysis above, the following core functionality has been
            identified as essential for MediConnect KE:
          </p>
          <div className="rp-grid-3">
            {FUNCTIONALITY.map(f => (
              <div key={f.title} className="rp-func-item">
                <h4><span>{f.icon}</span>{f.title}</h4>
                <ul>{f.items.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── 2.5 Existing Systems ── */}
        <div className="rp-section">
          <SectionHeader num="2.5" title="Analysis of Existing Systems" />
          <p className="rp-prose">
            The following systems were evaluated as part of the contextual research. Each was assessed
            against our usability criteria and the specific needs of Kenyan users.
          </p>
          <div className="rp-table-wrap">
            <table className="rp-table">
              <thead>
                <tr>
                  <th>System</th>
                  <th>Type</th>
                  <th>Strengths</th>
                  <th>Deficiencies for Kenya</th>
                </tr>
              </thead>
              <tbody>
                {EXISTING_SYSTEMS.map(s => (
                  <tr key={s.name}>
                    <td>{s.name}</td>
                    <td><span className={`tag ${s.type === "Manual" ? "tag-red" : s.type === "Informal digital" ? "tag-gold" : "tag-green"}`}>{s.type}</span></td>
                    <td>{s.strengths}</td>
                    <td>{s.deficiencies}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="rp-prose" style={{ marginTop: 16 }}>
            <strong>Key finding:</strong> No existing system combines real-time booking, M-Pesa payment,
            NHIF integration, Swahili language support, and a Kenyan doctor database in a single,
            mobile-optimised platform. This gap is the core opportunity MediConnect KE addresses.
          </p>
        </div>

        {/* ── 2.6 Usability Criteria ── */}
        <div className="rp-section">
          <SectionHeader num="2.6" title="Usability Criteria" />
          <p className="rp-prose">
            The following criteria will be used to judge the success or failure of the MediConnect KE
            design throughout Parts 3, 4, and 5 of this project:
          </p>
          <div className="rp-criteria-grid">
            {CRITERIA.map(c => (
              <div key={c.name} className="rp-criterion">
                <div className="rp-criterion-icon">{c.icon}</div>
                <div>
                  <h4>{c.name}</h4>
                  <p>{c.desc}</p>
                  <div className="rp-criterion-target">{c.target}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 2.7 Interaction Design Principles ── */}
        <div className="rp-section">
          <SectionHeader num="2.7" title="Interaction Design Principles for Evaluation" />
          <p className="rp-prose">
            Three complementary frameworks will guide the evaluation of MediConnect KE's interface design.
            Select a tab to view the specific principles chosen from each framework:
          </p>
          <PrinciplesTabs />
        </div>

        {/* ── 2.8 Social & Technical Context ── */}
        <div className="rp-section">
          <SectionHeader num="2.8" title="Broader System Context" />
          <p className="rp-prose">
            MediConnect KE does not operate in isolation. It participates in a wider technical and social
            ecosystem that must be understood to design effectively:
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { color: "var(--green)", title: "Kenya Medical Practitioners & Dentists Council (KMPDC)", desc: "All doctors on the platform must be KMPDC-registered. The system will integrate KMPDC's public verification API to display verified badges." },
              { color: "var(--red)", title: "National Hospital Insurance Fund (NHIF)", desc: "NHIF covers over 7 million Kenyan contributors. Patients expect seamless NHIF deduction during booking. This requires integration with NHIF's member verification API." },
              { color: "var(--gold)", title: "Safaricom M-Pesa & Airtel Money", desc: "Over 85% of Kenyans use M-Pesa. The primary payment gateway must support Lipa Na M-Pesa STK push. Safaricom Daraja API will be used for this integration." },
              { color: "#1a4a8a", title: "Kenya Data Protection Act (2019)", desc: "All patient health data stored by MediConnect KE must comply with Kenya's Data Protection Act 2019 and the Health Act. Patient records are classified as sensitive personal data." },
              { color: "#555", title: "Hospital Partner Network", desc: "MediConnect KE partners with public and private hospitals including KNH, Aga Khan, MP Shah, The Nairobi Hospital, and Gertrude's Children's Hospital to provide real-time availability data." },
            ].map(item => (
              <div key={item.title} className="rp-org-card">
                <div className="rp-org-dot" style={{ background: item.color, width: 14, height: 14, marginTop: 3 }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13.5, color: "var(--ink)", marginBottom: 4 }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 2.9 Research Methodology ── */}
        <div className="rp-section">
          <SectionHeader num="2.9" title="Research Methodology & References" />

          <p className="rp-prose" style={{ marginBottom: 24 }}>
            The information gathered in Part 2 was collected through the following methods, each justified
            by its relevance to understanding the Kenyan healthcare appointment problem:
          </p>

          <div className="rp-grid-2" style={{ marginBottom: 32 }}>
            {[
              { icon: "📚", method: "Secondary Research", desc: "Review of Kenya Ministry of Health digital health reports (2023–2024), WHO Kenya health system assessments, NHIF annual reports, and academic papers on mHealth adoption in sub-Saharan Africa." },
              { icon: "🔬", method: "Competitive Analysis", desc: "Direct walkthrough evaluation of ZocDoc, Practo, and the KNH online portal against our defined usability criteria. Each system was tested for the same core task: booking an appointment." },
              { icon: "👁️", method: "Contextual Inquiry", desc: "On-site observations at Kenyatta National Hospital outpatient department and a private clinic in Westlands — noting queue behaviour, patient-receptionist interactions, and appointment management processes." },
              { icon: "🗣️", method: "User Interviews", desc: "Informal semi-structured interviews with 6 patients (ages 22–55) and 2 doctors about their pain points in the current appointment booking process. Sessions conducted in English and Swahili." },
            ].map(m => (
              <div key={m.method} className="rp-card">
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 24 }}>{m.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "var(--ink)", marginBottom: 6 }}>{m.method}</div>
                    <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>{m.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: "var(--green-deep)", marginBottom: 14 }}>
            References
          </h3>
          <div className="rp-card">
            {REFERENCES.map((ref, i) => (
              <div key={i} className="rp-ref">
                <span className="rp-ref-num">[{i + 1}]</span>
                <span>{ref}</span>
              </div>
            ))}
          </div>
        </div>

      </div>{/* end rp-body */}
    </div>
  );
}

export default Research;
