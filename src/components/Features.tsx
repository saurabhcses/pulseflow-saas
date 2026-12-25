import { Activity, Database, Lock, RefreshCw, ShieldCheck, Webhook } from 'lucide-react';

const FEATURES = [
  {
    icon: Activity,
    title: 'Real-Time Telemetry',
    description: 'Monitor conversion funnels, latency, and revenue KPIs with sub-second live updates.',
  },
  {
    icon: Webhook,
    title: 'Instant Webhooks',
    description: 'Trigger automated actions from Stripe, GitHub, or custom REST APIs with automatic retries.',
  },
  {
    icon: Database,
    title: 'PostgreSQL Sync',
    description: 'Mirror business metrics directly to PostgreSQL without fragile ETL scripts.',
  },
  {
    icon: Lock,
    title: 'Role-Based Access',
    description: 'Control workspace access across admins, developers, and external clients.',
  },
  {
    icon: RefreshCw,
    title: 'Zero-Downtime Deploys',
    description: 'Versioned workflows let you test changes in staging before promoting to production.',
  },
  {
    icon: ShieldCheck,
    title: 'Audit-Ready Security',
    description: 'End-to-end TLS 1.3 encryption, scoped API keys, and 90-day immutable audit logs.',
  },
];

export function Features() {
  return (
    <section id="features" className="border-t border-slate-200 py-20 dark:border-slate-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Everything you need to run modern ops
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Built for engineering and product teams who want reliability without bloated setup.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
