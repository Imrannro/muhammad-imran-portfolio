import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
  RefreshCw,
  MessageSquare,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { MaskedLine, ParallaxNumeral, ScrollReveal } from './ui/DesignPrimitives';

interface FieldErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

interface FieldTouched {
  name: boolean;
  email: boolean;
  topic: boolean;
  message: boolean;
}

const inquiryTopics = [
  'Full Stack Developer Role',
  'DevOps Engineer Role',
  'ERP / CRM / Business App',
  'CI/CD & Consulting',
];

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqkenwby';

export const ContactSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [deliveryFailedRemote, setDeliveryFailedRemote] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: '',
    message: '',
  });

  const [touched, setTouched] = useState<FieldTouched>({
    name: false,
    email: false,
    topic: false,
    message: false,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setCopyError(false);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopyError(true);
      setTimeout(() => setCopyError(false), 2400);
    }
  };

  const validate = (data: typeof formData): FieldErrors => {
    const errors: FieldErrors = {};
    if (!data.name.trim()) {
      errors.name = 'Name or organization is required.';
    } else if (data.name.trim().length < 2) {
      errors.name = 'Please enter at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!data.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!emailRegex.test(data.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }

    if (!data.topic.trim()) {
      errors.topic = 'Select a topic or describe your inquiry subject.';
    } else if (data.topic.trim().length < 2) {
      errors.topic = 'Topic must be at least 2 characters.';
    }

    if (!data.message.trim()) {
      errors.message = 'Please share a brief overview of the role, project, or question.';
    } else if (data.message.trim().length < 10) {
      errors.message = `Please write at least 10 characters (${data.message.trim().length}/10).`;
    }

    return errors;
  };

  const errors = validate(formData);
  const isValidForm = Object.keys(errors).length === 0;

  const getFieldState = (field: keyof typeof formData): 'idle' | 'valid' | 'invalid' => {
    const isTouched = touched[field] || submitAttempted;
    if (isTouched && errors[field]) return 'invalid';
    if (isTouched && !errors[field] && formData[field].trim().length > 0) return 'valid';
    return 'idle';
  };

  const inputClass = (state: 'idle' | 'valid' | 'invalid') => {
    const base =
      'w-full px-3.5 py-3 min-h-[46px] rounded-sm border text-base sm:text-sm bg-[var(--bg-canvas)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:outline-none';
    if (state === 'invalid') {
      return `${base} border-[var(--status-error)] focus:ring-1 focus:ring-[var(--status-error)]`;
    }
    if (state === 'valid') {
      return `${base} border-[var(--status-success)]/70 focus:border-[var(--status-success)]`;
    }
    return `${base} border-[var(--border-hairline)] hover:border-[var(--border-strong)] focus:border-[var(--accent-lime)]`;
  };

  const handleFieldChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (status === 'error') {
      setStatus('idle');
      setStatusMessage(null);
      setDeliveryFailedRemote(false);
    }
  };

  const getMailtoUrl = () => {
    const topicText = formData.topic.trim() || 'Engineering Inquiry';
    const senderName = formData.name.trim() || 'Visitor';
    const subject = `[Portfolio Inquiry] ${topicText} — ${senderName}`;
    const body = [
      'Hello Muhammad Imran,',
      '',
      `Name: ${formData.name.trim() || '(Not provided)'}`,
      `Email: ${formData.email.trim() || '(Not provided)'}`,
      `Topic: ${topicText}`,
      '',
      'Message:',
      formData.message.trim() || 'I would like to discuss an engineering role or project.',
      '',
    ].join('\n');
    return `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const getWhatsAppUrl = () => {
    const text = [
      'Hi Muhammad Imran,',
      '',
      `Name: ${formData.name.trim() || 'Visitor'}${formData.email.trim() ? ` (${formData.email.trim()})` : ''}`,
      `Topic: ${formData.topic.trim() || 'Engineering Inquiry'}`,
      '',
      formData.message.trim() || 'I would like to discuss an engineering role or software project.',
    ].join('\n');
    return `${personalInfo.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setTouched({ name: true, email: true, topic: true, message: true });
    setDeliveryFailedRemote(false);

    if (!isValidForm) {
      setStatus('error');
      setStatusMessage('Please review the highlighted fields before sending.');
      return;
    }

    setIsSubmitting(true);
    setStatus('idle');
    setStatusMessage(null);

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      role: formData.topic.trim(),
      _replyto: formData.email.trim(),
      _subject: `[Portfolio Inquiry] ${formData.topic.trim()} - ${formData.name.trim()}`,
      message: formData.message.trim(),
    };

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        errors?: Array<{ field?: string; message?: string }>;
      } | null;

      if (response.ok && data?.ok !== false && !data?.error) {
        setStatus('success');
        setStatusMessage(
          `Your note has been delivered to ${personalInfo.email}.`
        );
        return;
      }

      const apiError =
        data?.errors?.map((item) => item.message).filter(Boolean).join(' ') ||
        data?.error ||
        `Form service responded with status ${response.status}.`;

      setDeliveryFailedRemote(true);
      setStatus('error');
      setStatusMessage(
        `${apiError} Nothing was discarded—you can send your drafted message directly via Email or WhatsApp below.`
      );
    } catch {
      setDeliveryFailedRemote(true);
      setStatus('error');
      setStatusMessage(
        'Could not reach the messaging service due to a network or browser blocker issue. Send your pre-filled message directly via Email or WhatsApp below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', topic: '', message: '' });
    setTouched({ name: false, email: false, topic: false, message: false });
    setSubmitAttempted(false);
    setStatus('idle');
    setStatusMessage(null);
    setDeliveryFailedRemote(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-14 sm:py-24 lg:py-32 px-4 sm:px-8 lg:px-12 border-t border-[var(--border-hairline)] overflow-hidden"
    >
      {/* Subtle Architectural Numeral Backdrop */}
      <ParallaxNumeral
        numeral="05"
        range={[-22, 22]}
        className="hidden lg:block absolute right-6 xl:right-14 top-8 font-display text-[14rem] xl:text-[18rem] font-extrabold leading-none tracking-[-0.06em] editorial-stroke-numeral-lime opacity-70"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10 sm:space-y-14 lg:space-y-16">
        {/* Expressive Editorial Closing Headline Band */}
        <div className="space-y-4 sm:space-y-6 pb-8 sm:pb-12 border-b border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[var(--ink-muted)]">
            <div className="flex items-center gap-3 tabular-nums">
              <span className="text-[var(--accent-lime)]">05</span>
              <span aria-hidden="true">/</span>
              <span>Contact &amp; Availability</span>
            </div>

            <div className="text-[var(--ink-secondary)]">
              {personalInfo.availability}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-8">
              <h2
                id="contact-heading"
                className="font-display text-[2rem] sm:text-5xl lg:text-[4.15rem] xl:text-[4.85rem] tracking-[-0.04em] leading-[0.95] text-[var(--ink-primary)] text-balance"
              >
                <MaskedLine className="font-medium text-[var(--ink-secondary)]">
                  Let’s talk about
                </MaskedLine>
                <MaskedLine
                  delay={0.06}
                  className="font-extrabold text-[var(--ink-primary)] lg:pl-10"
                >
                  your team or project
                  <span className="text-[var(--accent-lime)]">.</span>
                </MaskedLine>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:pb-1.5">
              <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-[1.68] max-w-md lg:ml-auto">
                Available for Full Stack Developer and DevOps Engineer roles, ERP/CRM systems, or deployment pipelines.
              </p>
            </div>
          </div>
        </div>

        {/* Asymmetrical Channels & Validated Composer */}
        <ScrollReveal delay={0.05}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
            {/* Left 5 Cols: Interactive Direct Channels & Location */}
            <div className="lg:col-span-5 space-y-6 sm:space-y-8">
              <div className="space-y-1">
                <div className="font-mono text-xs text-[var(--ink-muted)]">
                  Direct Channels
                </div>
                <p className="text-sm text-[var(--ink-secondary)]">
                  Reach out on whichever platform fits your workflow best.
                </p>
              </div>

              <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                {/* Email Row with Copy Action */}
                <div className="py-4 sm:py-5 flex items-center justify-between gap-4 group">
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                      Professional Email
                    </div>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="mt-1.5 inline-flex items-center gap-2 min-h-[44px] sm:min-h-0 text-base sm:text-[17px] font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-lime)] transition-colors break-all"
                    >
                      <span>{personalInfo.email}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent-lime)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={
                      copiedEmail
                        ? 'Email address copied to clipboard'
                        : 'Copy email address to clipboard'
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--ink-secondary)] hover:text-[var(--accent-lime)] hover:border-[var(--accent-lime)] transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--status-success)]" />
                        <span className="text-[var(--status-success)]">Copied</span>
                      </>
                    ) : copyError ? (
                      <span className="text-[var(--status-error)]">Failed</span>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* WhatsApp Row */}
                <a
                  href={personalInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 sm:py-5 min-h-[56px] flex items-center justify-between gap-4 group hover:bg-[var(--bg-surface)]/50 transition-colors px-0 sm:px-2 sm:-mx-2 rounded-sm"
                >
                  <div>
                    <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                      WhatsApp &amp; Phone
                    </div>
                    <div className="mt-1 font-mono text-sm sm:text-[15px] font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-lime)] transition-colors tabular-nums">
                      {personalInfo.phone}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)] group-hover:text-[var(--accent-lime)] transition-colors shrink-0">
                    <span>Message</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </a>

                {/* LinkedIn Row */}
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 sm:py-5 min-h-[56px] flex items-center justify-between gap-4 group hover:bg-[var(--bg-surface)]/50 transition-colors px-0 sm:px-2 sm:-mx-2 rounded-sm"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                      LinkedIn
                    </div>
                    <div className="mt-1 text-sm sm:text-[15px] font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-lime)] transition-colors truncate">
                      {personalInfo.linkedinHandle}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)] group-hover:text-[var(--accent-lime)] transition-colors shrink-0">
                    <span>Connect</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </a>

                {/* GitHub Row */}
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 sm:py-5 min-h-[56px] flex items-center justify-between gap-4 group hover:bg-[var(--bg-surface)]/50 transition-colors px-0 sm:px-2 sm:-mx-2 rounded-sm"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                      GitHub
                    </div>
                    <div className="mt-1 text-sm sm:text-[15px] font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-lime)] transition-colors truncate">
                      {personalInfo.githubHandle}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)] group-hover:text-[var(--accent-lime)] transition-colors shrink-0">
                    <span>Repositories</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </a>
              </div>

              {/* Grounded Location & Availability Metadata Box */}
              <dl className="studio-surface p-4 sm:p-6 space-y-3.5 sm:space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-3 border-b border-[var(--border-hairline)]">
                  <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Based In</dt>
                  <dd className="text-sm font-medium text-[var(--ink-primary)]">
                    {personalInfo.location}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-3 border-b border-[var(--border-hairline)]">
                  <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Arrangement</dt>
                  <dd className="text-sm text-[var(--ink-secondary)]">
                    {personalInfo.workMode}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <dt className="font-mono text-[11px] text-[var(--ink-muted)]">Current Status</dt>
                  <dd className="text-sm text-[var(--accent-lime)] font-medium">
                    {personalInfo.availability}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right 7 Cols: Validated Inquiry Composer */}
            <div className="lg:col-span-7">
              <div className="studio-surface p-5 sm:p-9 lg:p-10">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="contact-success"
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="py-6 sm:py-10 space-y-6"
                      role="status"
                    >
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-[var(--status-success-soft)] text-[var(--status-success)] border border-[var(--status-success)]/30">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>

                      <div className="space-y-2.5">
                        <div className="font-mono text-xs text-[var(--status-success)]">
                          Confirmed Delivery
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink-primary)]">
                          Message received, {formData.name.trim()}.
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] max-w-lg leading-relaxed">
                          {statusMessage}
                        </p>
                      </div>

                      <dl className="border-t border-b border-[var(--border-hairline)] py-4 space-y-2 text-xs font-mono">
                        <div className="flex flex-wrap gap-x-3 gap-y-1">
                          <dt className="text-[var(--ink-muted)] w-20 shrink-0">Topic</dt>
                          <dd className="text-[var(--ink-primary)]">{formData.topic.trim()}</dd>
                        </div>
                        <div className="flex flex-wrap gap-x-3 gap-y-1">
                          <dt className="text-[var(--ink-muted)] w-20 shrink-0">Reply to</dt>
                          <dd className="text-[var(--ink-primary)]">{formData.email.trim()}</dd>
                        </div>
                      </dl>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={resetForm}
                          className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-sm bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] text-sm font-semibold hover:bg-[var(--accent-lime-hover)] transition-colors cursor-pointer"
                        >
                          <RefreshCw className="w-4 h-4" />
                          <span>Send Another Message</span>
                        </button>

                        <a
                          href={getWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-sm border border-[var(--border-strong)] text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors"
                        >
                          <span>Follow up on WhatsApp</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      initial={prefersReduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-[var(--border-hairline)]">
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                          Start an inquiry
                        </h3>
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                          Direct inquiry
                        </span>
                      </div>

                      {status === 'error' && statusMessage && (
                        <div
                          role="alert"
                          className="p-4 rounded-sm border border-[var(--status-error)] bg-[var(--status-error-soft)] space-y-3"
                        >
                          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--status-error)]">
                            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{statusMessage}</span>
                          </div>

                          {deliveryFailedRemote && (
                            <div className="flex flex-wrap gap-2.5 pl-6">
                              <a
                                href={getMailtoUrl()}
                                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-sm bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors"
                              >
                                <Mail className="w-3.5 h-3.5" />
                                <span>Send Draft via Email App</span>
                              </a>
                              <a
                                href={getWhatsAppUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-sm bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)] transition-colors"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>Send Draft via WhatsApp</span>
                              </a>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <label
                              htmlFor="contact-name"
                              className="font-medium text-[var(--ink-secondary)]"
                            >
                              Name or organization
                            </label>
                            {getFieldState('name') === 'valid' && (
                              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--status-success)]">
                                <CheckCircle2 className="w-3 h-3" /> Valid
                              </span>
                            )}
                          </div>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            value={formData.name}
                            onChange={(e) => handleFieldChange('name', e.target.value)}
                            onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                            placeholder="Your name or company"
                            aria-invalid={getFieldState('name') === 'invalid'}
                            aria-describedby={
                              getFieldState('name') === 'invalid' ? 'err-name' : undefined
                            }
                            className={inputClass(getFieldState('name'))}
                          />
                          {getFieldState('name') === 'invalid' && errors.name && (
                            <p
                              id="err-name"
                              className="text-xs text-[var(--status-error)] flex items-center gap-1"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{errors.name}</span>
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <label
                              htmlFor="contact-email"
                              className="font-medium text-[var(--ink-secondary)]"
                            >
                              Email address
                            </label>
                            {getFieldState('email') === 'valid' && (
                              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--status-success)]">
                                <CheckCircle2 className="w-3 h-3" /> Valid
                              </span>
                            )}
                          </div>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={(e) => handleFieldChange('email', e.target.value)}
                            onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                            placeholder="you@company.com"
                            aria-invalid={getFieldState('email') === 'invalid'}
                            aria-describedby={
                              getFieldState('email') === 'invalid' ? 'err-email' : undefined
                            }
                            className={inputClass(getFieldState('email'))}
                          />
                          {getFieldState('email') === 'invalid' && errors.email && (
                            <p
                              id="err-email"
                              className="text-xs text-[var(--status-error)] flex items-center gap-1"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{errors.email}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <label
                            htmlFor="contact-topic"
                            className="font-medium text-[var(--ink-secondary)]"
                          >
                            Topic or role
                          </label>
                          {getFieldState('topic') === 'valid' && (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--status-success)]">
                              <CheckCircle2 className="w-3 h-3" /> Ready
                            </span>
                          )}
                        </div>

                        <div
                          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                          role="group"
                          aria-label="Quick topic presets"
                        >
                          {inquiryTopics.map((topic) => {
                            const active = formData.topic === topic;
                            return (
                              <button
                                key={topic}
                                type="button"
                                onClick={() => {
                                  handleFieldChange('topic', topic);
                                  setTouched((p) => ({ ...p, topic: true }));
                                }}
                                aria-pressed={active}
                                className={`px-3 py-2.5 min-h-[44px] rounded-sm text-left text-xs font-medium border transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] border-[var(--accent-lime)] font-semibold'
                                    : 'bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                                }`}
                              >
                                {topic}
                              </button>
                            );
                          })}
                        </div>

                        <input
                          id="contact-topic"
                          name="topic"
                          type="text"
                          value={formData.topic}
                          onChange={(e) => handleFieldChange('topic', e.target.value)}
                          onBlur={() => setTouched((p) => ({ ...p, topic: true }))}
                          placeholder="Or type a custom subject (e.g. Backend API, Laravel System)"
                          aria-invalid={getFieldState('topic') === 'invalid'}
                          aria-describedby={
                            getFieldState('topic') === 'invalid' ? 'err-topic' : undefined
                          }
                          className={inputClass(getFieldState('topic'))}
                        />
                        {getFieldState('topic') === 'invalid' && errors.topic && (
                          <p
                            id="err-topic"
                            className="text-xs text-[var(--status-error)] flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.topic}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <label
                            htmlFor="contact-message"
                            className="font-medium text-[var(--ink-secondary)]"
                          >
                            Message
                          </label>
                          <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                            {formData.message.trim().length} / 10 min
                          </span>
                        </div>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) => handleFieldChange('message', e.target.value)}
                          onBlur={() => setTouched((p) => ({ ...p, message: true }))}
                          placeholder="Share context about the role, technical requirements, timeline, or system you want to build..."
                          aria-invalid={getFieldState('message') === 'invalid'}
                          aria-describedby={
                            getFieldState('message') === 'invalid' ? 'err-message' : undefined
                          }
                          className={inputClass(getFieldState('message'))}
                        />
                        {getFieldState('message') === 'invalid' && errors.message && (
                          <p
                            id="err-message"
                            className="text-xs text-[var(--status-error)] flex items-center gap-1"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.message}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-3 pt-1">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="group w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-sm bg-[var(--accent-lime)] text-[var(--accent-lime-ink)] text-sm font-semibold hover:bg-[var(--accent-lime-hover)] transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Delivering Message...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              <span>Send Message</span>
                            </>
                          )}
                        </button>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <a
                            href={getMailtoUrl()}
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] transition-colors"
                          >
                            <Mail className="w-4 h-4 text-[var(--ink-muted)]" />
                            <span>Open Email App</span>
                          </a>

                          <a
                            href={getWhatsAppUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] transition-colors"
                          >
                            <span>Send via WhatsApp</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                          </a>
                        </div>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
