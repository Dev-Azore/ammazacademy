# 🎓 Ammaz Academy — Official Website

> **Helping Your Child Speak Well, Think Creatively, and Shine.**

The official marketing and admissions website for **Ammaz Academy** — an English Language and Creativity institution offering both physical and virtual learning tracks for teenagers and mature learners. This project is built as a fast, animated, and SEO-friendly static website, architected to scale into a full Learning Management System (LMS) in future phases.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Programs & Schedules](#-programs--schedules)
- [Tech Stack](#-tech-stack)
- [Design System & Branding](#-design-system--branding)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Content Management](#-content-management)
- [Pages & Routes](#-pages--routes)
- [API & Forms](#-api--forms)
- [Future LMS Roadmap](#-future-lms-roadmap)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [Contact](#-contact)

---

## 🎯 Overview

Many children know the answers in their heads but feel shy when it's time to speak, write, or share ideas. **Ammaz Academy** exists to change that. 

This website serves as the primary digital presence for the academy — designed to convert parents and guardians into enrolled students through a clear, trustworthy, and interactive user experience. It clearly separates the **Physical** (in-person) and **Virtual** (online) tracks while showcasing the curriculum, schedules, tuition, and school policies.

---

## ✨ Key Features

- **📱 Fully Responsive** — Mobile-first design (most parents browse on phones).
- **🎬 Smooth Animations** — Framer Motion powered scroll reveals, tab transitions, and micro-interactions.
- **🧭 Clear Program Separation** — Interactive tabbed component distinguishing Physical (Thu & Fri) from Virtual (3×/week) tracks.
- **💬 WhatsApp-First Registration** — Fast funnel using pre-filled `wa.me` deep links with the keyword `"AMMAZ"`.
- **📖 Single Source of Truth** — All content (pricing, FAQ, curriculum, contact) managed centrally in `content/site-config.ts`.
- **♿ Accessible & SEO Ready** — Semantic HTML, ARIA labels, keyboard navigation, and structured metadata.
- **🛠️ LMS-Ready Architecture** — Next.js App Router + TypeScript foundation designed to grow into a full e-learning platform without a rewrite.

---

## 📚 Programs & Schedules

### Physical Classes (Teens Only — Ages 10–17)
| Detail | Info |
|---|---|
| **Days** | Thursday & Friday |
| **Time** | 4:00 PM – 5:30 PM |
| **Levels** | Beginner, Intermediate, Mastery (grouped by age & fluency) |
| **Tuition** | ₦6,000 one-off registration (school fees included) + ₦4,000/month |
| **Location** | Ahmadu Mai Marsandi Street, Gate 4, CBN Quarters |

### Virtual Classes (Teens & Mature Learners)
| Detail | Info |
|---|---|
| **Frequency** | 3 sessions / week |
| **Structure** | ① Live Class · ② Review Session · ③ Presentation Day |
| **Format** | Group Studies **OR** One-on-One Tutoring (+₦50,000) |
| **Duration** | 6 months |
| **Tuition** | ₦100,000 per student |
| **Requirements** | Smartphone / Tablet / Laptop; WhatsApp, Zoom, or Google Meet |

---

## 🧰 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | [Next.js 14+](https://nextjs.org/) (App Router) | SSG now → SSR/API later for LMS |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Type safety & scalability |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Utility-first, consistent theming |
| **Animation** | [Framer Motion](https://www.framer.com/motion/) | Scroll reveals, tabs, accordions |
| **Icons** | [Lucide React](https://lucide.dev/) | Clean, consistent iconography |
| **Forms** | React Hook Form + Zod | Validation & type-safe schemas |
| **Utilities** | `clsx` + `tailwind-merge` | Conditional class management |

---

## 🎨 Design System & Branding

Brand identity is derived directly from the official **Ammaz Academy logo** (the orange "A" over an open book).

### Color Palette
| Token | Hex | Usage |
|---|---|---|
| `brand-orange` | `#F59E0B` | Primary CTAs, highlights, "shine" |
| `brand-charcoal` | `#1F2937` | Headings, footer, trust anchor |
| `brand-teal` | `#0D9488` | Virtual class accents, secondary actions |
| `brand-cream` | `#F9FAFB` | Page backgrounds |
| Success | `#25D366` | WhatsApp CTAs |
| Danger | `#EF4444` | Alerts, missed class policies |

### Typography
- **Headings:** [Sora](https://fonts.google.com/specimen/Sora) — modern, geometric, matches the sharp logo angles.
- **Body:** [Inter](https://fonts.google.com/specimen/Inter) — neutral, highly legible on mobile.

### Motion Principles
- Scroll reveals: fade + rise (12–30px), staggered by 80–100ms.
- Hover: subtle scale (1.02–1.1), shadow bloom.
- Respects `prefers-reduced-motion`.

---

## 📁 Project Structure

```text
ammaz-academy/
├─ app/
│  ├─ layout.tsx                 # Global nav/footer, fonts, metadata
│  ├─ page.tsx                   # Landing page (Hero, Why, Programs, HowItWorks, Curriculum, FAQ)
│  ├─ about/page.tsx
│  ├─ programs/
│  │  ├─ physical/page.tsx
│  │  ├─ virtual/page.tsx
│  │  ├─ english-creativity/page.tsx
│  │  └─ technology-science/page.tsx
│  ├─ admissions/
│  │  ├─ how-to-register/page.tsx
│  │  ├─ fees/page.tsx
│  │  └─ faq/page.tsx
│  ├─ showcase/page.tsx
│  ├─ contact/page.tsx
│  ├─ register/page.tsx
│  ├─ thank-you/page.tsx
│  ├─ privacy/page.tsx
│  ├─ terms/page.tsx
│  └─ api/enquiry/route.ts       # Form handler
├─ components/
│  ├─ layout/                    # Navbar, Footer, WhatsAppFAB, ScrollProgress
│  ├─ sections/                  # Hero, WhyAmmaz, ProgramsSplit, HowItWorks, CurriculumPreview, FAQ
│  ├─ ui/                        # Button, Card, Badge, Tabs, Timeline, PricingTable, Accordion
│  └─ forms/                     # EnquiryForm, RegisterForm
├─ content/
│  └─ site-config.ts             # ⭐ Single source of truth for all content
├─ lib/
│  ├─ utils.ts                   # cn() class merger
│  ├─ whatsapp.ts                # WhatsApp link helpers
│  └─ seo.ts                     # Metadata helpers
├─ public/
│  ├─ images/
│  ├─ logos/                     # Official Ammaz logo (SVG/PNG)
│  └─ map/
├─ styles/globals.css
└─ tailwind.config.ts
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js **18.17+**
- npm / yarn / pnpm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-org/ammaz-academy.git
cd ammaz-academy

# 2. Install dependencies
npm install

# 3. Install required packages (if starting fresh)
npm install framer-motion lucide-react react-hook-form @hookform/resolvers zod clsx tailwind-merge

# 4. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create optimized production build |
| `npm run start` | Run production server |
| `npm run lint` | Lint code with ESLint |

---

## ✏️ Content Management

**All site content lives in one file:** `content/site-config.ts`.

This includes:
- Contact details & WhatsApp number
- Physical & virtual schedules and pricing
- FAQ questions and answers
- "Why Ammaz" features
- Curriculum breakdown

> **To update any text, fees, or policies, edit `content/site-config.ts` only.** The entire site updates automatically.

Example:
```ts
export const SITE_CONFIG = {
  contact: { whatsapp: "2349070510243", keyword: "AMMAZ", ... },
  physical: { days: "Thursday & Friday", time: "4:00 PM – 5:30 PM", ... },
  virtual: { price: "₦100,000 per student", ... },
  // ...
};
```

---

## 🗺️ Pages & Routes

| Route | Description |
|---|---|
| `/` | Landing page (Hero, Why, Programs, How It Works, Curriculum, FAQ) |
| `/about` | About Ammaz Academy |
| `/programs/physical` | Physical track details, schedule, fees |
| `/programs/virtual` | Virtual track details (Live / Review / Presentation) |
| `/programs/english-creativity` | Full English & Creativity curriculum |
| `/programs/technology-science` | Coming soon — Tech & Science waitlist |
| `/admissions/how-to-register` | Step-by-step registration guide |
| `/admissions/fees` | Transparent fee breakdown |
| `/admissions/faq` | Full FAQ page |
| `/showcase` | Student showcase / presentation days |
| `/contact` | Contact info + enquiry form + map |
| `/register` | WhatsApp registration funnel |
| `/thank-you` | Post-submission confirmation |
| `/privacy`, `/terms` | Legal pages |

---

## 🔌 API & Forms

### `POST /api/enquiry`
Handles contact form submissions.

**Request body:**
```json
{
  "parentName": "Jane Doe",
  "phone": "+234...",
  "childAge": "10-13",
  "interest": "physical",
  "message": "Optional message"
}
```

**Response:**
```json
{ "success": true, "message": "Enquiry logged successfully" }
```

> **TODO (Production):** Integrate an email provider (e.g., [Resend](https://resend.com/), SendGrid) or persist to a database (Supabase/Firebase) inside `app/api/enquiry/route.ts`.

### WhatsApp Deep Links
All primary CTAs use pre-filled WhatsApp links:
```ts
https://wa.me/2349070510243?text=AMMAZ
```
The keyword `AMMAZ` signals a registration request.

---

## 🔮 Future LMS Roadmap

The codebase is architected so the academy can evolve into a full e-learning platform **without a rewrite**.

### Phase 1 — Static Marketing (Current)
- Public site, WhatsApp registration, SEO, analytics.

### Phase 2 — Accounts & Dashboards
- Auth (Supabase/Firebase), student & parent portals, course catalog, announcements.

### Phase 3 — Live Learning
- Zoom/Whereby SDK embeds, class recordings, assignments, quizzes.

### Phase 4 — Full Platform
- Certificates, progress tracking, payments (Paystack/Flutterwave), teacher dashboard.

**Reserved routes:** `/login`, `/dashboard`, `/courses/[id]`, `/live/[sessionId]`, `/assignments`, `/certificates`.

---

## 🚢 Deployment

Recommended: **[Vercel](https://vercel.com/)** (zero-config for Next.js).

```bash
# 1. Push to GitHub
git push origin main

# 2. Import repo in Vercel → Deploy
# 3. Add custom domain (e.g., ammazacademy.com)
```

**Pre-launch checklist:**
- [ ] Replace text-based "A" logo in Navbar with official SVG
- [ ] Add real student images/videos to `/showcase`
- [ ] Connect `/api/enquiry` to email service
- [ ] Configure Google Analytics (GA4) + Meta Pixel
- [ ] Verify Google Maps embed coordinates
- [ ] Run Lighthouse audit (target >95 performance)
- [ ] Accessibility check (axe DevTools)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m "feat: add amazing feature"`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

**Conventions:**
- Follow TypeScript strict mode
- Keep content in `content/site-config.ts`
- Reuse `components/ui/*` before creating new components
- Match the brand tokens in `tailwind.config.ts`

---

## 📞 Contact

**Ammaz Academy**

- 📱 **Phone / WhatsApp:** [+234 907 051 0243](tel:+2349070510243) · [+234 810 559 7671](tel:+2348105597671)
- 💬 **WhatsApp keyword:** `AMMAZ`
- 📍 **Location:** Ahmadu Mai Marsandi Street, Gate 4, CBN Quarters

---

<p align="center">
  <strong>Ammaz Academy</strong> — <em>Helping Your Child Speak Well, Think Creatively, and Shine.</em>
</p>
```