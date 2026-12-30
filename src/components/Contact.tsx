import React, { useState } from 'react';
import { Phone, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, DevToIcon, WhatsAppIcon, GmailIcon, brandTileClasses } from './BrandIcons';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import ScrambleText from './ScrambleText';

const Contact: React.FC = () => {
  const headingAnimation = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formErrors, setFormErrors] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validateForm = () => {
    const errors = { name: '', email: '', message: '' };
    let isValid = true;

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.message.trim()) {
      errors.message = 'Message is required';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name in formErrors && formErrors[name as keyof typeof formErrors]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('https://formsubmit.co/ajax/thiyaguscloud@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitSuccess(false), 6000);
      } else {
        setSubmitError('Unable to send your message right now. Please try again or email directly.');
      }
    } catch {
      setSubmitError('Connection failed. Please try again or reach out via email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 scroll-mt-20 bg-white dark:bg-[#0B0E14] border-t border-slate-200/70 dark:border-white/[0.06]"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div
          ref={headingAnimation.ref}
          className={`mb-14 scroll-animate ${headingAnimation.isVisible ? 'visible' : ''}`}
        >
          <span className="font-mono text-xs uppercase tracking-widest text-sky-700 dark:text-sky-400 font-semibold block mb-2">
            <ScrambleText text="05 // Contact" trigger={headingAnimation.isVisible} durationMs={500} />
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-slate-900 dark:text-white">
            Get In Touch
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-base sm:text-lg">
            Open to DevOps, Cloud Engineering, and AWS infrastructure collaborations and opportunities.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT - Contact Info */}
          <div className="lg:col-span-5 surface-card p-6 sm:p-8">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Contact Information
            </h3>

            <div className="space-y-5">
              {/* Email */}
              <div className="flex items-start justify-between gap-2 p-3 -mx-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                <a
                  href="mailto:thiyaguscloud@gmail.com"
                  className="flex items-start gap-4 min-w-0 flex-1"
                >
                  <div className={`p-2.5 rounded-xl flex-shrink-0 ${brandTileClasses.gmail}`}>
                    <GmailIcon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-0.5">
                      Email
                    </p>
                    <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors break-all">
                      thiyaguscloud@gmail.com
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('thiyaguscloud@gmail.com', 'email')}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors flex-shrink-0"
                  title="Copy email"
                >
                  {copiedField === 'email' ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                      <Check size={14} /> Copied
                    </span>
                  ) : (
                    <Copy size={15} />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-start justify-between gap-2 p-3 -mx-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                <a
                  href="tel:+918015113607"
                  className="flex items-start gap-4 min-w-0 flex-1"
                >
                  <div className={`p-2.5 rounded-xl flex-shrink-0 ${brandTileClasses.phone}`}>
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-0.5">
                      Phone
                    </p>
                    <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors tabular-nums">
                      +91 8015113607
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('+918015113607', 'phone')}
                  aria-label="Copy phone number"
                  className="p-2 rounded-lg text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors flex-shrink-0"
                  title="Copy phone"
                >
                  {copiedField === 'phone' ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                      <Check size={14} /> Copied
                    </span>
                  ) : (
                    <Copy size={15} />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 p-3 -mx-3 rounded-xl">
                <div className={`p-2.5 rounded-xl flex-shrink-0 ${brandTileClasses.location}`}>
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-0.5">
                    Location
                  </p>
                  <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                    Chennai, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                Connect
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/in/thiyagu-s-ai"
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label="LinkedIn"
                  className={`p-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 ${brandTileClasses.linkedin}`}
                >
                  <LinkedInIcon size={19} />
                </a>

                <a
                  href="https://github.com/Thiyagu-2003"
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label="GitHub"
                  className={`p-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 ${brandTileClasses.github}`}
                >
                  <GitHubIcon size={19} />
                </a>

                <a
                  href="https://dev.to/thiyagu-2003"
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label="DEV.to"
                  className={`p-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 ${brandTileClasses.devto}`}
                >
                  <DevToIcon size={19} />
                </a>

                <a
                  href="https://wa.me/918015113607"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className={`p-2.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5 ${brandTileClasses.whatsapp}`}
                >
                  <WhatsAppIcon size={19} />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT - Form */}
          <div className="lg:col-span-7 surface-card p-6 sm:p-8">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Send a Message
            </h3>

            {submitSuccess && (
              <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 p-4 rounded-xl mb-6 text-sm">
                <CheckCircle2 size={18} className="flex-shrink-0" />
                <p>Message sent. Thank you for reaching out—I&apos;ll reply soon.</p>
              </div>
            )}

            {submitError && (
              <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 p-4 rounded-xl mb-6 text-sm">
                <AlertCircle size={18} className="flex-shrink-0" />
                <p>{submitError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Name + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Thiyagu S"
                    className={`w-full px-4 py-3 rounded-xl border text-sm ${
                      formErrors.name
                        ? 'border-red-500 dark:border-red-400'
                        : 'border-slate-200 dark:border-slate-700'
                    } bg-slate-50/70 dark:bg-slate-800/60 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-colors`}
                  />
                  {formErrors.name && (
                    <p className="text-red-500 dark:text-red-400 text-xs mt-1.5">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3 rounded-xl border text-sm ${
                      formErrors.email
                        ? 'border-red-500 dark:border-red-400'
                        : 'border-slate-200 dark:border-slate-700'
                    } bg-slate-50/70 dark:bg-slate-800/60 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-colors`}
                  />
                  {formErrors.email && (
                    <p className="text-red-500 dark:text-red-400 text-xs mt-1.5">{formErrors.email}</p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mb-5">
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Cloud role inquiry or project collaboration"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-colors"
                />
              </div>

              {/* Message */}
              <div className="mb-6">
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Your Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role or project..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm ${
                    formErrors.message
                      ? 'border-red-500 dark:border-red-400'
                      : 'border-slate-200 dark:border-slate-700'
                  } bg-slate-50/70 dark:bg-slate-800/60 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 transition-colors`}
                />
                {formErrors.message && (
                  <p className="text-red-500 dark:text-red-400 text-xs mt-1.5">{formErrors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-950 font-semibold text-sm shadow-sm transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
