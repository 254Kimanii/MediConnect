import { useState, useEffect } from "react";
import About from "./About";
import Research from "./Research";
import Designs from "./Designs";


// ── Google Fonts ──────────────────────────────────────────────────────────────
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body { font-family: 'DM Sans', sans-serif; background: #f0f4f8; color: #1a2332; }

    :root {
      --navy:   #0d1f3c;
      --teal:   #0a7c6e;
      --teal2:  #0d9e8c;
      --gold:   #c9913a;
      --cream:  #faf8f4;
      --light:  #f0f4f8;
      --border: #dde4ed;
      --muted:  #6b7a8d;
      --red:    #e05252;
      --green:  #2da668;
    }

    .heading { font-family: 'Cormorant Garamond', serif; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--light); }
    ::-webkit-scrollbar-thumb { background: var(--teal); border-radius: 3px; }

    /* Animations */
    @keyframes fadeUp {
      from { opacity:0; transform:translateY(18px); }
      to   { opacity:1; transform:translateY(0); }
    }
    @keyframes pulse {
      0%,100% { transform:scale(1); }
      50%      { transform:scale(1.04); }
    }
    @keyframes shimmer {
      0%   { background-position:-400px 0; }
      100% { background-position: 400px 0; }
    }

    .fade-up { animation: fadeUp .45s ease both; }
    .fade-up-2 { animation: fadeUp .45s .1s ease both; }
    .fade-up-3 { animation: fadeUp .45s .2s ease both; }
    .fade-up-4 { animation: fadeUp .45s .3s ease both; }

    /* Buttons */
    .btn-primary {
      background: var(--teal); color: #fff; border: none;
      padding: 11px 24px; border-radius: 10px; font-size: 14px;
      font-weight: 600; cursor: pointer; font-family: 'DM Sans', sans-serif;
      transition: background .2s, transform .15s, box-shadow .2s;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-primary:hover { background: var(--teal2); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(10,124,110,.28); }

    .btn-outline {
      background: transparent; color: var(--teal); border: 1.5px solid var(--teal);
      padding: 10px 22px; border-radius: 10px; font-size: 14px;
      font-weight: 600; cursor: pointer; font-family: 'DM Sans', sans-serif;
      transition: all .2s; display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-outline:hover { background: var(--teal); color: #fff; }

    .btn-ghost {
      background: transparent; color: var(--muted); border: none;
      padding: 10px 16px; border-radius: 8px; font-size: 14px;
      font-weight: 500; cursor: pointer; font-family: 'DM Sans', sans-serif;
      transition: all .2s;
    }
    .btn-ghost:hover { background: rgba(10,124,110,.08); color: var(--teal); }

    /* Cards */
    .card {
      background: #fff; border-radius: 16px;
      border: 1px solid var(--border);
      box-shadow: 0 2px 12px rgba(13,31,60,.06);
    }

    /* Inputs */
    .input-field {
      width: 100%; padding: 11px 14px; border: 1.5px solid var(--border);
      border-radius: 10px; font-size: 14px; font-family: 'DM Sans', sans-serif;
      color: var(--navy); background: #fff; outline: none;
      transition: border-color .2s, box-shadow .2s;
    }
    .input-field:focus { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(10,124,110,.12); }

    /* Badge */
    .badge {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600;
    }
    .badge-teal { background: rgba(10,124,110,.1); color: var(--teal); }
    .badge-gold { background: rgba(201,145,58,.12); color: var(--gold); }
    .badge-red  { background: rgba(224,82,82,.1); color: var(--red); }
    .badge-green { background: rgba(45,166,104,.1); color: var(--green); }

    /* Stars */
    .star { color: #f5a623; }

    /* Modal backdrop */
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(13,31,60,.45);
      backdrop-filter: blur(4px); z-index: 1000;
      display: flex; align-items: center; justify-content: center; padding: 20px;
    }
    .modal-box {
      background: #fff; border-radius: 20px; width: 100%;
      max-width: 520px; max-height: 90vh; overflow-y: auto;
      box-shadow: 0 24px 60px rgba(13,31,60,.2);
    }

    /* Nav */
    .nav-link {
      color: var(--muted); text-decoration: none; font-size: 14px;
      font-weight: 500; padding: 6px 12px; border-radius: 8px;
      cursor: pointer; transition: all .2s;
    }
    .nav-link:hover, .nav-link.active { color: var(--teal); background: rgba(10,124,110,.07); }

    /* Sidebar item */
    .sidebar-item {
      display: flex; align-items: center; gap: 10px;
      padding: 10px 14px; border-radius: 10px; cursor: pointer;
      font-size: 14px; font-weight: 500; transition: all .2s;
      color: var(--muted); border: none; background: transparent;
      font-family: 'DM Sans', sans-serif; width: 100%; text-align: left;
    }
    .sidebar-item:hover { background: rgba(10,124,110,.07); color: var(--teal); }
    .sidebar-item.active { background: rgba(10,124,110,.12); color: var(--teal); font-weight: 600; }

    /* Calendar slots */
    .time-slot {
      padding: 8px 12px; border-radius: 8px; border: 1.5px solid var(--border);
      font-size: 13px; font-weight: 500; cursor: pointer; transition: all .2s;
      background: #fff; color: var(--navy); font-family: 'DM Sans', sans-serif;
    }
    .time-slot:hover { border-color: var(--teal); color: var(--teal); background: rgba(10,124,110,.05); }
    .time-slot.selected { border-color: var(--teal); background: var(--teal); color: #fff; }
    .time-slot.booked { background: #f5f5f5; color: #bbb; cursor: not-allowed; border-color: #e0e0e0; }

    /* Stat card */
    .stat-card {
      background: #fff; border-radius: 14px; padding: 20px 24px;
      border: 1px solid var(--border); box-shadow: 0 2px 8px rgba(13,31,60,.05);
    }

    /* Progress bar */
    .progress-bar {
      height: 6px; background: var(--border); border-radius: 3px; overflow: hidden;
    }
    .progress-fill {
      height: 100%; border-radius: 3px;
      background: linear-gradient(90deg, var(--teal), var(--teal2));
      transition: width .6s ease;
    }

    /* Notification dot */
    .notif-dot {
      width: 8px; height: 8px; background: var(--red);
      border-radius: 50%; position: absolute; top: 2px; right: 2px;
    }

    /* Avatar */
    .avatar {
      border-radius: 50%; object-fit: cover;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Cormorant Garamond', serif; font-weight: 700; color: #fff;
    }

    /* Search hero */
    .search-hero {
      background: linear-gradient(135deg, var(--navy) 0%, #163557 60%, #1a4a6e 100%);
      min-height: 320px; position: relative; overflow: hidden;
    }
    .search-hero::before {
      content: ''; position: absolute; inset: 0;
      background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    }

    /* Specialty chips */
    .spec-chip {
      padding: 8px 16px; border-radius: 20px; font-size: 13px;
      font-weight: 500; cursor: pointer; transition: all .2s;
      border: 1.5px solid var(--border); background: #fff; color: var(--navy);
    }
    .spec-chip:hover, .spec-chip.active {
      border-color: var(--teal); background: var(--teal); color: #fff;
    }

    /* Doctor card hover */
    .doctor-card { transition: transform .2s, box-shadow .2s; }
    .doctor-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(13,31,60,.1); }

    /* Divider */
    .divider { height: 1px; background: var(--border); margin: 0; }

    /* Tag */
    .tag {
      display: inline-block; padding: 4px 10px; border-radius: 6px;
      font-size: 12px; font-weight: 500; background: var(--light); color: var(--muted);
    }

    /* Appointment row */
    .appt-row {
      display: flex; align-items: center; gap: 14px;
      padding: 14px 0; border-bottom: 1px solid var(--border);
      transition: background .15s;
    }
    .appt-row:last-child { border-bottom: none; }
  `}</style>
);

// ── Data ──────────────────────────────────────────────────────────────────────
const DOCTORS = [
  {
    id: 1,
    name: "Dr. Amina Mwangi",
    specialty: "Cardiology",
    sub: "Interventional Cardiologist",
    hospital: "Nairobi Hospital",
    location: "Nairobi, Kenya",
    rating: 4.9,
    reviews: 214,
    experience: 14,
    price: 32500,
    available: true,
    nextSlot: "Today, 2:30 PM",
    img: null,
    initials: "AM",
    color: "#0a7c6e",
    education: "University of Nairobi Medical School",
    languages: ["English", "Swahili"],
    bio: "Dr. Mwangi is a board-certified cardiologist with over 14 years of experience treating complex cardiovascular conditions.",
    slots: {
      Mon: ["9:00","10:00","14:00","15:30"],
      Tue: ["10:30","11:00","16:00"],
      Wed: ["9:00","13:00","14:30"],
      Thu: ["10:00","15:00"],
      Fri: ["9:00","11:30","14:00"]
    }
  },
  {
    id: 2,
    name: "Dr. Brian Otieno",
    specialty: "General Practice",
    sub: "Family Medicine Physician",
    hospital: "Kenyatta National Hospital",
    location: "Nairobi, Kenya",
    rating: 4.7,
    reviews: 389,
    experience: 9,
    price: 15600,
    available: true,
    nextSlot: "Today, 3:00 PM",
    img: null,
    initials: "BO",
    color: "#1a4a6e",
    education: "Moi University School of Medicine",
    languages: ["English", "Swahili", "Luo"],
    bio: "Dr. Otieno provides compassionate primary care focusing on preventive medicine and chronic disease management.",
    slots: {
      Mon: ["8:00","9:00","10:00","14:00"],
      Tue: ["8:00","11:00","15:00","16:30"],
      Wed: ["9:30","10:30","14:00"],
      Thu: ["8:00","9:00","14:00","15:00"],
      Fri: ["8:00","10:00","13:00"]
    }
  },
  {
    id: 3,
    name: "Dr. Faith Njeri",
    specialty: "Dermatology",
    sub: "Cosmetic Dermatologist",
    hospital: "Aga Khan University Hospital",
    location: "Nairobi, Kenya",
    rating: 4.8,
    reviews: 156,
    experience: 11,
    price: 23400,
    available: true,
    nextSlot: "Tomorrow, 10:00 AM",
    img: null,
    initials: "FN",
    color: "#7b3fa0",
    education: "University of Nairobi",
    languages: ["English", "Swahili"],
    bio: "Dr. Njeri specialises in both medical and cosmetic dermatology including acne and skin treatments.",
    slots: {
      Mon: ["10:00","11:00","15:00"],
      Tue: ["9:00","14:00","16:00"],
      Wed: [],
      Thu: ["10:00","11:30","15:30"],
      Fri: ["9:00","10:30","14:00","16:00"]
    }
  },
  {
    id: 4,
    name: "Dr. Grace Wanjiku",
    specialty: "Pediatrics",
    sub: "Paediatric Specialist",
    hospital: "Gertrude’s Children’s Hospital",
    location: "Nairobi, Kenya",
    rating: 4.9,
    reviews: 302,
    experience: 16,
    price: 26000,
    available: false,
    nextSlot: "Thu, 9:00 AM",
    img: null,
    initials: "GW",
    color: "#c9913a",
    education: "University of Nairobi Medical School",
    languages: ["English", "Swahili"],
    bio: "Dr. Wanjiku is a dedicated paediatrician known for her warm, family-friendly care.",
    slots: {
      Mon: [],
      Tue: ["9:00","10:30"],
      Wed: ["9:00","14:00"],
      Thu: ["9:00","10:00","14:00","15:30"],
      Fri: ["9:00","11:00"]
    }
  },
  {
    id: 5,
    name: "Dr. Kevin Kiptoo",
    specialty: "Orthopedics",
    sub: "Sports Medicine Surgeon",
    hospital: "Moi Teaching and Referral Hospital",
    location: "Eldoret, Kenya",
    rating: 4.6,
    reviews: 98,
    experience: 12,
    price: 39000,
    available: true,
    nextSlot: "Today, 4:00 PM",
    img: null,
    initials: "KK",
    color: "#2a6496",
    education: "Moi University School of Medicine",
    languages: ["English", "Swahili", "Kalenjin"],
    bio: "Dr. Kiptoo specialises in sports injuries and orthopaedic surgery.",
    slots: {
      Mon: ["11:00","14:00","16:00"],
      Tue: ["10:00","15:00"],
      Wed: ["9:00","11:00","14:30"],
      Thu: ["10:00","16:00"],
      Fri: ["11:00","14:00"]
    }
  },
  {
    id: 6,
    name: "Dr. Mercy Atieno",
    specialty: "Gynecology",
    sub: "Obstetrics & Gynaecology",
    hospital: "Nairobi Women’s Hospital",
    location: "Nairobi, Kenya",
    rating: 4.8,
    reviews: 271,
    experience: 18,
    price: 28600,
    available: true,
    nextSlot: "Tomorrow, 11:00 AM",
    img: null,
    initials: "MA",
    color: "#b05470",
    education: "University of Nairobi Medical School",
    languages: ["English", "Swahili", "Luo"],
    bio: "Dr. Atieno specialises in high-risk pregnancies and women’s health.",
    slots: {
      Mon: ["9:00","10:00","14:00"],
      Tue: ["9:30","15:00"],
      Wed: ["10:00","11:00","14:00","15:30"],
      Thu: ["9:00","14:00"],
      Fri: ["10:00","11:30"]
    }
  }
];

const SPECIALTIES = ["All", "General Practice", "Cardiology", "Dermatology", "Pediatrics", "Orthopedics", "Gynecology"];

const PATIENT_APPOINTMENTS = [
  { id: 1, doctor: "Dr. Amina Mwangi", specialty: "Cardiology", date: "Mon, 28 Apr 2026", time: "2:30 PM", hospital: "Nairobi Hospital", status: "confirmed", type: "In-person" },
  { id: 2, doctor: "Dr. Brian Otieno", specialty: "General Practice", date: "Fri, 2 May 2026", time: "9:00 AM", hospital: "Kenyatta National Hospital", status: "confirmed", type: "In-person" },
  { id: 3, doctor: "Dr. Faith Njeri", specialty: "Dermatology", date: "Mon, 7 Apr 2026", time: "10:00 AM", hospital: "Aga Khan University Hospital", status: "completed", type: "In-person" },
  { id: 4, doctor: "Dr. Grace Wanjiku", specialty: "Pediatrics", date: "Tue, 25 Mar 2026", time: "9:00 AM", hospital: "Gertrude’s Children’s Hospital", status: "completed", type: "In-person" },
];

const DOCTOR_APPOINTMENTS = [
  { id: 1, patient: "James Mwangi", age: 34, time: "9:00 AM", type: "Follow-up", status: "checked-in", issue: "Hypertension review" },
  { id: 2, patient: "Mary Wanjiku", age: 28, time: "10:00 AM", type: "New Patient", status: "waiting", issue: "Chest pain evaluation" },
  { id: 3, patient: "Peter Odhiambo", age: 52, time: "11:30 AM", type: "Consultation", status: "scheduled", issue: "ECG results review" },
  { id: 4, patient: "Grace Achieng", age: 45, time: "2:00 PM", type: "Follow-up", status: "scheduled", issue: "Post-surgery checkup" },
  { id: 5, patient: "Stephen Kipchoge", age: 61, time: "3:30 PM", type: "Consultation", status: "scheduled", issue: "Shortness of breath" },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
const Stars = ({ n }) => "★".repeat(Math.floor(n)) + (n % 1 >= .5 ? "½" : "");
const Avatar = ({ initials, color, size = 44 }) => (
  <div className="avatar" style={{ width: size, height: size, minWidth: size, background: color, fontSize: size * .36 }}>
    {initials}
  </div>
);

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar({ view, setView, user, setUser }) {
  return (
    <nav style={{ background: "#fff", borderBottom: "1px solid var(--border)", position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", gap: 8 }}>
        {/* Logo */}
        <div onClick={() => setView("home")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", marginRight: 32 }}>
          <div style={{ width: 36, height: 36, background: "var(--teal)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontSize: 18 }}>✚</span>
          </div>
          <span className="heading" style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)" }}>MediConnect</span>
        </div>

        {/* Nav links */}
        <span className={`nav-link ${view === "search" ? "active" : ""}`} onClick={() => setView("search")}>Find Doctors</span>
        <span className={`nav-link ${view === "hospital" ? "active" : ""}`} onClick={() => setView("hospital")}>Hospital</span>
        <span className={`nav-link ${view === "services" ? "active" : ""}`} onClick={() => setView("services")}>Services</span>

        <span className={`nav-link ${view === "about" ? "active" : ""}`} onClick={() => setView("about")}>About</span>
        <span className={`nav-link ${view === "research" ? "active" : ""}`} onClick={() => setView("research")}>Research</span>
        <span className={`nav-link ${view === "designs" ? "active" : ""}`} onClick={() => setView("designs")}>Designs</span>

        <div style={{ flex: 1 }} />

        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button className="btn-ghost" onClick={() => setView(user.role === "patient" ? "patient-dash" : "doctor-dash")}
              style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Avatar initials={user.initials} color={user.role === "patient" ? "var(--teal)" : "var(--navy)"} size={32} />
              <span style={{ fontSize: 14, color: "var(--navy)", fontWeight: 600 }}>{user.name}</span>
            </button>
            <button className="btn-ghost" onClick={() => setUser(null)} style={{ color: "var(--red)", fontSize: 13 }}>Logout</button>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn-ghost" onClick={() => setView("login")}>Log in</button>
            <button className="btn-primary" onClick={() => setView("login")}>Sign up</button>
          </div>
        )}
      </div>
    </nav>
  );
}

// ── Home Page ─────────────────────────────────────────────────────────────────
function HomePage({ setView, setSearchQuery }) {
  const [query, setQuery] = useState("");
  const [spec, setSpec] = useState("");

  const handleSearch = () => { setSearchQuery({ query, spec }); setView("search"); };

  return (
    <div>
      {/* Hero */}
      <div className="search-hero" style={{ padding: "60px 24px 80px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <div className="fade-up badge badge-teal" style={{ marginBottom: 16, fontSize: 13 }}>
            🏥 Trusted by 50,000+ patients across Kenya
          </div>
          <h1 className="heading fade-up-2" style={{ fontSize: "clamp(32px,5vw,54px)", fontWeight: 700, color: "#fff", lineHeight: 1.2, marginBottom: 16 }}>
            Quality Healthcare,<br />Right at Your Fingertips
          </h1>
          <p className="fade-up-3" style={{ color: "rgba(255,255,255,.72)", fontSize: 17, marginBottom: 36, lineHeight: 1.6 }}>
            Find and book appointments with the best doctors near you — instantly.
          </p>

          {/* Search bar */}
          <div className="fade-up-4 card" style={{ display: "flex", gap: 0, borderRadius: 14, overflow: "hidden", boxShadow: "0 12px 40px rgba(0,0,0,.2)" }}>
            <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 16px", borderRight: "1px solid var(--border)", gap: 10 }}>
              <span style={{ fontSize: 18 }}>🔍</span>
              <input className="input-field" value={query} onChange={e => setQuery(e.target.value)}
                placeholder="Doctor name, specialty..." style={{ border: "none", boxShadow: "none", padding: "16px 0" }}
                onKeyDown={e => e.key === "Enter" && handleSearch()} />
            </div>
            <div style={{ display: "flex", alignItems: "center", padding: "0 16px", borderRight: "1px solid var(--border)", gap: 10 }}>
              <span style={{ fontSize: 18 }}>📍</span>
              <span style={{ fontSize: 14, color: "var(--muted)", whiteSpace: "nowrap" }}>Nairobi, Kenya</span>
            </div>
            <button className="btn-primary" onClick={handleSearch}
              style={{ borderRadius: 0, padding: "0 28px", fontSize: 15 }}>Search</button>
          </div>

          {/* Quick specialties */}
          <div className="fade-up-4" style={{ display: "flex", gap: 8, marginTop: 20, justifyContent: "center", flexWrap: "wrap" }}>
            {SPECIALTIES.slice(1).map(s => (
              <button key={s} onClick={() => { setSearchQuery({ query: "", spec: s }); setView("search"); }}
                style={{ padding: "6px 14px", borderRadius: 20, fontSize: 13, border: "1px solid rgba(255,255,255,.3)", background: "rgba(255,255,255,.1)", color: "rgba(255,255,255,.85)", cursor: "pointer", transition: "all .2s", fontFamily: "'DM Sans',sans-serif" }}
                onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,.2)"; }}
                onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,.1)"; }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background: "var(--teal)", padding: "20px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 24, textAlign: "center" }}>
          {[["200+", "Verified Doctors"],["50K+", "Patients Served"],["15+", "Specialties"],["4.8★", "Average Rating"]].map(([val, label]) => (
            <div key={label}>
              <div className="heading" style={{ fontSize: 28, fontWeight: 700, color: "#fff" }}>{val}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,.75)", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 24px" }}>
        <h2 className="heading fade-up" style={{ fontSize: 36, textAlign: "center", color: "var(--navy)", marginBottom: 8 }}>How MediConnect Works</h2>
        <p style={{ textAlign: "center", color: "var(--muted)", marginBottom: 48, fontSize: 15 }}>Book your appointment in three simple steps</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
          {[
            { icon: "🔍", step: "01", title: "Search", desc: "Browse our network of verified doctors by specialty, location, or availability." },
            { icon: "📅", step: "02", title: "Book", desc: "Choose a time slot that works for you and confirm your appointment instantly." },
            { icon: "🏥", step: "03", title: "Visit", desc: "See your doctor in-person. Your full medical history is already with them." },
          ].map(({ icon, step, title, desc }) => (
            <div key={step} className="card" style={{ padding: 28, textAlign: "center" }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{icon}</div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: "var(--teal)", marginBottom: 8 }}>STEP {step}</div>
              <h3 className="heading" style={{ fontSize: 22, color: "var(--navy)", marginBottom: 10 }}>{title}</h3>
              <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Doctors */}
      <div style={{ background: "var(--cream)", padding: "64px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 36 }}>
            <div>
              <h2 className="heading" style={{ fontSize: 34, color: "var(--navy)" }}>Top-Rated Doctors</h2>
              <p style={{ color: "var(--muted)", fontSize: 14 }}>Highly reviewed by patients like you</p>
            </div>
            <button className="btn-outline" onClick={() => setView("search")}>View All →</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 20 }}>
            {DOCTORS.slice(0,3).map(doc => <DoctorCard key={doc.id} doc={doc} setView={() => {}} compact />)}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: "var(--navy)", color: "rgba(255,255,255,.6)", textAlign: "center", padding: "32px 24px", fontSize: 13 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 12 }}>
          <span style={{ fontSize: 20 }}>✚</span>
          <span className="heading" style={{ fontSize: 20, color: "#fff" }}>MediConnect</span>
        </div>
        <p>© 2026 MediConnect Health Systems · Nairobi, Kenya · Built with ❤ for better healthcare</p>
      </footer>
    </div>
  );
}

// ── Doctor Card ───────────────────────────────────────────────────────────────
function DoctorCard({ doc, onSelect, compact }) {
  return (
    <div className="card doctor-card" style={{ padding: 20, cursor: onSelect ? "pointer" : "default" }} onClick={() => onSelect && onSelect(doc)}>
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
        <Avatar initials={doc.initials} color={doc.color} size={52} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 15, color: "var(--navy)" }}>{doc.name}</div>
          <div style={{ fontSize: 13, color: "var(--teal)", marginTop: 2 }}>{doc.specialty}</div>
          <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 1 }}>{doc.sub}</div>
        </div>
        <div className={`badge ${doc.available ? "badge-green" : "badge-red"}`} style={{ whiteSpace: "nowrap", fontSize: 11 }}>
          {doc.available ? "● Available" : "● Busy"}
        </div>
      </div>

      <div style={{ marginTop: 14, display: "flex", gap: 16, fontSize: 13, color: "var(--muted)" }}>
        <span><span className="star">★</span> {doc.rating} <span style={{ color: "#bbb" }}>({doc.reviews})</span></span>
        <span>· {doc.experience} yrs exp</span>
      </div>

      <div style={{ marginTop: 10, fontSize: 12, color: "var(--muted)" }}>📍 {doc.hospital}</div>

      {!compact && (
        <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>Next available</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{doc.nextSlot}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>Consultation fee</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "var(--teal)" }}>Ksh.  {doc.price}</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Search Page ───────────────────────────────────────────────────────────────
function SearchPage({ searchQuery, setSelectedDoctor, setView }) {
  const [spec, setSpec] = useState(searchQuery?.spec || "All");
  const [query, setQuery] = useState(searchQuery?.query || "");
  const [sortBy, setSortBy] = useState("rating");
  const [availOnly, setAvailOnly] = useState(false);

  const filtered = DOCTORS
    .filter(d => spec === "All" || d.specialty === spec)
    .filter(d => !query || d.name.toLowerCase().includes(query.toLowerCase()) || d.specialty.toLowerCase().includes(query.toLowerCase()))
    .filter(d => !availOnly || d.available)
    .sort((a, b) => sortBy === "rating" ? b.rating - a.rating : sortBy === "price" ? a.price - b.price : b.experience - a.experience);

  const handleSelect = (doc) => { setSelectedDoctor(doc); setView("doctor"); };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>
      <h2 className="heading" style={{ fontSize: 30, color: "var(--navy)", marginBottom: 6 }}>Find a Doctor</h2>
      <p style={{ color: "var(--muted)", marginBottom: 24, fontSize: 14 }}>{filtered.length} doctors found</p>

      {/* Search + Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <input className="input-field" value={query} onChange={e => setQuery(e.target.value)}
          placeholder="Search name or specialty..." style={{ flex: 1, minWidth: 200, maxWidth: 360 }} />
        <select className="input-field" value={sortBy} onChange={e => setSortBy(e.target.value)}
          style={{ maxWidth: 180 }}>
          <option value="rating">Sort: Rating</option>
          <option value="price">Sort: Price (low)</option>
          <option value="experience">Sort: Experience</option>
        </select>
        <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, cursor: "pointer", padding: "0 4px" }}>
          <input type="checkbox" checked={availOnly} onChange={e => setAvailOnly(e.target.checked)} />
          Available today
        </label>
      </div>

      {/* Specialty chips */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap" }}>
        {SPECIALTIES.map(s => (
          <button key={s} className={`spec-chip ${spec === s ? "active" : ""}`} onClick={() => setSpec(s)}>{s}</button>
        ))}
      </div>

      {/* Results */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
        {filtered.map(doc => (
          <div key={doc.id} className="card doctor-card" style={{ padding: 22, cursor: "pointer" }} onClick={() => handleSelect(doc)}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <Avatar initials={doc.initials} color={doc.color} size={54} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "var(--navy)" }}>{doc.name}</div>
                <div style={{ fontSize: 13, color: "var(--teal)", marginTop: 2 }}>{doc.specialty}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{doc.sub}</div>
              </div>
              <div className={`badge ${doc.available ? "badge-green" : "badge-red"}`} style={{ fontSize: 11 }}>
                {doc.available ? "● Available" : "● Busy"}
              </div>
            </div>

            <div style={{ marginTop: 14, display: "flex", gap: 14, fontSize: 13, color: "var(--muted)" }}>
              <span><span className="star">★</span> {doc.rating} ({doc.reviews})</span>
              <span>· {doc.experience} yrs exp</span>
            </div>
            <div style={{ marginTop: 6, fontSize: 12, color: "var(--muted)" }}>📍 {doc.hospital}</div>
            <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
              {doc.languages.map(l => <span key={l} className="tag">{l}</span>)}
            </div>

            <div className="divider" style={{ margin: "14px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>Next available</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{doc.nextSlot}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>Fee</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "var(--teal)" }}>Ksh.  {doc.price}</div>
              </div>
            </div>
            <button className="btn-primary" style={{ width: "100%", marginTop: 14, justifyContent: "center" }}>
              Book Appointment
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 60, color: "var(--muted)" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
            <div style={{ fontSize: 16 }}>No doctors found. Try adjusting your filters.</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Booking Modal ─────────────────────────────────────────────────────────────
function BookingModal({ doctor, onClose, onConfirm }) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const [day, setDay] = useState("Mon");
  const [slot, setSlot] = useState(null);
  const [step, setStep] = useState(1); // 1=pick time, 2=details, 3=confirmed
  const [notes, setNotes] = useState("");
  const [type, setType] = useState("In-person");

  const slots = doctor.slots[day] || [];

  if (step === 3) return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" style={{ padding: 40, textAlign: "center" }} onClick={e => e.stopPropagation()}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
        <h3 className="heading" style={{ fontSize: 28, color: "var(--navy)", marginBottom: 8 }}>Appointment Confirmed!</h3>
        <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 24 }}>
          Your appointment with <strong>{doctor.name}</strong> on <strong>{day}, {slot}</strong> is confirmed.
          A reminder will be sent to your email.
        </p>
        <div className="card" style={{ padding: 18, textAlign: "left", marginBottom: 24 }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <Avatar initials={doctor.initials} color={doctor.color} size={44} />
            <div>
              <div style={{ fontWeight: 700, color: "var(--navy)" }}>{doctor.name}</div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>{day} · {slot} · {type}</div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>📍 {doctor.hospital}</div>
            </div>
          </div>
        </div>
        <button className="btn-primary" onClick={onClose} style={{ width: "100%", justifyContent: "center" }}>Done</button>
      </div>
    </div>
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div style={{ padding: "24px 28px 18px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 className="heading" style={{ fontSize: 22, color: "var(--navy)" }}>Book Appointment</h3>
            <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>with {doctor.name}</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "var(--muted)" }}>✕</button>
        </div>

        <div style={{ padding: "24px 28px" }}>
          {/* Doctor summary */}
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 24, padding: 14, background: "var(--light)", borderRadius: 12 }}>
            <Avatar initials={doctor.initials} color={doctor.color} size={40} />
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "var(--navy)" }}>{doctor.name}</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>{doctor.specialty} · Ksh.  {doctor.price.toLocaleString()}</div>
            </div>
          </div>

          {step === 1 && <>
            {/* Visit type */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", display: "block", marginBottom: 8 }}>Visit Type</label>
              <div style={{ display: "flex", gap: 10 }}>
                {["In-person", "Telehealth"].map(t => (
                  <button key={t} onClick={() => setType(t)}
                    style={{ flex: 1, padding: "10px", borderRadius: 10, border: `1.5px solid ${type === t ? "var(--teal)" : "var(--border)"}`, background: type === t ? "rgba(10,124,110,.07)" : "#fff", color: type === t ? "var(--teal)" : "var(--navy)", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                    {t === "In-person" ? "🏥" : "💻"} {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Day selector */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", display: "block", marginBottom: 8 }}>Select Day</label>
              <div style={{ display: "flex", gap: 8 }}>
                {days.map(d => (
                  <button key={d} onClick={() => { setDay(d); setSlot(null); }}
                    style={{ flex: 1, padding: "8px 4px", borderRadius: 10, border: `1.5px solid ${day === d ? "var(--teal)" : "var(--border)"}`, background: day === d ? "var(--teal)" : "#fff", color: day === d ? "#fff" : "var(--navy)", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Time slots */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", display: "block", marginBottom: 10 }}>Available Times</label>
              {slots.length === 0
                ? <div style={{ padding: "20px", textAlign: "center", color: "var(--muted)", fontSize: 14, background: "var(--light)", borderRadius: 10 }}>No slots available on {day}</div>
                : <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {slots.map(s => (
                      <button key={s} className={`time-slot ${slot === s ? "selected" : ""}`} onClick={() => setSlot(s)}>{s}</button>
                    ))}
                  </div>
              }
            </div>

            <button className="btn-primary" disabled={!slot} onClick={() => setStep(2)}
              style={{ width: "100%", justifyContent: "center", opacity: slot ? 1 : .5 }}>
              Continue →
            </button>
          </>}

          {step === 2 && <>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", display: "block", marginBottom: 8 }}>Reason for visit</label>
              <textarea className="input-field" value={notes} onChange={e => setNotes(e.target.value)}
                placeholder="Briefly describe your symptoms or reason for visit..." rows={3}
                style={{ resize: "vertical" }} />
            </div>
            <div className="card" style={{ padding: 16, marginBottom: 20, background: "var(--light)", border: "none" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", marginBottom: 10 }}>Appointment Summary</div>
              {[["Doctor", doctor.name], ["Day & Time", `${day} · ${slot}`], ["Type", type], ["Fee", `Ksh.  ${doctor.price.toLocaleString()}`], ["Hospital", doctor.hospital]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                  <span style={{ color: "var(--muted)" }}>{k}</span>
                  <span style={{ color: "var(--navy)", fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-outline" onClick={() => setStep(1)} style={{ flex: 1, justifyContent: "center" }}>← Back</button>
              <button className="btn-primary" onClick={() => setStep(3)} style={{ flex: 2, justifyContent: "center" }}>Confirm Booking ✓</button>
            </div>
          </>}
        </div>
      </div>
    </div>
  );
}

// ── Doctor Profile Page ───────────────────────────────────────────────────────
function DoctorProfilePage({ doctor, setView, user }) {
  const [booking, setBooking] = useState(false);
  const [tab, setTab] = useState("about");

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>
      <button className="btn-ghost" onClick={() => setView("search")} style={{ marginBottom: 20, color: "var(--teal)" }}>← Back to Search</button>

      {/* Profile header */}
      <div className="card" style={{ padding: 28, marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start" }}>
          <Avatar initials={doctor.initials} color={doctor.color} size={88} />
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <h1 className="heading" style={{ fontSize: 30, color: "var(--navy)" }}>{doctor.name}</h1>
              <span className="badge badge-teal">✓ Verified</span>
            </div>
            <div style={{ fontSize: 16, color: "var(--teal)", marginTop: 4 }}>{doctor.specialty} · {doctor.sub}</div>
            <div style={{ fontSize: 14, color: "var(--muted)", marginTop: 4 }}>📍 {doctor.hospital} · {doctor.location}</div>
            <div style={{ display: "flex", gap: 20, marginTop: 14, flexWrap: "wrap" }}>
              {[["★ " + doctor.rating, doctor.reviews + " reviews"], [doctor.experience + " yrs", "Experience"], ["Ksh. " + doctor.price, "Consult fee"]].map(([v, l]) => (
                <div key={l}>
                  <div style={{ fontWeight: 700, fontSize: 16, color: "var(--navy)" }}>{v}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
              {doctor.languages.map(l => <span key={l} className="badge badge-teal">{l}</span>)}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 180 }}>
            <div className={`badge ${doctor.available ? "badge-green" : "badge-red"}`} style={{ justifyContent: "center", padding: "8px 16px", fontSize: 13 }}>
              {doctor.available ? "● Available Today" : "● Currently Busy"}
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)", textAlign: "center" }}>Next: {doctor.nextSlot}</div>
            <button className="btn-primary" onClick={() => user ? setBooking(true) : setView("login")}
              style={{ justifyContent: "center" }}>📅 Book Appointment</button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20, borderBottom: "2px solid var(--border)", paddingBottom: 0 }}>
        {["about", "schedule", "reviews"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: "10px 20px", border: "none", background: "none", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: tab === t ? 700 : 500, color: tab === t ? "var(--teal)" : "var(--muted)", borderBottom: `2px solid ${tab === t ? "var(--teal)" : "transparent"}`, marginBottom: -2, transition: "all .2s", textTransform: "capitalize" }}>
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === "about" && (
        <div className="card" style={{ padding: 28 }}>
          <h3 className="heading" style={{ fontSize: 22, color: "var(--navy)", marginBottom: 14 }}>About</h3>
          <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.8, marginBottom: 24 }}>{doctor.bio}</p>
          <div className="divider" style={{ marginBottom: 24 }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--teal)", letterSpacing: 1, marginBottom: 6 }}>EDUCATION</div>
              <div style={{ fontSize: 14, color: "var(--navy)" }}>{doctor.education}</div>
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--teal)", letterSpacing: 1, marginBottom: 6 }}>SPECIALTY</div>
              <div style={{ fontSize: 14, color: "var(--navy)" }}>{doctor.specialty}</div>
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--teal)", letterSpacing: 1, marginBottom: 6 }}>HOSPITAL</div>
              <div style={{ fontSize: 14, color: "var(--navy)" }}>{doctor.hospital}</div>
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--teal)", letterSpacing: 1, marginBottom: 6 }}>LANGUAGES</div>
              <div style={{ fontSize: 14, color: "var(--navy)" }}>{doctor.languages.join(", ")}</div>
            </div>
          </div>
        </div>
      )}

      {tab === "schedule" && (
        <div className="card" style={{ padding: 28 }}>
          <h3 className="heading" style={{ fontSize: 22, color: "var(--navy)", marginBottom: 20 }}>Weekly Availability</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {Object.entries(doctor.slots).map(([day, slots]) => (
              <div key={day} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 40, fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>{day}</div>
                {slots.length === 0
                  ? <span style={{ fontSize: 13, color: "var(--muted)" }}>Not available</span>
                  : <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {slots.map(s => <span key={s} className="time-slot" style={{ cursor: "default" }}>{s}</span>)}
                    </div>
                }
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "reviews" && (
        <div className="card" style={{ padding: 28 }}>
          <div style={{ display: "flex", gap: 32, marginBottom: 24, alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <div className="heading" style={{ fontSize: 56, color: "var(--navy)", lineHeight: 1 }}>{doctor.rating}</div>
              <div style={{ color: "#f5a623", fontSize: 20 }}>{"★".repeat(5)}</div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>{doctor.reviews} reviews</div>
            </div>
            <div style={{ flex: 1 }}>
              {[["Bedside manner", 98], ["Wait time", 85], ["Staff friendliness", 92], ["Overall experience", 95]].map(([label, pct]) => (
                <div key={label} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                    <span style={{ color: "var(--navy)" }}>{label}</span>
                    <span style={{ color: "var(--teal)", fontWeight: 600 }}>{pct}%</span>
                  </div>
                  <div className="progress-bar"><div className="progress-fill" style={{ width: pct + "%" }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="divider" style={{ marginBottom: 20 }} />
          {[{ name: "Kamau N.", date: "Apr 2026", text: "Absolutely wonderful experience. Dr. " + doctor.name.split(" ").pop() + " took time to explain everything clearly.", rating: 5 },
            { name: "Atieno O.", date: "Mar 2026", text: "Very professional and knowledgeable. The clinic was clean and I was seen promptly.", rating: 5 },
            { name: "Odhiambo J.", date: "Feb 2026", text: "Great doctor. Highly recommend for anyone needing a specialist in this field.", rating: 4 }].map((r, i) => (
            <div key={i} style={{ marginBottom: 20, paddingBottom: 20, borderBottom: i < 2 ? "1px solid var(--border)" : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "var(--navy)" }}>{r.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{r.date}</div>
              </div>
              <div style={{ color: "#f5a623", marginBottom: 6 }}>{"★".repeat(r.rating)}</div>
              <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.7 }}>{r.text}</p>
            </div>
          ))}
        </div>
      )}

      {booking && <BookingModal doctor={doctor} onClose={() => setBooking(false)} onConfirm={() => setBooking(false)} />}
    </div>
  );
}

// ── Patient Dashboard ─────────────────────────────────────────────────────────
function PatientDashboard({ user, setView }) {
  const [tab, setTab] = useState("upcoming");
  const upcoming = PATIENT_APPOINTMENTS.filter(a => a.status === "confirmed");
  const past     = PATIENT_APPOINTMENTS.filter(a => a.status === "completed");

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 64px)" }}>
      {/* Sidebar */}
      <div style={{ width: 230, background: "#fff", borderRight: "1px solid var(--border)", padding: "24px 16px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", marginBottom: 24 }}>
          <Avatar initials={user.initials} color="var(--teal)" size={40} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: "var(--navy)" }}>{user.name}</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Patient</div>
          </div>
        </div>
        {[["📅", "Appointments", "upcoming"], ["📋", "Medical Records", "records"], ["💊", "Prescriptions", "rx"], ["⚙️", "Settings", "settings"]].map(([icon, label, key]) => (
          <button key={key} className={`sidebar-item ${tab === key ? "active" : ""}`} onClick={() => setTab(key)}>
            <span>{icon}</span>{label}
          </button>
        ))}
        <div style={{ marginTop: 16 }}>
          <button className="sidebar-item" onClick={() => setView("search")}><span>🔍</span>Find Doctor</button>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: "32px 28px", background: "var(--light)", overflowY: "auto" }}>
        <h2 className="heading" style={{ fontSize: 28, color: "var(--navy)", marginBottom: 24 }}>
          {tab === "upcoming" ? "My Appointments" : tab === "records" ? "Medical Records" : tab === "rx" ? "Prescriptions" : "Settings"}
        </h2>

        {(tab === "upcoming") && <>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))", gap: 16, marginBottom: 28 }}>
            {[["📅", upcoming.length, "Upcoming"],["✅", past.length, "Completed"],["💊", "3", "Prescriptions"],["📄", "5", "Records"]].map(([icon, val, label]) => (
              <div key={label} className="stat-card">
                <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
                <div className="heading" style={{ fontSize: 28, color: "var(--navy)" }}>{val}</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Upcoming */}
          <div className="card" style={{ padding: 24, marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 className="heading" style={{ fontSize: 20, color: "var(--navy)" }}>Upcoming Appointments</h3>
              <button className="btn-primary" style={{ fontSize: 13 }} onClick={() => setView("search")}>+ New</button>
            </div>
            {upcoming.length === 0
              ? <div style={{ textAlign: "center", padding: 32, color: "var(--muted)" }}>No upcoming appointments</div>
              : upcoming.map(a => (
                <div key={a.id} className="appt-row">
                  <div style={{ width: 48, height: 48, background: "rgba(10,124,110,.1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📅</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "var(--navy)" }}>{a.doctor}</div>
                    <div style={{ fontSize: 13, color: "var(--muted)" }}>{a.specialty} · {a.type}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>📍 {a.hospital}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{a.date}</div>
                    <div style={{ fontSize: 13, color: "var(--teal)" }}>{a.time}</div>
                    <span className="badge badge-green" style={{ marginTop: 4, fontSize: 11 }}>Confirmed</span>
                  </div>
                </div>
              ))
            }
          </div>

          {/* Past */}
          <div className="card" style={{ padding: 24 }}>
            <h3 className="heading" style={{ fontSize: 20, color: "var(--navy)", marginBottom: 20 }}>Past Visits</h3>
            {past.map(a => (
              <div key={a.id} className="appt-row">
                <div style={{ width: 48, height: 48, background: "var(--light)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>✅</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--navy)" }}>{a.doctor}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>{a.specialty} · {a.type}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>{a.date}</div>
                  <span className="badge" style={{ background: "var(--light)", color: "var(--muted)", marginTop: 4, fontSize: 11 }}>Completed</span>
                </div>
              </div>
            ))}
          </div>
        </>}

        {tab === "records" && (
          <div className="card" style={{ padding: 28 }}>
            {[{ title: "Blood Test Results", date: "10 Apr 2026", doctor: "Dr. Brian Otieno", icon: "🩸" },
              { title: "Chest X-Ray Report", date: "25 Mar 2026", doctor: "Dr. Amina Mwangi", icon: "🫁" },
              { title: "ECG Report", date: "12 Feb 2026", doctor: "Dr. Amina Mwangi", icon: "❤️" },
              { title: "Allergy Test", date: "5 Jan 2026", doctor: "Dr. Faith Njeri", icon: "💉" },
              { title: "Annual Physical", date: "20 Dec 2025", doctor: "Dr. Brian Otieno", icon: "📋" }].map((r, i) => (
              <div key={i} className="appt-row">
                <div style={{ width: 48, height: 48, background: "var(--light)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{r.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "var(--navy)" }}>{r.title}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>{r.doctor}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>{r.date}</div>
                  <button className="btn-outline" style={{ padding: "4px 12px", fontSize: 12, marginTop: 4 }}>View</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "rx" && (
          <div className="card" style={{ padding: 28 }}>
            {[{ name: "Metformin 500mg", dosage: "Twice daily", refills: 2, doc: "Dr. Brian Otieno", expires: "30 Jun 2026" },
              { name: "Lisinopril 10mg", dosage: "Once daily", refills: 1, doc: "Dr. Amina Mwangi", expires: "15 May 2026" },
              { name: "Vitamin D3 1000IU", dosage: "Once daily", refills: 5, doc: "Dr. Brian Otieno", expires: "31 Dec 2026" }].map((rx, i) => (
              <div key={i} style={{ padding: "18px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: "var(--navy)" }}>💊 {rx.name}</div>
                    <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>{rx.dosage} · Prescribed by {rx.doc}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>Expires: {rx.expires}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="badge badge-teal">{rx.refills} refills left</div>
                    <button className="btn-primary" style={{ marginTop: 8, fontSize: 12, padding: "6px 14px" }}>Request Refill</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "settings" && (
          <div className="card" style={{ padding: 28, maxWidth: 500 }}>
            <h3 className="heading" style={{ fontSize: 20, color: "var(--navy)", marginBottom: 20 }}>Profile Settings</h3>
            {[["Full Name", user.name], ["Email", user.email], ["Phone", "+254 712 345678"], ["Date of Birth", "15 Jan 1990"], ["Blood Group", "O+"]].map(([label, val]) => (
              <div key={label} style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", display: "block", marginBottom: 6 }}>{label}</label>
                <input className="input-field" defaultValue={val} />
              </div>
            ))}
            <button className="btn-primary" style={{ marginTop: 8 }}>Save Changes</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Doctor Dashboard ──────────────────────────────────────────────────────────
function DoctorDashboard({ user }) {
  const [tab, setTab] = useState("today");
  const today = DOCTOR_APPOINTMENTS;

  const statusColor = { "checked-in": "badge-green", waiting: "badge-gold", scheduled: "badge-teal" };

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 64px)" }}>
      <div style={{ width: 230, background: "#fff", borderRight: "1px solid var(--border)", padding: "24px 16px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 14px", marginBottom: 24 }}>
          <Avatar initials={user.initials} color="var(--navy)" size={40} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: "var(--navy)" }}>{user.name}</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Cardiologist</div>
          </div>
        </div>
        {[["📅", "Today's Schedule", "today"], ["👥", "All Patients", "patients"], ["📊", "Analytics", "analytics"], ["⚙️", "Settings", "settings"]].map(([icon, label, key]) => (
          <button key={key} className={`sidebar-item ${tab === key ? "active" : ""}`} onClick={() => setTab(key)}>
            <span>{icon}</span>{label}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, padding: "32px 28px", background: "var(--light)", overflowY: "auto" }}>
        <h2 className="heading" style={{ fontSize: 28, color: "var(--navy)", marginBottom: 6 }}>
          {tab === "today" ? "Today's Schedule" : tab === "patients" ? "All Patients" : tab === "analytics" ? "Analytics" : "Settings"}
        </h2>
        <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 24 }}>Sunday, 26 April 2026</p>

        {tab === "today" && <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 16, marginBottom: 28 }}>
            {[["👥", today.length, "Total Today"], ["✅", 1, "Checked In"], ["⏳", 1, "Waiting"], ["📅", 3, "Upcoming"]].map(([icon, val, label]) => (
              <div key={label} className="stat-card">
                <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
                <div className="heading" style={{ fontSize: 28, color: "var(--navy)" }}>{val}</div>
                <div style={{ fontSize: 13, color: "var(--muted)" }}>{label}</div>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: 24 }}>
            <h3 className="heading" style={{ fontSize: 20, color: "var(--navy)", marginBottom: 20 }}>Patient Queue</h3>
            {today.map((a, i) => (
              <div key={a.id} className="appt-row">
                <div style={{ width: 36, height: 36, background: "var(--teal)", borderRadius: 50, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 }}>{a.time.split(":")[0]}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--navy)" }}>{a.patient}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>Age {a.age} · {a.type} · {a.issue}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{a.time}</div>
                  <span className={`badge ${statusColor[a.status]}`} style={{ fontSize: 11, textTransform: "capitalize" }}>{a.status}</span>
                </div>
                <button className="btn-outline" style={{ padding: "6px 14px", fontSize: 12, marginLeft: 8 }}>View</button>
              </div>
            ))}
          </div>
        </>}

        {tab === "analytics" && (
          <div style={{ display: "grid", gap: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 16 }}>
              {[["214", "Total Patients", "+12% this month", "badge-green"],["4.9★", "Rating", "Top 5% of doctors", "badge-gold"],["Ksh.  53,500", "Revenue (Apr)", "↑ 8% vs March", "badge-teal"],["92%", "Satisfaction", "Based on 214 reviews", "badge-green"]].map(([val, label, sub, badge]) => (
                <div key={label} className="stat-card">
                  <div className="heading" style={{ fontSize: 26, color: "var(--navy)", marginBottom: 4 }}>{val}</div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "var(--navy)" }}>{label}</div>
                  <div className={`badge ${badge}`} style={{ marginTop: 8, fontSize: 11 }}>{sub}</div>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding: 24 }}>
              <h3 className="heading" style={{ fontSize: 20, color: "var(--navy)", marginBottom: 20 }}>Appointments This Week</h3>
              {[["Mon","████████",18],["Tue","██████",14],["Wed","█████████",21],["Thu","███████",16],["Fri","████████",19]].map(([day, bar, n]) => (
                <div key={day} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <div style={{ width: 32, fontSize: 13, fontWeight: 700, color: "var(--navy)" }}>{day}</div>
                  <div className="progress-bar" style={{ flex: 1 }}>
                    <div className="progress-fill" style={{ width: (n / 25 * 100) + "%" }} />
                  </div>
                  <div style={{ width: 30, fontSize: 13, fontWeight: 600, color: "var(--teal)" }}>{n}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "patients" && (
          <div className="card" style={{ padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <input className="input-field" placeholder="Search patients..." style={{ maxWidth: 280 }} />
            </div>
            {[{ n: "James Mwangi", age: 34, last: "28 Apr 2026", condition: "Hypertension", visits: 6 },
              { n: "Mary Wanjiku", age: 28, last: "28 Apr 2026", condition: "Cardiac evaluation", visits: 1 },
              { n: "Peter Odhiambo", age: 52, last: "26 Apr 2026", condition: "Post MI follow-up", visits: 12 },
              { n: "Grace Achieng", age: 45, last: "20 Apr 2026", condition: "Heart failure", visits: 8 },
              { n: "Stephen Kipchoge", age: 61, last: "15 Apr 2026", condition: "Atrial fibrillation", visits: 5 }].map((p, i) => (
              <div key={i} className="appt-row">
                <Avatar initials={p.n.split(" ").map(w=>w[0]).join("")} color={["#0a7c6e","#1a4a6e","#7b3fa0","#c9913a","#b05470"][i]} size={40} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--navy)" }}>{p.n}</div>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>Age {p.age} · {p.condition}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>Last visit: {p.last}</div>
                  <div style={{ fontSize: 12, color: "var(--teal)", marginTop: 2 }}>{p.visits} total visits</div>
                </div>
                <button className="btn-outline" style={{ fontSize: 12, padding: "6px 14px" }}>View</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Login Page ────────────────────────────────────────────────────────────────
function LoginPage({ setUser, setView }) {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [name, setName] = useState("");

  const handle = () => {
    if (role === "patient") {
      setUser({ name: name || "Wanjiku Muthoni", email: email || "wanjiku@mediconnect.ke", role: "patient", initials: "WM" });
      setView("patient-dash");
    } else {
      setUser({ name: "Dr. David Kariuki", email: "d.kariuki@mediconnect.ke", role: "doctor", initials: "DK" });
      setView("doctor-dash");
    }
  };

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--light)", padding: 24 }}>
      <div className="card fade-up" style={{ width: "100%", maxWidth: 420, overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ background: "linear-gradient(135deg,var(--navy),#1a4a6e)", padding: "32px 28px", textAlign: "center" }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>✚</div>
          <h2 className="heading" style={{ fontSize: 28, color: "#fff", marginBottom: 4 }}>MediConnect</h2>
          <p style={{ color: "rgba(255,255,255,.65)", fontSize: 14 }}>Your health, simplified</p>
        </div>

        <div style={{ padding: "28px" }}>
          {/* Mode toggle */}
          <div style={{ display: "flex", background: "var(--light)", borderRadius: 10, padding: 4, marginBottom: 24 }}>
            {["login", "register"].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{ flex: 1, padding: "8px", border: "none", borderRadius: 8, background: mode === m ? "#fff" : "transparent", fontWeight: mode === m ? 700 : 500, fontSize: 14, cursor: "pointer", color: mode === m ? "var(--navy)" : "var(--muted)", fontFamily: "'DM Sans',sans-serif", boxShadow: mode === m ? "0 1px 4px rgba(0,0,0,.08)" : "none", transition: "all .2s", textTransform: "capitalize" }}>
                {m === "login" ? "Log In" : "Sign Up"}
              </button>
            ))}
          </div>

          {/* Role toggle */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", display: "block", marginBottom: 8 }}>I am a</label>
            <div style={{ display: "flex", gap: 10 }}>
              {["patient", "doctor"].map(r => (
                <button key={r} onClick={() => setRole(r)}
                  style={{ flex: 1, padding: "10px", border: `1.5px solid ${role === r ? "var(--teal)" : "var(--border)"}`, borderRadius: 10, background: role === r ? "rgba(10,124,110,.07)" : "#fff", color: role === r ? "var(--teal)" : "var(--muted)", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                  {r === "patient" ? "🧑 Patient" : "👨‍⚕️ Doctor"}
                </button>
              ))}
            </div>
          </div>

          {mode === "register" && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", display: "block", marginBottom: 6 }}>Full Name</label>
              <input className="input-field" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Wanjiku Muthoni" />
            </div>
          )}

          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", display: "block", marginBottom: 6 }}>Email</label>
            <input className="input-field" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@mediconnect.ke" type="email" />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", display: "block", marginBottom: 6 }}>Password</label>
            <input className="input-field" value={pw} onChange={e => setPw(e.target.value)} placeholder="••••••••" type="password" />
          </div>

          <button className="btn-primary" onClick={handle} style={{ width: "100%", justifyContent: "center", fontSize: 15, padding: "13px" }}>
            {mode === "login" ? "Log In →" : "Create Account →"}
          </button>

          <p style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "var(--muted)" }}>
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <span onClick={() => setMode(mode === "login" ? "register" : "login")}
              style={{ color: "var(--teal)", fontWeight: 600, cursor: "pointer" }}>
              {mode === "login" ? "Sign up" : "Log in"}
            </span>
          </p>

          <div className="divider" style={{ margin: "20px 0" }} />
          <p style={{ textAlign: "center", fontSize: 12, color: "var(--muted)" }}>
            🔒 Demo: click {mode === "login" ? "Log In" : "Create Account"} with any input to access the dashboard
          </p>
        </div>
      </div>
    </div>
  );
}

// ── App Root ──────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("home");
  const [user, setUser] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [searchQuery, setSearchQuery] = useState({});

  return (
    <>
      <FontLink />
      <div style={{ minHeight: "100vh", fontFamily: "'DM Sans', sans-serif" }}>
        <Navbar view={view} setView={setView} user={user} setUser={setUser} />
        {view === "home"        && <HomePage setView={setView} setSearchQuery={setSearchQuery} />}
        {view === "search"      && <SearchPage searchQuery={searchQuery} setSelectedDoctor={setSelectedDoctor} setView={setView} />}
        {view === "doctor"      && selectedDoctor && <DoctorProfilePage doctor={selectedDoctor} setView={setView} user={user} />}
        {view === "patient-dash"&& user?.role === "patient" && <PatientDashboard user={user} setView={setView} />}
        {view === "doctor-dash" && user?.role === "doctor"  && <DoctorDashboard user={user} setView={setView} />}
        {view === "login"       && <LoginPage setUser={setUser} setView={setView} />}
        {view === "about"        && <About />}
        {view === "research"     && <Research />}
        {view === "designs"      && <Designs />}
      </div>
    </>
  );
}