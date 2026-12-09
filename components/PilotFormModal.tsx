'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { INTRO_CALL_URL } from '@/lib/cta';

type SubmitEvent = { preventDefault(): void };

// TODO: Connect to backend/API/email service on form submit.
// Recommended integrations:
//   - Custom API route: POST /api/leads  (create app/api/leads/route.ts)
//   - Resend / SendGrid for email notification
//   - HubSpot / Pipedrive for CRM ingestion
// Replace the console.log in handleSubmit() below.

const COMPANY_SIZES = ['1–50', '51–150', '151–350', '350+'] as const;

interface FormValues {
  fullName: string;
  workEmail: string;
  phoneNumber: string;
  companyName: string;
  role: string;
  companySize: string;
  improvements: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL: FormValues = {
  fullName: '',
  workEmail: '',
  phoneNumber: '',
  companyName: '',
  role: '',
  companySize: '',
  improvements: '',
};

function validate(v: FormValues): FormErrors {
  const e: FormErrors = {};
  if (!v.fullName.trim())    e.fullName    = 'Required';
  if (!v.workEmail.trim())   e.workEmail   = 'Required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.workEmail))
                              e.workEmail   = 'Enter a valid work email';
  if (!v.companyName.trim()) e.companyName = 'Required';
  if (!v.role.trim())        e.role        = 'Required';
  if (!v.companySize)        e.companySize = 'Please select a size';
  return e;
}

export default function PilotFormModal() {
  const [open,        setOpen]        = useState(false);
  const [values,      setValues]      = useState<FormValues>(INITIAL);
  const [errors,      setErrors]      = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting,  setSubmitting]  = useState(false);
  const [submitted,   setSubmitted]   = useState(false);

  useEffect(() => {
    function onOpen() { setOpen(true); }
    window.addEventListener('open-pilot-form', onOpen);
    return () => window.removeEventListener('open-pilot-form', onOpen);
  }, []);

  // Lock page scroll while open. overflow:hidden alone does not stop
  // background scrolling on iOS Safari, so pin the body in place too.
  useEffect(() => {
    if (!open) return;
    const scrollY = window.scrollY;
    const { style } = document.body;
    style.position = 'fixed';
    style.top = `-${scrollY}px`;
    style.left = '0';
    style.right = '0';
    style.overflow = 'hidden';
    return () => {
      style.position = '';
      style.top = '';
      style.left = '';
      style.right = '';
      style.overflow = '';
      window.scrollTo({ top: scrollY, behavior: 'instant' });
    };
  }, [open]);

  function close() {
    setOpen(false);
    setTimeout(() => {
      setValues(INITIAL);
      setErrors({});
      setSubmitError(null);
      setSubmitting(false);
      setSubmitted(false);
    }, 250);
  }

  function set(key: keyof FormValues, val: string) {
    setValues(v => ({ ...v, [key]: val }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  }

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const errs = validate(values);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch('https://backend.matana-il.com/public/pilot-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName:        values.fullName,
          workEmail:       values.workEmail,
          companyName:     values.companyName,
          role:            values.role,
          companySize:     values.companySize,
          improvementGoal: values.improvements || undefined,
          phoneNumber:     values.phoneNumber  || undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setSubmitError((data as { message?: string }).message ?? 'Something went wrong. Please try again.');
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError('Could not submit. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60"
        onClick={close}
        aria-hidden="true"
      />

      {/* Dialog — relative container is NOT overflow-y-auto so absolute children don't scroll */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pilot-form-title"
        className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[95vh] max-h-[95dvh] flex flex-col"
      >
        {/* Gradient accent — non-scrolling */}
        <div className="shrink-0 h-1 bg-gradient-to-r from-violet-600 to-blue-600 rounded-t-3xl sm:rounded-t-3xl" />

        {/* Close button — absolute to dialog (not the scrollable body), always visible */}
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-4 z-10 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors text-slate-400 hover:text-slate-700"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1 px-7 sm:px-9 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:pb-9 pt-4">
          {submitted
            ? <SuccessView onClose={close} />
            : <FormView values={values} errors={errors} submitError={submitError} submitting={submitting} set={set} onSubmit={handleSubmit} />
          }
        </div>
      </div>
    </div>
  );
}

// ── Success state ───────────────────────────────────────────────────────────

function SuccessView({ onClose }: { onClose: () => void }) {
  return (
    <div className="text-center py-6">
      <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-5">
        <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">Thanks — we&apos;ll be in touch soon</h3>
      <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto mb-7">
        We received your details and will contact you to set up a simple MATANA pilot for your company.
      </p>
      <button
        type="button"
        onClick={onClose}
        className="inline-flex items-center justify-center bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold px-6 py-2.5 rounded-xl hover:brightness-110 transition-all text-sm"
      >
        Close
      </button>
      <div className="mt-4">
        <a
          href={INTRO_CALL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-violet-600 hover:text-violet-700 hover:underline underline-offset-2 transition-colors"
        >
          Prefer to choose a time now? →
        </a>
      </div>
    </div>
  );
}

// ── Form ───────────────────────────────────────────────────────────────────

function FormView({
  values, errors, submitError, submitting, set, onSubmit,
}: {
  values: FormValues;
  errors: FormErrors;
  submitError: string | null;
  submitting: boolean;
  set: (key: keyof FormValues, val: string) => void;
  onSubmit: (e: SubmitEvent) => void;
}) {
  return (
    <>
      <div className="mb-7">
        <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-200 rounded-full px-3.5 py-1 mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
          <span className="text-violet-700 text-xs font-semibold">Free Pilot</span>
        </div>
        <h2 id="pilot-form-title" className="text-2xl font-bold text-slate-900 mb-2 leading-snug">
          Let&apos;s set up MATANA for your company
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          Tell us a bit about your team and we&apos;ll help you launch a simple pilot — no commitment.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-4">

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full name" error={errors.fullName} required>
            <input
              type="text"
              placeholder="Sarah Chen"
              value={values.fullName}
              onChange={e => set('fullName', e.target.value)}
              className={inputCls(!!errors.fullName)}
            />
          </Field>
          <Field label="Work email" error={errors.workEmail} required>
            <input
              type="email"
              placeholder="sarah@company.com"
              value={values.workEmail}
              onChange={e => set('workEmail', e.target.value)}
              className={inputCls(!!errors.workEmail)}
            />
          </Field>
        </div>

        <Field label="Phone number" hint="Optional">
          <input
            type="tel"
            placeholder="+972 50 123 4567"
            value={values.phoneNumber}
            onChange={e => set('phoneNumber', e.target.value)}
            className={inputCls(false)}
          />
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Company name" error={errors.companyName} required>
            <input
              type="text"
              placeholder="Acme Corp"
              value={values.companyName}
              onChange={e => set('companyName', e.target.value)}
              className={inputCls(!!errors.companyName)}
            />
          </Field>
          <Field label="Your role / title" error={errors.role} required>
            <input
              type="text"
              placeholder="HR Manager"
              value={values.role}
              onChange={e => set('role', e.target.value)}
              className={inputCls(!!errors.role)}
            />
          </Field>
        </div>

        <Field label="Company size" error={errors.companySize} required>
          <div className="grid grid-cols-4 gap-2 mt-0.5">
            {COMPANY_SIZES.map(s => (
              <button
                key={s}
                type="button"
                onClick={() => set('companySize', s)}
                className={[
                  'py-2.5 text-sm font-semibold rounded-xl border transition-all',
                  values.companySize === s
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white border-transparent shadow-sm'
                    : errors.companySize
                      ? 'bg-red-50 text-slate-600 border-red-200 hover:border-violet-300'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-violet-300 hover:text-violet-700',
                ].join(' ')}
              >
                {s}
              </button>
            ))}
          </div>
        </Field>

        <Field label="What are you looking to improve?" hint="Optional">
          <textarea
            placeholder="e.g. employee gifting, perks program, event management…"
            value={values.improvements}
            onChange={e => set('improvements', e.target.value)}
            rows={3}
            className={`${inputCls(false)} resize-none`}
          />
        </Field>

        {submitError && (
          <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
            <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold py-3.5 rounded-xl hover:brightness-110 transition-all shadow-lg shadow-violet-500/25 text-base mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? 'Sending…' : 'Start my free pilot →'}
        </button>

        <p className="text-center text-xs text-slate-400">
          No commitment. We&apos;ll reach out within 24 hours.
        </p>
      </form>
    </>
  );
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function Field({
  label, error, hint, required, children,
}: {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-sm font-medium text-slate-700">
          {label}
          {required && <span className="text-violet-500 ml-0.5">*</span>}
        </label>
        {error
          ? <span className="text-xs text-red-500">{error}</span>
          : hint && <span className="text-xs text-slate-400">{hint}</span>
        }
      </div>
      {children}
    </div>
  );
}

function inputCls(hasError: boolean) {
  return [
    'w-full px-3.5 py-2.5 text-base sm:text-sm rounded-xl border transition-all',
    'text-slate-900 placeholder:text-slate-400',
    'focus:outline-none focus:ring-2 focus:border-transparent',
    hasError
      ? 'border-red-300 bg-red-50 focus:ring-red-300'
      : 'border-slate-200 bg-white focus:ring-violet-300',
  ].join(' ');
}
