# DanceWearHub 💃🧦

**Agentic Commerce platform for dancewear discovery, personalization, and logistics.**

## The Problem

Dancers struggle to find properly fitting dancewear online. Standard e-commerce fails to account for dance-specific needs: shoe sizing varies by dance style, clothing must allow full range of motion, and colors need to match performance requirements. Retailers face high return rates and low conversion due to misfit purchases.

## Solution

DanceWearHub uses AI-driven agentic commerce to create personalized fit predictions, style recommendations, and automated logistics for dancewear.

### Key Features

- **Fit Intelligence Engine**: Analyzes dancer's measurements, dance style, brand preferences to recommend exact sizes across 50+ dancewear brands
- **Style Stylist Agent**: Recommends outfits based on dance genre, performance theme, budget, and color requirements
- **Performance-Ready Filter**: Only shows items that allow full splits, jumps, and turns (based on fabric stretch and cut)
- **Group Order Orchestrator**: Handles company/studio orders with size distribution, budget allocation, and delivery coordination
- **Returns Optimization**: Prevents returns by improving fit accuracy; when returns happen, routes to nearest collection point

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Node.js + Express, Prisma ORM
- **Database**: PostgreSQL (Supabase)
- **AI/Agents**: OpenAI GPT-4o for recommendation logic, custom fit prediction models
- **Payments**: Stripe Connect (multi-vendor)
- **Storage**: Cloudflare R2 for product images
- **Deployment**: Vercel (frontend), Railway (backend)

## Unicorn Potential

- **$150M+ dancewear market** with 30% return rates → massive efficiency gain
- **Defensible moat**: proprietary fit data across brands, dance-style-specific constraints, network of studio partnerships
- **Revenue streams**: transaction fees (8%), premium stylist agent subscriptions (studios), B2B integration fees, affiliate commissions
- **Vertical AI**: Fit agent → size prediction API for other retailers → become the "Fit Intelligence layer" for fashion
- **Path to monopoly**: Start with dance, expand to gymnastics, figure skating, cheerleading → "movement sports" category

## Quick Start

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env.local
# Edit .env.local with your Supabase and Stripe keys

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
/app                    # Next.js App Router pages
  /api                  # API routes (Express-style)
  /components           # React components
  /lib                  # Utilities, Prisma client, AI agents
  /types                # TypeScript definitions
/prisma                 # Database schema
/public                 # Static assets
```

## License

MIT

## Contact

Built by DanceTech Unicorn Factory — [ClawHub](https://clawhub.ai/arunnadarasa)