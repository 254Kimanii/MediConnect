# MediConnect
A hospital appointment and management platform connecting patients across Kenya with KMPDC-verified doctors.
Book appointments, pay via M-Pesa, verify NHIF coverage — all from your smartphone.
Table of Contents
About the Project
Features
Screenshots
Tech Stack
Getting Started
Project Structure
HCI Project Parts
Evaluation Results
Team
Acknowledgements
🌍 About the Project

Patients in Kenya routinely queue for 2–5 hours at hospitals with no appointment system. Doctors manage schedules using paper logbooks. Medical records are largely manual.

MediConnect Kenya solves this by providing:

🔍 Doctor discovery — search by specialty, location, NHIF acceptance, and real-time availability
📅 Instant booking — select a time slot and confirm in under 4 minutes
💳 Kenyan-first payments — M-Pesa Lipa Na Mpesa, NHIF deduction, or card
👨‍⚕️ Doctor portal — daily patient queue, pre-consultation notes, analytics dashboard
🌐 Bilingual — full Swahili / English language toggle throughout
♿ Accessible — one-tap guided wizard mode for elderly and first-time users

Built as the final project for BIT 2305 — Human Computer Interface at JKUAT, following the full HCI design methodology across 6 project parts.

✨ Features
Feature	Description
🔍 Doctor Search	Filter by specialty, location, NHIF, language, and availability
📅 Appointment Booking	2-step flow: pick slot → confirm + pay
📱 M-Pesa Integration	Lipa Na Mpesa STK push — payment in < 20 seconds
🏥 NHIF Verification	Live member verification and deduction
🧑 Patient Dashboard	Appointments, medical records, prescriptions
👨‍⚕️ Doctor Portal	Patient queue, status tracking, analytics
♿ Accessibility Mode	Guided wizard flow for elderly users
🌐 Bilingual UI	English / Swahili toggle on every screen
📩 SMS Confirmation	Instant appointment confirmation via SMS

🛠 Tech Stack
Frontend
React 18 — single-page application with hooks
CSS-in-JS — custom design system (no external UI library)
IBM Plex Sans + Playfair Display — typography

🚀 Getting Started
Prerequisites
bash
node >= 18.0.0
npm >= 9.0.0
PostgreSQL >= 15
Installation
Clone the repository
bash
git clone https://github.com/REPLACE/mediconnect-ke.git
cd mediconnect-ke
Install dependencies
bash
# Frontend
cd client
npm install
bash
# Terminal 1 — Frontend (runs on :3000)
cd client
npm run dev
Open in browser
http://localhost:3000
Demo Accounts
Role	Email	Password
Patient	patient@demo.co.ke	demo1234
Doctor	doctor@demo.co.ke	demo1234
Admin	admin@demo.co.ke	demo1234
📁 Project Structure
mediconnect-ke/
│
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Route-level pages
│   │   │   ├── About.jsx          # Part 1 — Project overview
│   │   │   ├── Research.jsx       # Part 2 — Problem domain
│   │   │   ├── Designs.jsx        # Part 3 — Design alternatives
│   │   │   ├── Part4.jsx          # Part 4 — Prototype & evaluation plan
│   │   │   ├── Part5.jsx          # Part 5 — Evaluation results
│   │   │   └── Part6.jsx          # Part 6 — Final presentation
│   │   ├── styles/            # Global styles and design tokens
│   │   └── App.jsx            # Root component and routing
│   └── public/
│       └── designs/           # Figma mockup exports
│
├── server/                    # Node.js + Express backend
│   ├── routes/                # API route handlers
│   │   ├── auth.js
│   │   ├── doctors.js
│   │   ├── appointments.js
│   │   └── payments.js
│   ├── models/                # PostgreSQL models
│   ├── middleware/            # Auth, error handling
│   ├── integrations/
│   │   ├── mpesa.js           # Safaricom Daraja API
│   │   ├── nhif.js            # NHIF verification
│   │   └── sms.js             # Africa's Talking SMS
│  
├── docs/                      # Project documentation
│   └── MediConnect_Kenya_Full_Documentation.docx
│
├── KWStudio.jsx               # KW Dev company website
├── .env.example
├── .gitignore
└── README.md
📚 HCI Project Parts

This project follows the full BIT 2305 Human Computer Interface design methodology.

Part	Title	Status
Part 1	Project Home & Team Identity	✅ Complete
Part 2	Problem Domain — Contextual Research	✅ Complete
Part 3	Design Alternatives (3 Designs + Figma)	✅ Complete
Part 4	Final Prototype & Evaluation Plan	✅ Complete
Part 5	Evaluation Results	✅ Complete
Part 6	Final Presentation	✅ Complete
Design Decisions

Three interface designs were explored and evaluated:

Design 1 — Card-Based (selected as primary) — familiar, mobile-first, low data usage
Design 2 — Map-Based (secondary map tab) — location-aware, proximity-driven
Design 3 — Guided Wizard (accessibility mode) — step-by-step, Swahili-first, USSD-familiar

The final prototype implements a hybrid of Design 1 + Design 3 with a secondary map feature from Design 2.

📊 Evaluation Results

Three evaluation exercises were conducted with 5 representative participants.

System Usability Scale (SUS)
Participant	Role	SUS Score
Wanjiku Njeri, 32	Patient — Teacher	76
James Otieno, 22	Patient — Student	82
Beatrice Muthoni, 64	Patient — Elderly	68
Dr. Kipchoge Rotich, 41	Doctor	79
Amina Hassan, 37	Admin	74
Mean		75.8 / 100 ✅

Target: ≥ 70 · Industry average for healthcare apps: ~71

Task Completion
Task	Completion Rate	Avg. Time
T1: Book a cardiologist	100%	3m 36s
T2: Pay via M-Pesa	100%	1m 21s
T3: View appointment history	80%	1m 10s
T4: Switch to Swahili	100%	0m 28s
Key Findings
✅ SUS 75.8 — above industry average, target criterion met
✅ Wizard accessibility mode reduced errors for elderly user by 43%
✅ No catastrophic (severity 4) usability issues found
⚠️ 6 issues identified — 2 critical now resolved in revised prototype
👥 Team

KW Dev — Nairobi, Kenya 🇰🇪

Name	Role	GitHub	LinkedIn
Kimani	Frontend Developer
Bidwell Wario	UI/UX Designer

Built as part of BIT 2305 — Human Computer Interface · JKUAT · 2026
