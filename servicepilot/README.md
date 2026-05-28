# ServicePilot

**AI-powered local service matching — from request to booked work.**

ServicePilot is a production-ready Next.js website for a local home services platform. It helps homeowners and property managers describe a repair, renovation, cleaning, turnover, or home-service need, then qualifies and routes the request to the right local service provider.

## Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Language**: TypeScript
- **Deployment**: Vercel-ready

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, how it works, services, trust |
| `/services` | Full services directory |
| `/property-managers` | Landing page for landlords and PMs |
| `/providers` | Provider recruitment + interest form |
| `/about` | Mission, values, and roadmap |
| `/contact` | Contact info + contact form |
| `/request` | Primary conversion — service request form |

## Components

All reusable components live in `/components`:

- `Header` — sticky nav with mobile hamburger menu
- `Footer` — links, contact info, disclaimer
- `FloatingCTA` — fixed "Request Service" button on all pages except `/request`
- `CTAButton` — multi-variant button component
- `HeroSection` — homepage hero
- `HowItWorksStep` — numbered step card
- `ServiceCard` — tappable service category card
- `TrustCard` — icon + text feature card
- `PropertyManagerSection` — homepage PM section
- `ProviderSection` — homepage provider section
- `RequestForm` — full intake form with validation
- `ContactForm` — contact page form (client component)

## Development

```bash
npm install
npm run dev       # Start dev server at http://localhost:3000
npm run build     # Production build
npm run lint      # ESLint check
```

## Upcoming Integrations (Phase 2)

See `TODO` comments in `components/RequestForm.tsx` for the full integration plan:

1. **Supabase** — save leads to `service_requests` table
2. **n8n** — trigger automation workflow on submission
3. **Twilio** — SMS confirmation to customer
4. **Email** — SendGrid/Resend confirmation via n8n
5. **OpenRouter/AI** — score lead urgency, extract structured scope
6. **Provider routing** — match and notify the right provider

## Brand

- **Colors**: Navy `#0a1628`, Accent blue `#0ea5e9`, White, Slate grays
- **Tone**: Confident, modern, clear — AI is the engine, not the message
- **Region**: Starting in Dayton, Ohio (Kettering, Beavercreek, Centerville, Springfield)

## Deployment

Deploy directly to Vercel. No environment variables required for Phase 1.

For Phase 2, add:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
N8N_WEBHOOK_URL=
```
