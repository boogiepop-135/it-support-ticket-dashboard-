# IT Support Ticket Dashboard

An operational analytics dashboard for IT support ticket management — built as a portfolio project targeting **IT Analyst**, **Data Analyst**, and **Support Analyst** roles.

> The interface is designed to feel like a real internal tool used daily by an IT operations team — not a generic SaaS demo. It prioritizes information density, workflow visibility, and technical credibility over decorative UI.

---

## Live Demo

Deploy to Vercel in one click (see [Deployment](#deployment)).

---

## Features

| Area | Details |
|---|---|
| **KPI Strip** | Total tickets · Open/Active · SLA Compliance % · Avg Resolution Time · P1 Open · Reopened Rate |
| **Filters** | Date range · Priority (multi) · Category (multi) · Team (multi) · Status (multi) |
| **Weekly Trend** | Area chart — tickets opened vs. resolved per week, spanning the full dataset period |
| **SLA Breach Rate** | Bar chart — breach % by priority (P1–P4), with inline data table |
| **Category Breakdown** | Horizontal bar chart — volume + breached tickets per category |
| **Severity Distribution** | Radial bar chart — ticket count and % by priority level |
| **Team Performance** | Grouped bar chart — assigned vs. resolved per team + avg resolution + breach rate |
| **Auto Insights** | 5 computed findings: SLA status, worst category, slowest team, peak week, critical open |
| **Ticket Table** | Sortable by 7 columns · paginated (20/page) · monospace IDs · dense layout |
| **Dark / Light Mode** | Dark-first; theme persisted via `next-themes` |

---

## Stack

```
Next.js 14      App Router, static export
TypeScript      Strict mode
Tailwind CSS    v3, class-based dark mode
Recharts        v2 — AreaChart, BarChart, RadialBarChart
date-fns        v3 — date parsing and weekly bucketing
next-themes     Dark / light toggle
lucide-react    Minimal icon set
```

No backend. All data is loaded from `public/data/tickets.json` at build time.

---

## Dataset

`public/data/tickets.json` — 250 synthetic tickets spanning **November 2024 to May 2025**.

| Field | Description |
|---|---|
| `id` | `INC-YYYY-NNNNN` format |
| `category` | Software · Hardware · Network · Access/Auth · Email · Security · Infrastructure |
| `priority` | P1 Critical · P2 High · P3 Medium · P4 Low |
| `status` | Open · In Progress · Resolved · Closed · Reopened |
| `team` | Service Desk · Desktop Support · Network Ops · IAM · Security Ops · Infrastructure |
| `slaTarget` | Hours: P1=4 · P2=8 · P3=24 · P4=72 |
| `resolutionTime` | Actual hours to resolve (null if unresolved) |
| `slaBreached` | Whether `resolutionTime > slaTarget` |

To regenerate the dataset with a new seed:

```bash
node scripts/generate-data.mjs
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Local development

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/it-support-ticket-dashboard.git
cd it-support-ticket-dashboard

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deployment

### Vercel (recommended)

**Option A — Vercel CLI**

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Next.js and sets the correct build settings.

**Option B — GitHub integration**

1. Push the repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the repository.
4. Accept the default settings (Framework: Next.js, Build: `npm run build`, Output: `.next`).
5. Click **Deploy**.

No environment variables are required.

**Build settings (if configuring manually)**

| Setting | Value |
|---|---|
| Framework | Next.js |
| Build command | `npm run build` |
| Output directory | `.next` |
| Install command | `npm install` |

---

## Project Structure

```
src/
├── app/
│   ├── globals.css           # Tailwind base + chart overrides + utility classes
│   ├── layout.tsx            # Root layout: fonts, ThemeProvider
│   └── page.tsx              # Entry point → <Dashboard />
│
├── components/
│   ├── charts/
│   │   ├── CategoryBreakdownChart.tsx
│   │   ├── SeverityDistributionChart.tsx
│   │   ├── SLABreachChart.tsx
│   │   ├── TeamPerformanceChart.tsx
│   │   └── WeeklyTrendChart.tsx
│   ├── dashboard/
│   │   ├── Dashboard.tsx     # Root client component — filter state
│   │   ├── DashboardHeader.tsx
│   │   ├── FilterBar.tsx
│   │   ├── InsightsPanel.tsx
│   │   ├── KPICard.tsx
│   │   ├── KPIStrip.tsx
│   │   └── TicketTable.tsx
│   └── ui/
│       ├── Badges.tsx        # PriorityBadge · StatusBadge · SLABadge
│       ├── MultiSelect.tsx   # Headless multi-select dropdown
│       ├── ThemeProvider.tsx
│       └── ThemeToggle.tsx
│
├── hooks/
│   └── useTickets.ts         # Filter state + filtered dataset
│
├── lib/
│   ├── data.ts               # Loads tickets.json
│   ├── insights.ts           # Auto-generated text findings
│   ├── metrics.ts            # KPI, chart, and analytics calculations
│   └── utils.ts              # cn(), formatHours(), formatDate()
│
└── types/
    └── ticket.ts             # Ticket interface + enums

public/
└── data/
    └── tickets.json          # 250-ticket synthetic dataset

scripts/
└── generate-data.mjs         # Dataset generator (Node.js, no deps)
```

---

## Why This Project Belongs in a Technical Portfolio

This project demonstrates skills that are directly relevant to IT Analyst, Data Analyst, and Support Operations roles:

**Data analysis skills**
- Aggregation of multi-dimensional ticket data (by category, priority, team, time)
- SLA compliance calculation across priority tiers
- Trend detection: volume vs. resolution rate over time
- Reopened rate as a proxy for resolution quality

**Operational thinking**
- The metrics chosen — SLA compliance, avg resolution time, P1 open count — are the exact KPIs real IT operations teams track
- The filter system mirrors the queries a support manager would run daily
- Auto-generated insights identify bottlenecks without requiring manual analysis

**Technical credibility**
- TypeScript strict mode throughout
- Data transformation logic separated from presentation (`lib/metrics.ts`)
- Controlled filter state with `useMemo` for performance
- Sortable, paginated table with multiple sort keys

**Design discipline**
- Avoids the "AI-generated frontend" trap: no gradients, no card shadows, no hero sections
- Layout, typography, and color choices demonstrate understanding of information hierarchy
- The interface looks like a tool someone would actually use in an office

---

## Future Improvements

| Area | Idea |
|---|---|
| **Data** | Connect to a real ITSM API (ServiceNow, Jira Service Management, Freshdesk) |
| **Persistence** | Save filter presets to localStorage |
| **Drill-down** | Click a chart bar to filter the table to that segment |
| **Ticket detail** | Expandable row or modal with full ticket history |
| **Export** | CSV export of filtered ticket set |
| **Alerting** | Threshold indicators on KPI cards (configurable targets) |
| **Time comparison** | Week-over-week or month-over-month delta on KPIs |
| **Search** | Full-text search across ticket titles and assignees |
| **Auth** | Role-based views (analyst vs. manager) |
| **Testing** | Unit tests for `metrics.ts` with Vitest |

---

## License

MIT
