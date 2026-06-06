/**
 * Centralized content data layer for PSAistudio SaaS Payment Platform.
 * All user-facing text is extracted here for maintainability and i18n readiness.
 */

// ── Navigation ──────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const navItems: NavItem[] = [
  {
    label: "EdgeOne Pages",
    href: "https://pages.edgeone.ai",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/TencentEdgeOne/express-template",
    external: true,
  },
];

// ── Hero Section ────────────────────────────────────────────────────────────

export interface HeroContent {
  title: string;
  description: string;
}

export const heroContent: HeroContent = {
  title: "PSAistudio - SaaS Payment Platform",
  description:
    "PSAistudio provides a modern, secure, and scalable payment infrastructure for SaaS businesses. Accept subscriptions, one-time payments, and invoices with a seamless developer experience.",
};

// ── CTA Buttons ─────────────────────────────────────────────────────────────

export interface CTAButton {
  label: string;
  href: string;
  variant: "primary" | "outline";
  external?: boolean;
}

export const ctaButtons: CTAButton[] = [
  {
    label: "Get Started",
    href: "https://edgeone.ai/pages/new?from=github&template=express-template",
    variant: "primary",
    external: true,
  },
  {
    label: "View Documentation",
    href: "https://pages.edgeone.ai/document/node-functions",
    variant: "outline",
    external: true,
  },
];

// ── Features ────────────────────────────────────────────────────────────────

export interface Feature {
  title: string;
  description: string;
}

export const featuresContent: Feature[] = [
  {
    title: "Secure Payments",
    description:
      "PCI-compliant payment processing with end-to-end encryption and fraud detection built in.",
  },
  {
    title: "Subscription Billing",
    description:
      "Flexible recurring billing with support for trials, coupons, proration, and multi-plan subscriptions.",
  },
  {
    title: "Developer-First API",
    description:
      "RESTful APIs with comprehensive SDKs, webhooks, and sandbox environments for rapid integration.",
  },
];

// ── Pricing Plans ───────────────────────────────────────────────────────────

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export const pricingContent: PricingPlan[] = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    features: [
      "Up to 100 transactions/mo",
      "Basic payment processing",
      "Email support",
    ],
    cta: "Start Free",
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    features: [
      "Unlimited transactions",
      "Subscription billing",
      "Webhooks & API access",
      "Priority support",
    ],
    cta: "Go Pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: [
      "Volume discounts",
      "Dedicated account manager",
      "Custom integrations",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
  },
];

// ── Code Demo ───────────────────────────────────────────────────────────────

export const codeDemoContent = {
  filePath: "./cloud-functions/express/[[default]].js",
  code: `import express from "express";
const app = express();

// Add logging middleware
app.use((req, res, next) => {
  console.log(\`[Log] \${req.method} \${req.url}\`);
  next();
});

// Add root route handling
app.get("/", (req, res) => {
  res.json({ message: "Hello from Express on Cloud Functions!" });
});

// Export the handling function
export default app;`,
};

// ── API Demo Section ────────────────────────────────────────────────────────

export const apiDemoContent = {
  buttonLabel: "Execute API Call",
  resultLabel: "API Call Result:",
  errorMessage: "Error: Failed to call API",
};

// ── Footer ──────────────────────────────────────────────────────────────────

export interface FooterContent {
  text: string;
}

export const footerContent: FooterContent = {
  text: "Powered by EdgeOne Pages",
};
