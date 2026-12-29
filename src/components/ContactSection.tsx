import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { DoodleAsterisk, SparkleStar } from './EditorialDoodles';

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
  const [modalOpen, setModalOpen] = useState(false);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: 'idle',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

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
          data.message ||
          'Message sent successfully. Thank you for reaching out!',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Could not reach the mail server. You can send your message directly via your email app below.',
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
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Wide Pastel Yellow Brushstroke-Style Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-[2.5rem] border-2 border-ink bg-yellow px-6 py-12 text-center sticker-shadow sm:px-12 sm:py-16"
        >
          {/* Decorative Organic Brushstroke Accents */}
          <svg
            viewBox="0 0 1200 320"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          >
            <path
              d="M-30 60 C 190 10, 420 90, 680 34 C 900 -10, 1080 55, 1240 20"
              stroke="#FAF7F0"
              strokeWidth="44"
              strokeLinecap="round"
            />
            <path
              d="M-20 275 C 240 220, 520 315, 810 250 C 980 215, 1110 270, 1230 240"
              stroke="#C5E65B"
              strokeWidth="36"
              strokeLinecap="round"
            />
          </svg>

          <SparkleStar
            className="pointer-events-none absolute top-6 left-6 h-8 w-8 hidden sm:block"
            color="#FFFFFF"
          />
          <DoodleAsterisk
            className="pointer-events-none absolute right-8 bottom-6 h-8 w-8 hidden sm:block"
            color="#1746D1"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <span className="inline-block rounded-full border border-ink/20 bg-paper px-4 py-1 font-hand text-xl font-bold text-royal -rotate-1">
              let&apos;s collaborate
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl sm:leading-[1.12]">
              Have a project in mind?
              <span className="block text-royal">
                Let&apos;s build something amazing together!
              </span>
            </h2>

            {/* Primary Royal Blue Button */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-royal px-8 py-4 text-base font-bold text-white sticker-shadow transition-all duration-200 hover:-translate-y-0.5 hover:bg-royal-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-yellow"
              >
                <Send size={17} />
                <span>Get In Touch</span>
              </button>
            </div>

            {/* Direct Contact & Profile Links */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-paper px-4 py-2 text-xs font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-royal hover:text-royal sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              >
                <Linkedin size={15} className="text-royal" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-paper px-4 py-2 text-xs font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-royal hover:text-royal sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-paper px-4 py-2 text-xs font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-royal hover:text-royal sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              >
                <Mail size={15} className="text-coral" />
                <span>Email</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Priyanshi-Kalsariya-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-paper px-4 py-2 text-xs font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-royal hover:text-royal sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
              >
                <Download size={15} className="text-royal" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Editorial Contact Modal (Preserves /api/contact SMTP Form) */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[2rem] border-2 border-ink bg-cream p-6 sticker-shadow sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-ink/12 pb-4">
                <div>
                  <span className="font-hand text-xl font-bold text-coral">
                    say hello!
                  </span>
                  <h3
                    id="contact-modal-title"
                    className="font-display text-2xl font-extrabold text-royal sm:text-3xl"
                  >
                    Send a Message
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close contact dialog"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 bg-paper text-ink transition-colors hover:bg-coral hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Direct Email Copy Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-ink/15 bg-paper px-4 py-3">
                <div className="flex min-w-0 items-center gap-2.5 text-sm font-semibold text-ink">
                  <Mail size={16} className="shrink-0 text-coral" />
                  <span className="truncate">{PROFILE.email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-cream px-3 py-1 text-xs font-bold text-ink transition-colors hover:border-royal hover:text-royal"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} className="text-royal" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-ink"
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
                      className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/25"
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        className="mt-1 flex items-center gap-1 text-xs font-medium text-coral"
                      >
                        <AlertCircle size={12} />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-ink"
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
                      aria-describedby={
                        errors.email ? 'error-email' : undefined
                      }
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/25"
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="mt-1 flex items-center gap-1 text-xs font-medium text-coral"
                      >
                        <AlertCircle size={12} />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-bold uppercase tracking-wider text-ink"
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
                    aria-describedby={
                      errors.subject ? 'error-subject' : undefined
                    }
                    placeholder="Full-Stack role, project inquiry, or collaboration"
                    className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/25"
                  />
                  {errors.subject && (
                    <p
                      id="error-subject"
                      className="mt-1 flex items-center gap-1 text-xs font-medium text-coral"
                    >
                      <AlertCircle size={12} />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-ink"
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
                    aria-describedby={
                      errors.message ? 'error-message' : undefined
                    }
                    placeholder="Tell me about your team, project, or timeline..."
                    className="mt-1.5 w-full resize-y rounded-xl border border-ink/20 bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/25"
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      className="mt-1 flex items-center gap-1 text-xs font-medium text-coral"
                    >
                      <AlertCircle size={12} />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {submitState.status === 'success' && (
                  <div
                    role="status"
                    className="rounded-xl border border-ink/20 bg-lime/55 p-3.5 text-xs font-medium text-ink"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-royal"
                      />
                      <div>
                        <p className="font-bold">{submitState.message}</p>
                        <p className="mt-0.5 text-ink-muted">
                          Delivered to {PROFILE.email}.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-xl border border-coral bg-coral/15 p-3.5 text-xs font-medium text-ink"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle
                        size={16}
                        className="mt-0.5 shrink-0 text-coral"
                      />
                      <div>
                        <p className="font-bold">{submitState.message}</p>
                        {submitState.fallbackMailto && (
                          <p className="mt-1">
                            You can also{' '}
                            <a
                              href={submitState.fallbackMailto}
                              className="font-bold text-royal underline"
                            >
                              send via your email app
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-royal px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-royal-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
