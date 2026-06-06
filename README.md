# PSAistudio - SaaS Payment Platform

A modern SaaS payment website built with Next.js, Tailwind CSS, and TypeScript, deployed on EdgeOne Pages with Cloud Functions.

## Features

- **Secure Payments** — PCI-compliant payment processing with end-to-end encryption and fraud detection.
- **Subscription Billing** — Flexible recurring billing with trials, coupons, proration, and multi-plan support.
- **Developer-First API** — RESTful APIs with SDKs, webhooks, and sandbox environments.
- **Responsive Design** — Optimized for desktop and mobile devices.
- **TypeScript** — Full type safety across the codebase.
- **Data-Driven Content** — All text content is centralized in `src/data/content.ts` for easy updates and i18n readiness.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui |
| Backend | Express.js via EdgeOne Cloud Functions |
| Icons | Lucide React |

## Project Structure

```
psaistudio-payment-website/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout & metadata
│   │   └── page.tsx            # Main page
│   ├── components/ui/          # Reusable UI components (shadcn/ui)
│   ├── data/
│   │   └── content.ts          # Centralized content data layer
│   └── lib/
│       └── utils.ts            # Utility functions
├── cloud-functions/express/    # Express Cloud Function
│   └── [[default]].js
├── public/                     # Static assets
├── package.json
└── edgeone.json                # EdgeOne Pages config
```

## Local Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
edgeone pages dev
```

Visit [http://localhost:8088](http://localhost:8088) to view the application.

### Build for Production

```bash
edgeone pages build
```

## Deployment on EdgeOne Pages

1. Push your code to a GitHub repository.
2. Go to the [EdgeOne Pages console](https://edgeone.ai/pages/new).
3. Create a new project and select your GitHub repository as the source.
4. The build command and output directory are auto-detected from `edgeone.json`.
5. Click **Deploy**.

[![Deploy with EdgeOne Pages](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://edgeone.ai/pages/new?from=github&template=express-template)

## Documentation

- [EdgeOne Pages Docs](https://pages.edgeone.ai/document/node-functions)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Express.js Documentation](https://expressjs.com)

## License

MIT
