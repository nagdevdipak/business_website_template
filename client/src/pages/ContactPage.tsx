import { useState, type FormEvent } from 'react';
import { JourneyStrip } from '../components/common/JourneyStrip';
import { NoticeBanner } from '../components/common/NoticeBanner';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { ORG_PLACEHOLDER } from '../data/sitemap';
import { apiPost } from '../lib/api';

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function validate(values: ContactFormState) {
    const next: Partial<Record<keyof ContactFormState, string>> = {};
    if (!values.name.trim()) next.name = 'Please enter your full name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) next.subject = 'Please enter a subject.';
    if (values.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitting(true);
    try {
      await apiPost<{ id: string; status: string }>('/contact', {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch (err: unknown) {
      setSubmitted(false);
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to submit enquiry right now. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <section className="bg-executive-band border-b border-navy-800/80 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} />
          <div className="mt-6 inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-gold-400" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
              Contact Us
            </p>
          </div>
          <h1 className="mt-2.5 text-3xl font-bold tracking-tight sm:text-4xl">Get in Touch</h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            Contact details below are editable placeholders awaiting official organization
            information.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <NoticeBanner title="Live API endpoint:">
          Submissions are validated client- and server-side and posted to{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-navy-950">
            POST /api/v1/contact
          </code>
          .
        </NoticeBanner>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-navy-950">Send an Enquiry</h2>

            {submitted && (
              <div
                role="status"
                className="mt-5 rounded-lg border border-emerald-200 border-l-4 border-l-emerald-600 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
              >
                Thank you — your enquiry has been received and recorded.
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-red-200 border-l-4 border-l-red-600 bg-red-50 px-4 py-3 text-sm text-red-900"
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-900 focus:outline-2 focus:outline-navy-900"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-900 focus:outline-2 focus:outline-navy-900"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-700">
                    Phone Number (optional)
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-900 focus:outline-2 focus:outline-navy-900"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700">
                    Subject <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-900 focus:outline-2 focus:outline-navy-900"
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700">
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:border-navy-900 focus:outline-2 focus:outline-navy-900"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-11 items-center rounded-lg bg-navy-950 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 motion-reduce:transition-none hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 disabled:opacity-60"
              >
                {submitting ? 'Submitting…' : 'Submit Enquiry'}
              </button>
            </form>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 border-t-2 border-t-gold-400 bg-white p-6 shadow-2xs sm:p-8">
              <h2 className="text-lg font-bold text-navy-950">Organization Contact Details</h2>
              <dl className="mt-5 space-y-4 divide-y divide-slate-100 text-sm">
                <div className="pt-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </dt>
                  <dd className="mt-1 text-slate-900">{ORG_PLACEHOLDER.email}</dd>
                </div>
                <div className="pt-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Phone
                  </dt>
                  <dd className="mt-1 text-slate-900">{ORG_PLACEHOLDER.phone}</dd>
                </div>
                <div className="pt-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Address
                  </dt>
                  <dd className="mt-1 text-slate-900">{ORG_PLACEHOLDER.address}</dd>
                </div>
                <div className="pt-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Office Hours
                  </dt>
                  <dd className="mt-1 text-slate-900">{ORG_PLACEHOLDER.hours}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>

      <JourneyStrip currentIndex={9} compact />
    </div>
  );
}
