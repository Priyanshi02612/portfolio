import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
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
import { CHARACTER_ASSETS, PROFILE } from '../data/portfolio';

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
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: 'idle',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [charError, setCharError] = useState(false);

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
    <section id="contact" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="soft-card rounded-[2rem] p-6 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Side: Waving 3D Character + Floating Icons + Direct Details */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center text-center lg:col-span-5"
            >
              {/* Cyan Circular Frame with Floating Social Icons */}
              <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[310px] sm:w-[310px]">
                <div className="relative h-full w-full rounded-full border-[3px] border-cyan bg-surface p-2 cyan-frame-glow">
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-b from-[#EDF8FC] to-[#CFEAF8] dark:from-[#18314A] dark:to-[#102133]">
                    {!charError ? (
                      <img
                        src={CHARACTER_ASSETS.contact}
                        alt="Priyanshi Kalsariya — 3D character smiling and waving hello"
                        loading="lazy"
                        onError={() => setCharError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-4xl font-extrabold text-gradient-cyan">
                        Hi!
                      </div>
                    )}
                  </div>
                </div>

                {/* Floating Email Icon */}
                <motion.a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Priyanshi"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="soft-card absolute top-4 -left-2 flex h-11 w-11 items-center justify-center rounded-full border-cyan/40 text-cyan transition-transform hover:scale-110"
                >
                  <Mail size={18} />
                </motion.a>

                {/* Floating LinkedIn Icon */}
                <motion.a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="soft-card absolute top-6 -right-2 flex h-11 w-11 items-center justify-center rounded-full border-cyan/40 text-cyan transition-transform hover:scale-110"
                >
                  <Linkedin size={18} />
                </motion.a>

                {/* Floating GitHub Icon */}
                <motion.a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut' }}
                  className="soft-card absolute -bottom-1 right-10 flex h-11 w-11 items-center justify-center rounded-full border-cyan/40 text-text transition-transform hover:scale-110 hover:text-cyan"
                >
                  <Github size={18} />
                </motion.a>
              </div>

              {/* Actual Contact Details */}
              <div className="mt-8 w-full space-y-2.5 text-left">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-surface-subtle px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Mail size={16} className="shrink-0 text-cyan" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate text-xs font-semibold text-text hover:text-cyan sm:text-sm"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-bold text-text-secondary transition-colors hover:border-cyan hover:text-cyan"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={12} className="text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-surface-subtle px-4 py-3">
                    <Phone size={15} className="shrink-0 text-cyan" />
                    <span className="text-xs font-semibold text-text">
                      {PROFILE.phone}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-surface-subtle px-4 py-3">
                    <MapPin size={15} className="shrink-0 text-cyan" />
                    <span className="truncate text-xs font-semibold text-text">
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Heading + Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-4 py-1 text-xs font-bold uppercase tracking-wider text-cyan">
                <Send size={12} />
                <span>Get In Touch</span>
              </span>

              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
                Let&apos;s{' '}
                <span className="text-gradient-cyan">Work Together</span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                Have a project in mind or an exciting opportunity? I&apos;d love
                to hear from you!
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-7 space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-text-secondary"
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
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-2xl border border-border bg-surface-subtle px-4 py-3 text-sm text-text placeholder:text-text-secondary/60 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/25"
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-500"
                      >
                        <AlertCircle size={13} />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-text-secondary"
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
                      className="mt-1.5 w-full rounded-2xl border border-border bg-surface-subtle px-4 py-3 text-sm text-text placeholder:text-text-secondary/60 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/25"
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-500"
                      >
                        <AlertCircle size={13} />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-bold uppercase tracking-wider text-text-secondary"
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
                    placeholder="Full-Stack Developer role, project collaboration, or inquiry"
                    className="mt-1.5 w-full rounded-2xl border border-border bg-surface-subtle px-4 py-3 text-sm text-text placeholder:text-text-secondary/60 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/25"
                  />
                  {errors.subject && (
                    <p
                      id="error-subject"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-500"
                    >
                      <AlertCircle size={13} />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-text-secondary"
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
                    placeholder="Tell me about your team, project, or opportunity..."
                    className="mt-1.5 w-full resize-y rounded-2xl border border-border bg-surface-subtle px-4 py-3 text-sm text-text placeholder:text-text-secondary/60 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/25"
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-500"
                    >
                      <AlertCircle size={13} />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {submitState.status === 'success' && (
                  <div
                    role="status"
                    className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-xs leading-relaxed text-text"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-emerald-500"
                      />
                      <div>
                        <p className="font-bold">{submitState.message}</p>
                        <p className="mt-0.5 text-text-secondary">
                          Your message was delivered directly to {PROFILE.email}.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs leading-relaxed text-text"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        size={16}
                        className="mt-0.5 shrink-0 text-rose-500"
                      />
                      <div>
                        <p className="font-bold">{submitState.message}</p>
                        {submitState.fallbackMailto && (
                          <p className="mt-1 text-text-secondary">
                            You can also{' '}
                            <a
                              href={submitState.fallbackMailto}
                              className="font-bold text-cyan underline"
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
                  className="gradient-cyan-blue inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_-6px_rgba(0,180,216,0.5)] transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan sm:text-[15px]"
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
          </div>
        </div>
      </div>
    </section>
  );
}
