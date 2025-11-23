# Filer — Instant AI Meeting Dossiers
Filer is a watsonx-powered agent cockpit that turns any company name into a board-ready briefing in under 30 seconds. It packages live web signals, historical filings, and playbook-ready talking points into a single experience built for SDRs, solution engineers, and operators racing through a hackathon timeline.

## Why it matters
- **Buyers expect instant context.** Filer automates competitive intel, risk scans, and executive insights that normally take days.
- **Compliance built in.** IBM watsonx.governance sits inside the flow to keep generated dossiers auditable.
- **Demo-to-production ready.** Next.js App Router + React 19 + Tailwind 4 form a deployable baseline you can ship the same weekend you prototype.

## Experience flow
```mermaid
flowchart LR
    User[Prospect researcher] -->|Enter domain or log in| Hero[Landing / Hero]
    Hero -->|Generate| Dashboard[Agent Dashboard]
    Dashboard -->|Uploads / drag & drop| Docs[Document Neural Core]
    Dashboard -->|Click report| Modal[Briefing Modal]
    Dashboard -->|Need chat| Watson[Watson Orchestrate Widget]
    Modal -->|CTA| Share[Export / share link (planned)]
    Hero --> Auth[Auth portal w/ login-register surfaces]
```

## Architecture & ingredients
- **Frontend:** Next.js 16 App Router, React 19, TypeScript, Client Components with Framer Motion micro-interactions.
- **Design system:** Tailwind 4 tokens (navy/cream palette, Inter font stack), `clsx` + `tailwind-merge` helper (`src/lib/utils.ts`) and lucide-react iconography.
- **State + animation:** Local component state for flows, motion primitives for nav and modals; ready for Zustand orchestration (dependency already installed).
- **IBM watsonx:** `src/components/WatsonChat.tsx` and `src/app/layout.tsx` bootstrap the Watson Orchestrate chat loader via env-driven script injection.
- **Assets:** Marketing 3D renders live in `public/`, referenced by hero and dashboard scenes.

```mermaid
graph TD
    subgraph UI
      HeroSection[src/components/landing/hero.tsx]
      Dashboard[src/app/page.tsx]
      Auth[src/app/auth/page.tsx]
      UIPrimitives[src/components/ui/*]
    end
    subgraph Platform
      NextApp[Next.js App Router]
      Tailwind[tailwind.config.ts]
    end
    subgraph AI
      WatsonChat[src/components/WatsonChat.tsx]
      WXO[IBM watsonx Orchestrate]
    end
    HeroSection --> NextApp
    Dashboard --> NextApp
    Auth --> NextApp
    WatsonChat --> NextApp
    NextApp --> Tailwind
    WatsonChat --> WXO
```

## Directory map
| Path | Purpose |
| --- | --- |
| `src/app/page.tsx` | Main dashboard + dossier grid, report modal, upload rail, and agent modules. |
| `src/app/auth/page.tsx` | Split-panel login/register playground with animated overlay for demos. |
| `src/components/ui/` | Shared Button/Input/Loading primitives aligned with Tailwind tokens. |
| `src/components/landing/hero.tsx` | Marketing hero with lead capture CTA and social proof. |
| `src/components/WatsonChat.tsx` | Embeds IBM Watson Orchestrate widget with env-driven config. |
| `public/*.png` | Brand illustrations referenced by hero/dashboard. |

## Environment & configuration
Create `.env.local` with the following keys (staging credentials go through IBM secrets manager):
```
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_WXO_HOST_URL=https://<your-tenant>/
NEXT_PUBLIC_WXO_ORCHESTRATION_ID=orchestration-guid
NEXT_PUBLIC_WXO_AGENT_ID=agent-id
NEXT_PUBLIC_WXO_AGENT_ENV_ID=environment-id
NEXT_PUBLIC_WXO_CRN=crn:v1:bluemix:public:...
NEXTAUTH_SECRET=super-secure-random
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
```

## Getting started
1. **Install dependencies:** `npm install` (Node 18+ recommended for React 19 features).  
2. **Run locally:** `npm run dev` → http://localhost:3000 (landing + dashboard) and `/auth` for the hero auth canvas.  
3. **Production build:** `npm run build && npm run start` to mimic Vercel behavior.  
4. **Quality gate:** `npm run lint` (ESLint 9 + `eslint-config-next`). No automated tests yet—run manual smoke checks across hero, dashboard, and auth flows.

## UX + storytelling toolkit
- Brand palette lives in `tailwind.config.ts` (navy `#212844`, cream `#F0E8D5`, semantic accents).  
- Typography tokens (`display-xl`, `body-l`, etc.) enable consistently bold headlines without hunting for CSS.  
- Framer Motion drives nav glider, dossier cards, and auth overlay to keep the hackathon demo punchy.  
- Drop-in assets (`public/hero.png`, `public/login.png`, etc.) tell the story during investor or judge walkthroughs.

## Go-to-market notes
- **Persona alignment:** SDRs prepping for enterprise meetings, partner managers, and IBM sellers demonstrating watsonx governance.  
- **Key proof points:** Show Watson chat co-pilot answering questions about the dossier, highlight compliance badge, and call out 14-day trial in the auth surface.  
- **Next experiments:** hook up Google OAuth via NextAuth, persist document uploads to object storage, and emit shareable dossier links with watermarking.

## Quality, security, and next steps
- Environment secrets never live in the repo; run through `.env.local` and platform secrets on deploy.  
- Add unit/UI tests next (Playwright component tests + Jest for utilities) and wire up CI lint/build gates.  
- Planned roadmap: document ingestion queue, CRM push (HubSpot/Salesforce), AI assurance dashboard, and analytics instrumentation for upload-to-brief conversion.
