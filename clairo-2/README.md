# Clairo — Contract Lifecycle Management

A simple, powerful CLM tool built for small businesses and freelancers. Create, manage, and track all your contracts in one place — with AI-powered drafting and review.

---

## Features

- **Dashboard** — Live overview of contract stats, expiry alerts, and recent activity
- **Contract Repository** — Searchable, filterable contract list with full detail views
- **9 Templates** — NDA, Service Agreement, Retainer, Freelance, Lease, MOU, Vendor, Employment, Software License
- **3-Step Contract Wizard** — Template → Fill Details → AI-Generated Preview → Save
- **AI Drafting** — Generate complete contracts from plain English descriptions
- **AI Review** — Risk analysis, missing clauses, and recommendations per contract
- **AI Refine** — Iterate on AI-generated drafts with natural language instructions
- **Edit & Version History** — Full edit flow with history tracking
- **Contacts** — Party/client directory linked to contracts
- **LocalStorage** — Zero backend required; all data stored client-side

---

## Quick Start

### 1. Clone / download the project

```bash
cd clairo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure your API key

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-...
```

Get your key at: https://console.anthropic.com

### 4. Run locally

```bash
npm run dev
```

Open http://localhost:3000

---

## Deployment

### Deploy to Vercel (Recommended — Free tier works)

1. Push this folder to a GitHub repository
2. Go to https://vercel.com → New Project → Import your repo
3. Add environment variable: `ANTHROPIC_API_KEY` = your key
4. Click Deploy

That's it. You get a shareable URL like `https://clairo-yourname.vercel.app`

### Deploy to Netlify

1. Push to GitHub
2. Connect repo at https://netlify.com
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Add env var `ANTHROPIC_API_KEY` in Site Settings → Environment Variables
6. Deploy

### Self-host (VPS / DigitalOcean)

```bash
npm run build
npm start
# Runs on port 3000
# Use nginx as reverse proxy for port 80/443
```

---

## Project Structure

```
clairo/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Redirects to /dashboard
│   ├── globals.css             # Full design system
│   ├── api/
│   │   └── ai/route.ts         # Anthropic API proxy (generate, review, improve)
│   ├── dashboard/page.tsx      # Overview dashboard
│   ├── contracts/
│   │   ├── page.tsx            # Contract list
│   │   ├── new/page.tsx        # 3-step creation wizard
│   │   └── [id]/
│   │       ├── page.tsx        # Contract detail (doc + history + AI review)
│   │       └── edit/page.tsx   # Edit contract
│   ├── templates/page.tsx      # Template gallery
│   ├── ai-draft/page.tsx       # AI drafting assistant
│   └── contacts/page.tsx       # Contact directory
├── components/
│   ├── layout/Sidebar.tsx      # Navigation sidebar
│   └── ui/StatusBadge.tsx      # Reusable UI components
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   ├── store.ts                # Data layer + seed data
│   └── utils.ts                # Helpers
├── .env.local.example          # Environment template
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## Customization

### Add your business name
Edit `components/layout/Sidebar.tsx` — change "Your Business" and the logo.

### Add more templates
Edit `lib/store.ts` → `TEMPLATES` array. Add a new entry with `id`, `name`, `fields`, etc.

### Change color scheme
All colors are CSS variables in `app/globals.css` under `:root`. Swap the accent color:
```css
--accent: #6366f1;   /* Change to your brand color */
```

### Add PDF export
Install `jspdf` (already in dependencies):
```typescript
import jsPDF from 'jspdf'
const doc = new jsPDF()
doc.text(contract.content, 10, 10)
doc.save(`${contract.name}.pdf`)
```

### Multi-user / database
Replace `localStorage` calls in `lib/store.ts` with API calls to your backend (Supabase, PlanetScale, Firebase, etc.)

---

## Selling This

Suggested pricing tiers:

| Plan | Price | Contracts | AI Drafts/mo |
|------|-------|-----------|--------------|
| Free | ₹0 | 5 | 3 |
| Solo | ₹499/mo | Unlimited | 20 |
| Business | ₹1,499/mo | Unlimited | Unlimited + Team |

Recommended monetization:
- Gate AI features behind a paid plan (check subscription in `/api/ai/route.ts`)
- Add Razorpay or Stripe for payments
- Add Supabase for multi-user data isolation
- White-label for specific industries (CA firms, agencies, recruiters)

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **CSS Variables** (no Tailwind — fully custom design system)
- **Anthropic Claude** via API
- **LocalStorage** for data persistence
- **Google Fonts** (Sora + DM Mono)

---

## License

MIT — Use freely, modify, sell, white-label.
