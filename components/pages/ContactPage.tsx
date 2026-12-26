'use client';

import React, { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/i18n';

interface ContactFormState {
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_STATE: ContactFormState = {
  name: '',
  email: '',
  organization: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<ContactFormState | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = copy.contact.errors.name;
    }
    if (!form.email.trim()) {
      nextErrors.email = copy.contact.errors.emailEmpty;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = copy.contact.errors.emailInvalid;
    }
    if (!form.subject.trim()) {
      nextErrors.subject = copy.contact.errors.subject;
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = copy.contact.errors.message;
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !payload?.ok) {
        setSubmitError(payload?.error || copy.contact.submitErrorFallback);
        return;
      }

      setSubmittedData({ ...form });
      setForm(INITIAL_STATE);
    } catch {
      setSubmitError(copy.contact.submitErrorFallback);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof ContactFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const inputBase =
    'w-full min-h-[46px] px-4 py-2.5 rounded-md border border-line-strong bg-canvas text-sm text-ink placeholder:text-ink-subtle/75 transition-colors focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15';

  return (
    <div>
      <Hero
        eyebrow={copy.contact.eyebrow}
        title={copy.contact.title}
        subtitle={copy.contact.subtitle}
        compact
      />

      <section className="border-b border-line bg-canvas py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Info Ledger (open hairline separation, zero extra boxes) */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                  {copy.contact.leftHeading}
                </h2>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {copy.contact.leftDesc}
                </p>
              </div>

              <dl className="border-t border-line divide-y divide-line">
                <div className="py-5 space-y-1">
                  <dt className="font-mono text-[11px] text-ink-subtle tracking-[0.1em] uppercase">
                    {copy.contact.companyLabel}
                  </dt>
                  <dd className="text-base font-medium text-ink">
                    Fivers Corp
                  </dd>
                </div>

                <div className="py-5 space-y-1">
                  <dt className="font-mono text-[11px] text-ink-subtle tracking-[0.1em] uppercase">
                    {copy.contact.locationLabel}
                  </dt>
                  <dd className="text-base text-ink">
                    {copy.contact.locationValue}
                  </dd>
                </div>

                {/* Tampil setelah email atau nomor WhatsApp resmi diisi di i18n.ts */}
                {!copy.contact.directContactValue.startsWith('[') && (
                  <div className="py-5 space-y-1">
                    <dt className="font-mono text-[11px] text-ink-subtle tracking-[0.1em] uppercase">
                      {copy.contact.directContactLabel}
                    </dt>
                    <dd className="text-sm text-ink font-mono">
                      <a
                        href={`mailto:${copy.contact.directContactValue}`}
                        className="underline underline-offset-4 hover:text-accent"
                      >
                        {copy.contact.directContactValue}
                      </a>
                    </dd>
                  </div>
                )}

                <div className="py-5 space-y-1">
                  <dt className="font-mono text-[11px] text-ink-subtle tracking-[0.1em] uppercase">
                    {copy.contact.focusLabel}
                  </dt>
                  <dd className="text-sm text-ink-muted leading-relaxed">
                    {copy.contact.focusValue}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              {submittedData ? (
                <div
                  role="status"
                  className="surface-card rounded-lg p-7 sm:p-11 space-y-6 border-accent/35"
                >
                  <div className="w-12 h-12 rounded-md bg-accent-soft text-accent flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-2xl font-semibold text-ink tracking-tight">
                      {copy.contact.successTitle}
                    </h3>
                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {copy.contact.successBodyPrefix}{' '}
                      <span className="text-ink font-medium">
                        {submittedData.name}
                      </span>
                      . {copy.contact.successBodyMiddle}{' '}
                      <span className="text-ink font-medium">
                        &ldquo;{submittedData.subject}&rdquo;
                      </span>{' '}
                      {copy.contact.successBodySuffix}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="btn-secondary inline-flex items-center justify-center min-h-[46px] w-full sm:w-auto px-6 py-2.5 rounded-md text-sm font-medium cursor-pointer"
                    >
                      {copy.contact.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="surface-card rounded-lg p-6 sm:p-9 lg:p-11 space-y-6"
                >
                  {submitError && (
                    <div
                      role="alert"
                      className="p-4 rounded-md border border-warn/35 bg-warn-soft flex items-start gap-3"
                    >
                      <AlertCircle className="w-5 h-5 text-warn shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <p className="text-sm font-semibold text-ink">
                          {copy.contact.submitErrorTitle}
                        </p>
                        <p className="text-xs sm:text-sm text-ink-muted">
                          {submitError}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-ink"
                      >
                        {copy.contact.nameLabel}{' '}
                        <span className="text-accent">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder={copy.contact.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        className={inputBase}
                      />
                      {errors.name && (
                        <p className="text-xs text-warn">{errors.name}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-ink"
                      >
                        {copy.contact.emailLabel}{' '}
                        <span className="text-accent">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder={copy.contact.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        className={inputBase}
                      />
                      {errors.email && (
                        <p className="text-xs text-warn">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-organization"
                        className="block text-sm font-medium text-ink"
                      >
                        {copy.contact.orgLabel}
                      </label>
                      <input
                        id="contact-organization"
                        type="text"
                        value={form.organization}
                        onChange={(e) =>
                          handleChange('organization', e.target.value)
                        }
                        placeholder={copy.contact.orgPlaceholder}
                        className={inputBase}
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-medium text-ink"
                      >
                        {copy.contact.subjectLabel}{' '}
                        <span className="text-accent">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        placeholder={copy.contact.subjectPlaceholder}
                        aria-invalid={Boolean(errors.subject)}
                        className={inputBase}
                      />
                      {errors.subject && (
                        <p className="text-xs text-warn">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-ink"
                      >
                        {copy.contact.messageLabel}{' '}
                        <span className="text-accent">*</span>
                      </label>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          form.message.trim().length >= 10
                            ? 'text-accent'
                            : 'text-ink-subtle'
                        }`}
                      >
                        {form.message.trim().length}/10+
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder={copy.contact.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      className={`${inputBase} py-3 resize-y`}
                    />
                    {errors.message && (
                      <p className="text-xs text-warn">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-line">
                    <p className="text-xs text-ink-subtle pt-2">
                      {copy.contact.requiredHintPrefix}{' '}
                      <span className="text-accent">*</span>{' '}
                      {copy.contact.requiredHintSuffix}
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group btn-primary inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto mt-2 px-7 py-3 rounded-md text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{copy.contact.sendingLabel}</span>
                        </>
                      ) : (
                        <>
                          <span>{copy.contact.submitLabel}</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
