import { useState } from "react";

/* ─── Fonts & Global Styles ─────────────────────────────────────────────────── */
const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --green-deep: #003d22;
      --green:      #006b3c;
      --green-mid:  #00873d;
      --green-lt:   #e6f4ec;
      --red:        #bb0000;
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

    .about-page {
      font-family: 'IBM Plex Sans', sans-serif;
      background: var(--bg);
      color: var(--ink);
      min-height: 100vh;
    }

    /* ── Hero ── */
    .ab-hero {
      background: var(--green-deep);
      position: relative; overflow: hidden;
      padding: 72px 48px 80px;
    }
    .ab-hero::before {
      content: ''; position: absolute; inset: 0;
      background: repeating-linear-gradient(
        -45deg, transparent, transparent 40px,
        rgba(255,255,255,.025) 40px, rgba(255,255,255,.025) 41px
      );
    }
    .ab-hero-label {
      font-family: var(--mono); font-size: 11px; letter-spacing: 3px;
      color: #7fc99a; text-transform: uppercase; margin-bottom: 16px;
    }
    .ab-hero h1 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(32px, 5vw, 58px); font-weight: 900;
      color: #fff; line-height: 1.1; margin-bottom: 20px;
    }
    .ab-hero h1 span { color: #6dcf96; }
    .ab-hero-desc {
      font-size: 15px; color: rgba(255,255,255,.62);
      max-width: 640px; line-height: 1.8;
    }
    .ab-hero-pills { display: flex; gap: 10px; margin-top: 28px; flex-wrap: wrap; }
    .ab-hero-pill {
      font-family: var(--mono); font-size: 11px; padding: 5px 12px;
      border-radius: 4px; border: 1px solid rgba(255,255,255,.2); color: rgba(255,255,255,.6);
    }

    /* ── Body ── */
    .ab-body { max-width: 1100px; margin: 0 auto; padding: 56px 32px 80px; }

    /* ── Section ── */
    .ab-section { margin-bottom: 72px; }
    .ab-section-header { display: flex; align-items: center; gap: 14px; margin-bottom: 32px; }
    .ab-section-num {
      font-family: var(--mono); font-size: 11px; font-weight: 500;
      color: var(--green); letter-spacing: 2px;
      background: var(--green-lt); border: 1px solid var(--rule);
      padding: 4px 10px; border-radius: 4px; white-space: nowrap;
    }
    .ab-section h2 {
      font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 700;
      color: var(--green-deep); padding-bottom: 10px;
      border-bottom: 2px solid var(--rule); flex: 1;
    }

    /* ── Card ── */
    .ab-card {
      background: var(--white); border: 1px solid var(--border);
      border-radius: 12px; padding: 28px;
      box-shadow: 0 2px 10px rgba(0,60,30,.06);
    }

    /* ── Prose ── */
    .ab-prose {
      font-size: 14.5px; line-height: 1.85; color: var(--muted);
      max-width: 780px; margin-bottom: 16px;
    }
    .ab-prose strong { color: var(--ink); font-weight: 600; }

    /* ── Grid ── */
    .ab-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .ab-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
    @media(max-width: 720px) { .ab-grid-2, .ab-grid-3 { grid-template-columns: 1fr; } }

    /* ── Screenshot placeholder ── */
    .ab-screenshot {
      width: 100%; border-radius: 12px; border: 1px solid var(--border);
      overflow: hidden; margin-bottom: 28px;
      box-shadow: 0 4px 20px rgba(0,60,30,.1);
    }
    .ab-screenshot-img {
      width: 100%; height: 280px;
      background: linear-gradient(135deg, #d4eadb 0%, #b8d9c2 50%, #c8ddc0 100%);
      display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 10px;
      position: relative; overflow: hidden;
    }
    .ab-screenshot-img::before {
      content: ''; position: absolute; inset: 0;
      background: repeating-linear-gradient(
        45deg, transparent, transparent 8px,
        rgba(0,107,60,.06) 8px, rgba(0,107,60,.06) 9px
      );
    }
    .ab-screenshot-img::after {
      content: ''; position: absolute; inset: 16px;
      border: 2px dashed rgba(0,107,60,.3); border-radius: 8px; pointer-events: none;
    }
    .ab-screenshot-icon { font-size: 40px; position: relative; z-index: 1; }
    .ab-screenshot-hint {
      font-family: var(--mono); font-size: 11px; letter-spacing: 2px;
      color: var(--green); text-transform: uppercase; position: relative; z-index: 1;
    }
    .ab-screenshot-sub {
      font-size: 12px; color: var(--muted); position: relative; z-index: 1;
    }

    /* ── Team card ── */
    .ab-team-card {
      background: var(--white); border: 1px solid var(--border);
      border-radius: 14px; overflow: hidden;
      box-shadow: 0 2px 12px rgba(0,60,30,.07);
      transition: transform .2s, box-shadow .2s;
    }
    .ab-team-card:hover { transform: translateY(-3px); box-shadow: 0 8px 28px rgba(0,60,30,.12); }

    .ab-team-photo {
      width: 100%; height: 180px;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 8px;
      border-bottom: 1px solid var(--border);
      position: relative; overflow: hidden;
    }
    /* dashed overlay = placeholder indicator */
    .ab-team-photo::after {
      content: ''; position: absolute; inset: 10px;
      border: 2px dashed rgba(255,255,255,.3); border-radius: 8px; pointer-events: none;
    }
    .ab-team-photo-initials {
      font-family: 'Playfair Display', serif; font-weight: 900;
      font-size: 44px; color: rgba(255,255,255,.9); position: relative; z-index: 1;
    }
    .ab-team-photo-hint {
      font-family: var(--mono); font-size: 9px; letter-spacing: 2px;
      text-transform: uppercase; color: rgba(255,255,255,.5); position: relative; z-index: 1;
    }

    .ab-team-body { padding: 20px; }
    .ab-team-name { font-weight: 700; font-size: 15px; color: var(--ink); margin-bottom: 3px; }
    .ab-team-role {
      font-family: var(--mono); font-size: 11px; color: var(--green);
      letter-spacing: 1px; text-transform: uppercase; margin-bottom: 12px;
    }
    .ab-team-desc { font-size: 13px; color: var(--muted); line-height: 1.7; margin-bottom: 14px; font-style: italic; }
    .ab-team-links { display: flex; gap: 8px; flex-wrap: wrap; }
    .ab-team-link {
      display: inline-flex; align-items: center; gap: 6px;
      font-family: var(--mono); font-size: 11px; font-weight: 500;
      padding: 5px 12px; border-radius: 5px; text-decoration: none; transition: all .18s;
    }
    .ab-team-link-gh { background: #1a1a1a; color: #fff; border: 1px solid #333; }
    .ab-team-link-gh:hover { background: #333; }
    .ab-team-link-li { background: #e8f0fb; color: #0a66c2; border: 1px solid #c4d8f5; }
    .ab-team-link-li:hover { background: #d2e3f7; }

    /* ── Deliverables ── */
    .ab-deliverable {
      display: flex; align-items: center; gap: 18px;
      padding: 16px 20px; border-radius: 10px;
      background: var(--white); border: 1px solid var(--border);
      text-decoration: none; transition: all .2s;
      box-shadow: 0 1px 6px rgba(0,60,30,.05);
    }
    .ab-deliverable:hover { border-color: var(--green); background: var(--green-lt); transform: translateX(4px); }
    .ab-deliverable-icon {
      width: 42px; height: 42px; border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      font-size: 20px; flex-shrink: 0;
    }
    .ab-deliverable-body { flex: 1; }
    .ab-deliverable-title { font-weight: 600; font-size: 14px; color: var(--ink); margin-bottom: 2px; }
    .ab-deliverable-desc { font-size: 12px; color: var(--muted); }
    .ab-deliverable-tag {
      font-family: var(--mono); font-size: 10px; letter-spacing: 1px;
      padding: 3px 9px; border-radius: 4px; font-weight: 500; white-space: nowrap;
    }
    .ab-deliverable-arrow { font-size: 18px; color: var(--green); opacity: .5; }

    /* ── Resource link card ── */
    .ab-resource {
      display: flex; gap: 16px; align-items: flex-start; text-decoration: none;
      transition: border-color .2s; cursor: pointer;
    }
    .ab-resource:hover { border-color: var(--green) !important; }
    .ab-resource-icon { font-size: 32px; flex-shrink: 0; }

    /* ── Stats ── */
    .ab-stats { display: flex; gap: 16px; flex-wrap: wrap; margin-top: 24px; }
    .ab-stat {
      background: var(--white); border: 1px solid var(--border);
      border-radius: 10px; padding: 16px 22px; text-align: center; flex: 1; min-width: 110px;
    }
    .ab-stat-val {
      font-family: 'Playfair Display', serif; font-size: 28px;
      font-weight: 700; color: var(--green-deep);
    }
    .ab-stat-label { font-size: 12px; color: var(--muted); margin-top: 3px; }

    /* ── Tags ── */
    .tag { display: inline-block; padding: 2px 9px; border-radius: 4px; font-size: 11px; font-weight: 600; font-family: var(--mono); }
    .tag-green { background: var(--green-lt); color: var(--green); }
    .tag-red   { background: var(--red-lt);   color: var(--red); }
    .tag-gold  { background: #fef8ec;          color: var(--gold); }
    .tag-dark  { background: #1a1a2e;          color: #a0aec0; }

    @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
    .ab-section { animation: fadeUp .4s ease both; }
  `}</style>
);

/* ─── Data — Edit these to fill in your real content ────────────────────────── */

const TEAM = [
  {
    name: "Kimani",
    initials: "K",
    role: "Frontend Developer",
    color: "#006b3c",
    // PLACEHOLDER: Replace with real photo URL as src on an <img> tag inside TeamCard
    photo: null,
    // PLACEHOLDER: Replace with real bio
    desc: "Add a short bio about Kimani's background, skills, and contribution to this project.",
    github: "https://github.com/254kimanii",       // ← Replace
    linkedin: "https://www.linkedin.com/in/peter-kimani-b8990b372?utm_source=share_via&utm_content=profile&utm_medium=member_android", // ← Replace
  },
  {
    name: "Bidwell Wario",
    initials: "BW",
    role: "UI/UX Designer",
    color: "#003d22",
    photo: null,
    desc: "Add a short bio about Bidwell's design background, tools used, and contribution to this project.",
    github: "https://github.com/REPLACE-BIDWELL",
    linkedin: "https://linkedin.com/in/REPLACE-BIDWELL",
  },
  // ── Add more team members here ──
  // {
  //   name: "Full Name", initials: "XX", role: "Role",
  //   color: "#1a4a6e", photo: null,
  //   desc: "Bio placeholder.",
  //   github: "https://github.com/REPLACE",
  //   linkedin: "https://linkedin.com/in/REPLACE",
  // },
];

const DELIVERABLES = [
  {
    icon: "🏠", bg: "#e6f4ec", part: "PART 1",
    title: "Project Home Page & Team Identity",
    desc: "Group overview, team members, business description, and project links",
    tag: "tag-green", tagLabel: "Current Page",
    href: "#", // ← This page
  },
  {
    icon: "🔍", bg: "#e6eef9", part: "PART 2",
    title: "Problem Domain — Contextual Research",
    desc: "User analysis, personas, task analysis, existing systems, and usability criteria",
    tag: "tag-green", tagLabel: "Complete",
    href: "#research", // ← Replace with your route e.g. "/research"
  },
  {
    icon: "🎨", bg: "#fef8ec", part: "PART 3",
    title: "Design Alternatives",
    desc: "Three interface designs with storyboards, rationale, and user feedback",
    tag: "tag-gold", tagLabel: "In Progress",
    href: "#design", // ← Replace with your route
  },
  {
    icon: "⚙️", bg: "#f0eef9", part: "PART 4",
    title: "System Prototype & Evaluation Plan",
    desc: "Final prototype and three planned evaluation exercises",
    tag: "tag-red", tagLabel: "Upcoming",
    href: "#prototype",
  },
  {
    icon: "📊", bg: "#fdf0f0", part: "PART 5",
    title: "Evaluation",
    desc: "Execution and analysis of evaluation exercises against usability criteria",
    tag: "tag-red", tagLabel: "Upcoming",
    href: "#evaluation",
  },
  {
    icon: "🎤", bg: "#f5f5f5", part: "PART 6",
    title: "Final Presentation",
    desc: "10–15 minute group presentation of the complete design and evaluation",
    tag: "tag-dark", tagLabel: "End of Term",
    href: "#presentation",
  },
];

/* ─── Sub-components ─────────────────────────────────────────────────────────── */
function SectionHeader({ num, title }) {
  return (
    <div className="ab-section-header">
      <span className="ab-section-num">{num}</span>
      <h2>{title}</h2>
    </div>
  );
}

function TeamCard({ member }) {
  return (
    <div className="ab-team-card">
      {/* ── Photo area ──────────────────────────────────────────────────────────
          TO ADD YOUR PHOTO: replace the inner content with:
          <img src="YOUR_IMAGE_URL" alt={member.name}
               style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}} />
          and remove the initials/hint divs.
      ─────────────────────────────────────────────────────────────────────────── */}
      <div className="ab-team-photo" style={{ background: `linear-gradient(135deg, ${member.color}ee, ${member.color}99)` }}>
        {member.photo
          ? <img src={member.photo} alt={member.name} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }} />
          : <>
              <div className="ab-team-photo-initials">{member.initials}</div>
              <div className="ab-team-photo-hint">Replace with photo</div>
            </>
        }
      </div>

      <div className="ab-team-body">
        <div className="ab-team-name">{member.name}</div>
        <div className="ab-team-role">{member.role}</div>
        <div className="ab-team-desc">[{member.desc}]</div>
        <div className="ab-team-links">
          <a href={member.github} className="ab-team-link ab-team-link-gh" target="_blank" rel="noreferrer">
            ⌥ GitHub
          </a>
          <a href={member.linkedin} className="ab-team-link ab-team-link-li" target="_blank" rel="noreferrer">
            in LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Component ─────────────────────────────────────────────────────────── */
function About() {
  return (
    <div className="about-page">
      <Styles />

      {/* ── Hero ── */}
      <div className="ab-hero">
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
          <div className="ab-hero-label">BIT 2305 — Human Computer Interface · Group Project</div>
          <h1>MediConnect <span>Kenya</span></h1>
          {/*
            PLACEHOLDER: Replace the paragraph below with your final business tagline / description.
            Keep it to 2–3 sentences.
          */}
          <p className="ab-hero-desc">
            [Placeholder — Write 2–3 sentences describing what MediConnect Kenya does, who it serves,
            and the problem it solves. E.g. "MediConnect Kenya is a digital healthcare platform
            connecting patients across Kenya with KMPDC-verified doctors — enabling instant appointment
            booking via M-Pesa, NHIF, or card from any smartphone."]
          </p>
          <div className="ab-hero-pills">
            <span className="ab-hero-pill">Healthcare</span>
            <span className="ab-hero-pill">Appointment Booking</span>
            <span className="ab-hero-pill">M-Pesa Payments</span>
            <span className="ab-hero-pill">NHIF Integration</span>
            <span className="ab-hero-pill">Kenya 🇰🇪</span>
          </div>
        </div>
      </div>

      <div className="ab-body">

        {/* ── 1.1 About the Business ── */}
        <div className="ab-section">
          <SectionHeader num="1.1" title="About Our Business" />

          {/*
            SCREENSHOT PLACEHOLDER
            TO REPLACE: Remove this entire .ab-screenshot div and instead add:
            <img src="YOUR_SCREENSHOT_URL" alt="MediConnect Kenya" style={{width:"100%",borderRadius:12,marginBottom:28}} />
          */}
          <div className="ab-screenshot">
            <div className="ab-screenshot-img">
              <span className="ab-screenshot-icon">🏥</span>
              <span className="ab-screenshot-hint">Replace with project screenshot</span>
              <span className="ab-screenshot-sub">Recommended size: 1280 × 720px</span>
            </div>
          </div>

          <div className="ab-card" style={{ marginBottom: 24 }}>
            <h3 style={{ fontFamily:"'Playfair Display', serif", fontSize:18, color:"var(--green-deep)", marginBottom:14 }}>
              Business Description
            </h3>
            {/*
              PLACEHOLDER: Replace all three paragraphs below with your actual business description.
              Aim for 3 paragraphs covering:
                Para 1 — What the product is and what it does
                Para 2 — The value proposition and target users
                Para 3 — Wider impact / context (e.g. Kenya eHealth Strategy)
            */}
            <p className="ab-prose">
              [Placeholder paragraph 1 — Describe the core product. What is MediConnect Kenya?
              What does it do? Who built it and why?]
            </p>
            <p className="ab-prose">
              [Placeholder paragraph 2 — Describe the value proposition. What specific pain point
              does it solve? Who benefits most and how?]
            </p>
            <p className="ab-prose" style={{ marginBottom:0 }}>
              [Placeholder paragraph 3 — Describe the wider impact and how the system fits into
              Kenya's healthcare ecosystem.]
            </p>
          </div>

          <div className="ab-stats">
            {[["6","Project Parts"],["3","User Groups"],["3","Design Alternatives"],["2026","Academic Year"]].map(([val,label]) => (
              <div key={label} className="ab-stat">
                <div className="ab-stat-val">{val}</div>
                <div className="ab-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 1.2 Team Members ── */}
        <div className="ab-section">
          <SectionHeader num="1.2" title="Our Team" />

          {/*
            PLACEHOLDER: Replace this paragraph with a real team intro sentence.
          */}
          <p className="ab-prose" style={{ marginBottom:28 }}>
            [Placeholder — Add a sentence introducing your team. E.g. "We are a group of
            final-year BIT students at [Your University], combining skills in frontend development,
            UI/UX design, research, and evaluation to build MediConnect Kenya."]
          </p>

          <div className="ab-grid-3">
            {TEAM.map(member => <TeamCard key={member.name} member={member} />)}

            {/* ── Add-member placeholder slot — remove once all members added ── */}
            <div className="ab-team-card" style={{ border:"2px dashed var(--rule)", background:"transparent", boxShadow:"none" }}>
              <div className="ab-team-photo" style={{ background:"#f0f5f2", border:"none" }}>
                <span style={{ fontSize:36 }}>➕</span>
                <span style={{ fontFamily:"var(--mono)", fontSize:10, letterSpacing:2, color:"var(--muted)", textTransform:"uppercase" }}>
                  Add Member
                </span>
              </div>
              <div className="ab-team-body">
                <div className="ab-team-name" style={{ color:"var(--muted)" }}>[Name]</div>
                <div className="ab-team-role">[Role]</div>
                <div className="ab-team-desc">[Add to TEAM array at top of file]</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 1.3 Project Deliverables ── */}
        <div className="ab-section">
          <SectionHeader num="1.3" title="Project Deliverables" />

          <p className="ab-prose" style={{ marginBottom:24 }}>
            This project is divided into six parts. Click each deliverable to navigate to the
            corresponding report or resource. Links marked <span className="tag tag-red">Upcoming</span> will
            be updated as each part is completed.
          </p>

          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {DELIVERABLES.map(d => (
              <a key={d.part} href={d.href} className="ab-deliverable">
                <div className="ab-deliverable-icon" style={{ background:d.bg }}>{d.icon}</div>
                <div className="ab-deliverable-body">
                  <div className="ab-deliverable-title">{d.part} — {d.title}</div>
                  <div className="ab-deliverable-desc">{d.desc}</div>
                </div>
                <span className={`ab-deliverable-tag tag ${d.tag}`}>{d.tagLabel}</span>
                <span className="ab-deliverable-arrow">›</span>
              </a>
            ))}
          </div>
        </div>

        {/* ── 1.4 Repository & External Links ── */}
        <div className="ab-section">
          <SectionHeader num="1.4" title="Repository & External Links" />

          <div className="ab-grid-2">
            {[
              {
                icon: "⌥",
                title: "GitHub Repository",
                desc: "Source code for the MediConnect Kenya prototype and project website.",
                // PLACEHOLDER ↓ Replace with your actual GitHub repo URL
                href: "https://github.com/REPLACE/mediconnect-ke",
                label: "github.com/REPLACE/mediconnect-ke",
                tag: "tag-dark",
              },
              {
                icon: "📊",
                title: "Project Presentation",
                desc: "PowerPoint / Google Slides covering Parts 1–6 of the HCI project.",
                // PLACEHOLDER ↓ Replace with Google Drive / OneDrive link
                href: "#presentation-REPLACE",
                label: "[Replace with presentation link]",
                tag: "tag-gold",
              },
              {
                icon: "📄",
                title: "Word Report (Parts 2 & 3)",
                desc: "Full written report including research, task analysis, and design rationale.",
                // PLACEHOLDER ↓ Replace with report download / Drive link
                href: "#report-REPLACE",
                label: "[Replace with report link]",
                tag: "tag-green",
              },
              {
                icon: "🌐",
                title: "Live Prototype",
                desc: "Interactive MediConnect Kenya prototype deployed via Vercel / Netlify.",
                // PLACEHOLDER ↓ Replace with your deployed site URL
                href: "#demo-REPLACE",
                label: "[Replace with live URL]",
                tag: "tag-red",
              },
            ].map(r => (
              <a
                key={r.title} href={r.href}
                className="ab-card ab-resource"
                target={r.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                style={{ display:"flex" }}
              >
                <span className="ab-resource-icon">{r.icon}</span>
                <div>
                  <div style={{ fontWeight:700, fontSize:15, color:"var(--ink)", marginBottom:5 }}>{r.title}</div>
                  <div style={{ fontSize:13, color:"var(--muted)", lineHeight:1.7, marginBottom:10 }}>{r.desc}</div>
                  <span className={`tag ${r.tag}`} style={{ padding:"4px 12px", fontSize:11 }}>{r.label}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>{/* end ab-body */}
    </div>
  );
}

export default About;