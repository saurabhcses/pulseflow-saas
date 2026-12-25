import { FormEvent, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid work email.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setCompany('');
  };

  return (
    <section id="contact" className="border-t border-slate-200 py-20 dark:border-slate-800">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-600 to-cyan-600 p-8 text-white shadow-xl sm:p-12 dark:border-slate-800">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                Ready to automate your workflow?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-indigo-100">
                Book a personalized 15-minute walkthrough or start your 14-day free trial right away.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-3 rounded-2xl bg-white p-5 text-slate-900 shadow-lg dark:bg-slate-950 dark:text-white"
            >
              {submitted ? (
                <div className="flex flex-col items-center py-6 text-center">
                  <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                  <h3 className="mt-3 text-base font-bold">Demo Request Received!</h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    We will reach out within 24 hours with your workspace invite.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <>
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-900"
                  />
                  <input
                    type="email"
                    placeholder="Work Email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-900"
                  />
                  <input
                    type="text"
                    placeholder="Company (Optional)"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-900"
                  />
                  {error && <p className="text-xs font-medium text-red-600">{error}</p>}
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                  >
                    <Send className="h-4 w-4" />
                    <span>Request Demo</span>
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
