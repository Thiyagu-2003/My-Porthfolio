# Contact & Mail Setup — Prompt and Implementation Guide

This document contains a reusable prompt, architecture overview, setup instructions, and full TypeScript/React implementation for the **zero-backend contact form & email setup** used in this portfolio.

---

## 1. Reusable AI Prompt (Copy & Paste)

```text
Build a Contact section in React + TypeScript + Tailwind CSS with both direct contact links and a working email contact form without any custom backend or third-party email SDKs (no EmailJS, no Nodemailer, no API keys).

Requirements:
1. Use FormSubmit's AJAX endpoint (`https://formsubmit.co/ajax/<YOUR_EMAIL>`) with standard browser `fetch()` (`POST`, `Content-Type: application/json`, `Accept: application/json`).
2. Form fields:
   - `name` (required)
   - `email` (required, validated with regex `/\S+@\S+\.\S+/`)
   - `subject` (optional)
   - `message` (required)
3. Client-side state & UX:
   - Inline field validation errors under invalid inputs (clear the error as the user types).
   - Loading spinner and disabled submit button while sending (`isSubmitting`).
   - Inline success banner (`submitSuccess`) that resets the form and auto-hides after 6 seconds.
   - Inline error banner (`submitError`) on network or non-OK HTTP responses (do NOT use `window.alert()`).
4. Direct contact info panel:
   - Clickable `mailto:<YOUR_EMAIL>` link, `tel:` link, location, and social links.
   - Support light and dark mode (`dark:` classes) and accessible `<label htmlFor>` / `id` pairings.
```

---

## 2. What Is Used (Tech Stack)

| Layer | Technology / Service | Purpose |
| :--- | :--- | :--- |
| **Email Relay** | **FormSubmit** (`https://formsubmit.co/ajax/<email>`) | Receives JSON `POST` requests and forwards them as emails to your inbox—no backend server or API key needed. |
| **HTTP Client** | Native browser **`fetch()`** | Sends the form payload asynchronously without page reload. |
| **State & UI** | **React (`useState`)** + **TypeScript** | Manages form inputs, validation errors, submitting state, and inline status banners. |
| **Styling** | **Tailwind CSS** | Responsive 2-column layout, light/dark mode, focus states. |
| **Icons** | **`lucide-react`** | `Mail`, `Phone`, `MapPin`, `Send`, `CheckCircle2`, `AlertCircle`, `Github`, `Linkedin`. |
| **Direct Mail** | Standard HTML **`mailto:`** | Opens the visitor's default email client when clicking the email address or icon. |

> **Dependencies check:** No extra npm packages are required beyond `react`, `react-dom`, and `lucide-react`.

---

## 3. How to Set It Up (Step-by-Step)

### Step 1: Set Your Target Email
In the `fetch()` URL inside `handleSubmit`, replace the email with your own:
```ts
const response = await fetch('https://formsubmit.co/ajax/your-email@gmail.com', {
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
```

### Step 2: One-Time Email Activation (Important)
FormSubmit requires you to verify your email **once per domain** (e.g., `localhost` and your live production domain):
1. Run your app and submit a test message from the Contact form.
2. Open your inbox (`your-email@gmail.com`, and check Spam/Promotions if needed).
3. Click the **Activate Form** confirmation link sent by FormSubmit.
4. Once activated, all future submissions from that domain arrive directly in your inbox.

### Step 3: Optional FormSubmit Configuration Fields
You can include optional special fields in the JSON `body` to customize FormSubmit behavior:
```ts
body: JSON.stringify({
  name: formData.name,
  email: formData.email,
  subject: formData.subject || 'New Portfolio Inquiry',
  message: formData.message,
  _subject: `Portfolio Contact: ${formData.subject || formData.name}`, // Custom email subject line
  _template: 'table', // Clean HTML table formatting ('basic' | 'table' | 'box')
  _captcha: 'false',  // Disable reCAPTCHA redirect if desired (AJAX mode handles it automatically)
})
```

### Step 4: Update `mailto:` Links
Update all direct email links (Contact card, About section, Footer) to match:
```tsx
<a href="mailto:your-email@gmail.com">your-email@gmail.com</a>
```

---

## 4. Full Reference Implementation (`Contact.tsx`)

```tsx
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const Contact: React.FC = () => {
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
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10">
            <h3 className="text-xl font-bold mb-6">Contact Information</h3>
            <div className="space-y-4">
              <a href="mailto:thiyaguscloud@gmail.com" className="flex items-center gap-3">
                <Mail size={18} />
                <span>thiyaguscloud@gmail.com</span>
              </a>
              <a href="tel:+918015113607" className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 8015113607</span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>Chennai, India</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10">
            <h3 className="text-xl font-bold mb-6">Send a Message</h3>

            {submitSuccess && (
              <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 p-4 rounded-xl mb-6 text-sm">
                <CheckCircle2 size={18} />
                <p>Message sent. Thank you for reaching out—I&apos;ll reply soon.</p>
              </div>
            )}

            {submitError && (
              <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 p-4 rounded-xl mb-6 text-sm">
                <AlertCircle size={18} />
                <p>{submitError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium mb-2">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                  {formErrors.name && (
                    <p className="text-red-500 text-xs mt-1.5">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium mb-2">
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700"
                  />
                  {formErrors.email && (
                    <p className="text-red-500 text-xs mt-1.5">{formErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="contact-subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="contact-message" className="block text-sm font-medium mb-2">
                  Your Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700"
                />
                {formErrors.message && (
                  <p className="text-red-500 text-xs mt-1.5">{formErrors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 text-white font-semibold text-sm disabled:opacity-60"
              >
                <Send size={16} />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
```

---

## 5. Troubleshooting

- **Submission succeeds (`200 OK`) but no email arrives:**
  - Check your Spam/Promotions folder for the one-time FormSubmit activation email and click the activation link.
  - Note that FormSubmit does not deliver emails if the page is opened via `file://`—always test via `http://localhost:<port>` or an `https://` deployed URL.
- **Replacing FormSubmit with your own backend later:**
  - Only the `fetch(...)` URL in `handleSubmit` inside [src/components/Contact.tsx](file:///d:/Cross%20Platform Applications/My-Porthfolio/src/components/Contact.tsx) needs to change.
