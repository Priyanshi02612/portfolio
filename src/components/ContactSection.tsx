import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string; fallbackMailto?: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim()) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!data.message.trim()) {
      nextErrors.message = 'Please enter your message.';
    } else if (data.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    return nextErrors;
  };

  const buildMailtoUrl = (data: FormValues) => {
    const subjectEncoded = encodeURIComponent(data.subject.trim());
    const bodyEncoded = encodeURIComponent(
      `Hi Priyanshi,\n\n${data.message.trim()}\n\n---\nFrom: ${data.name.trim()}\nReply-to: ${data.email.trim()}`,
    );
    return `mailto:${PROFILE.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;
  };

  const handleChange =
    (field: keyof FormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
      if (submitState.status !== 'idle') {
        setSubmitState({ status: 'idle' });
      }
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitState({ status: 'idle' });

    const payload: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitState({
          status: 'error',
          message:
            data.error ||
            'Unable to send your message right now. Please try again or email directly.',
          fallbackMailto: buildMailtoUrl(payload),
        });
        return;
      }

      setValues(INITIAL_VALUES);
      setErrors({});
      setSubmitState({
        status: 'success',
        message:
          data.message || 'Message sent successfully. Thank you for reaching out!',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Could not reach the mail server. Please ensure the backend server is running or use your email app directly.',
        fallbackMailto: buildMailtoUrl(payload),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="overflow-hidden rounded-3xl border border-border bg-contrast-bg p-6 text-contrast-text shadow-card sm:p-10 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
            {/* Left Info Column */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-status-ok" />
                  <span>06 / GET IN TOUCH · {PROFILE.availability}</span>
                </div>

                <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
                  Let&apos;s Build Something Great Together.
                </h2>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-contrast-muted sm:text-base">
                  I&apos;m currently open to Full-Stack Developer opportunities
                  and exciting software development projects. Feel free to reach
                  out to discuss potential opportunities or collaborations.
                </p>

                <div className="mt-8 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                        <Mail size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-contrast-muted">
                          Email
                        </div>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="block truncate text-sm font-medium text-contrast-text hover:underline"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-contrast-text transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={13} className="text-status-ok" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                        <Phone size={18} />
                      </div>
                      <div>
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-contrast-muted">
                          Phone
                        </div>
                        <div className="text-sm font-medium text-contrast-text">
                          {PROFILE.phone}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                        <MapPin size={18} />
                      </div>
                      <div>
                        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-contrast-muted">
                          Location
                        </div>
                        <div className="text-sm font-medium text-contrast-text">
                          {PROFILE.location}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 pt-4">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-contrast-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-contrast-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Right Form Column */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-contrast-muted"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-contrast-text placeholder:text-contrast-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                  />
                  {errors.name && (
                    <p
                      id="error-name"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle size={13} />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-contrast-muted"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-contrast-text placeholder:text-contrast-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle size={13} />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-contrast-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Full-Stack role, project collaboration, or inquiry"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-contrast-text placeholder:text-contrast-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle size={13} />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-contrast-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={handleChange('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Tell me about your team, project, or opportunity..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-contrast-text placeholder:text-contrast-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                />
                {errors.message && (
                  <p
                    id="error-message"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle size={13} />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/15 p-3.5 text-xs leading-relaxed text-contrast-text"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-emerald-400"
                    />
                    <div>
                      <p className="font-semibold">{submitState.message}</p>
                      <p className="mt-0.5 text-contrast-muted">
                        Your message was delivered directly to {PROFILE.email}.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-red-400/40 bg-red-500/15 p-3.5 text-xs leading-relaxed text-contrast-text"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      size={16}
                      className="mt-0.5 shrink-0 text-red-400"
                    />
                    <div>
                      <p className="font-semibold">{submitState.message}</p>
                      {submitState.fallbackMailto && (
                        <p className="mt-1 text-contrast-muted">
                          You can also{' '}
                          <a
                            href={submitState.fallbackMailto}
                            className="font-semibold text-accent underline"
                          >
                            send via your default email app
                          </a>
                          .
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-solid px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-solid-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
