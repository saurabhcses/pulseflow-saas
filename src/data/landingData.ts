export interface PreviewTab {
  id: string;
  label: string;
  headline: string;
  summary: string;
  metrics: { label: string; value: string; delta: string }[];
  highlights: string[];
}

export interface PricingTier {
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  popular?: boolean;
  cta: string;
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PREVIEW_TABS: PreviewTab[] = [
  {
    id: 'analytics',
    label: 'Live Analytics',
    headline: 'Real-time revenue & funnel telemetry',
    summary: 'Track conversion rates, active sessions, and MRR growth in one unified view without writing SQL.',
    metrics: [
      { label: 'Monthly Recurring Revenue', value: '$48,920', delta: '+18.4%' },
      { label: 'Activation Rate', value: '64.2%', delta: '+6.1%' },
      { label: 'Avg. Response Time', value: '142ms', delta: '-24ms' },
    ],
    highlights: [
      'Sub-second event ingestion across web & mobile',
      'Automated anomaly alerts in Slack & email',
      'Exportable board-ready reports in one click',
    ],
  },
  {
    id: 'automation',
    label: 'Workflow Builder',
    headline: 'Visual triggers that eliminate manual ops',
    summary: 'Connect Stripe, GitHub, Slack, and PostgreSQL to automate onboarding, billing alerts, and CRM updates.',
    metrics: [
      { label: 'Automated Runs / Day', value: '12,480', delta: '+31.0%' },
      { label: 'Hours Saved / Week', value: '42 hrs', delta: 'Team-wide' },
      { label: 'Execution Success', value: '99.94%', delta: 'SLA Met' },
    ],
    highlights: [
      'Zero-code conditional branching & retries',
      'Built-in webhook verification and rate limiting',
      'Full execution audit log for every workflow run',
    ],
  },
  {
    id: 'team',
    label: 'Team & Permissions',
    headline: 'Enterprise-grade RBAC out of the box',
    summary: 'Invite clients, contractors, and teammates with granular workspace permissions and SSO support.',
    metrics: [
      { label: 'Active Workspaces', value: '18', delta: '4 Regions' },
      { label: 'Audit Events Logged', value: '1.2M', delta: '90d Retention' },
      { label: 'SSO Compliance', value: 'SOC2', delta: 'Ready' },
    ],
    highlights: [
      'Role-based access control (Owner, Admin, Member, Viewer)',
      'Scoped API tokens with instant revocation',
      'Real-time activity feed across all environments',
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Starter',
    description: 'For solo founders and early-stage MVPs.',
    monthlyPrice: 19,
    yearlyPrice: 15,
    cta: 'Start Free Trial',
    features: [
      'Up to 3 team members',
      '10,000 automated workflow runs/mo',
      'Real-time analytics dashboard',
      'Email & Slack notifications',
    ],
  },
  {
    name: 'Growth',
    description: 'For scaling SaaS teams and agencies.',
    monthlyPrice: 49,
    yearlyPrice: 39,
    popular: true,
    cta: 'Get Started Now',
    features: [
      'Up to 15 team members',
      '100,000 automated workflow runs/mo',
      'Custom webhooks & PostgreSQL sync',
      'Role-based access control (RBAC)',
      'Priority 24/7 chat support',
    ],
  },
  {
    name: 'Enterprise',
    description: 'For high-volume organizations with custom SLAs.',
    monthlyPrice: 149,
    yearlyPrice: 119,
    cta: 'Book a Demo',
    features: [
      'Unlimited team members',
      'Unlimited workflow executions',
      'Dedicated VPC & SAML SSO',
      '99.99% uptime SLA guarantee',
      'Dedicated solutions engineer',
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote: 'PulseFlow replaced three separate monitoring and automation tools for us. Our onboarding time dropped from 4 days to 20 minutes.',
    author: 'Aarav Sharma',
    role: 'CTO, FinScale',
  },
  {
    quote: 'The live analytics and Slack alerts caught a checkout regression within 90 seconds. Worth every penny.',
    author: 'Elena Rostova',
    role: 'Head of Product, Cartly',
  },
  {
    quote: 'Clean UI, rock-solid APIs, and our clients love the exportable weekly reports.',
    author: 'Marcus Chen',
    role: 'Founder, PixelCraft Studio',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Do I need a credit card to start the 14-day free trial?',
    answer: 'No. You can start with full access to Growth features for 14 days without entering payment details.',
  },
  {
    question: 'Can I switch between Monthly and Yearly billing anytime?',
    answer: 'Yes, you can upgrade, downgrade, or switch billing cycles directly from your workspace billing settings with automatic proration.',
  },
  {
    question: 'Does PulseFlow integrate with PostgreSQL and custom REST APIs?',
    answer: 'Yes! PulseFlow supports native PostgreSQL sync, outgoing/incoming webhooks, and custom REST API connectors out of the box.',
  },
  {
    question: 'How secure is my workspace data?',
    answer: 'All data is encrypted in transit (TLS 1.3) and at rest (AES-256), with granular role-based permissions and full audit logs.',
  },
];
