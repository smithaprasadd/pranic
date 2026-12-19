import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { PageView } from './Header';

// Name of the form registered with Netlify Forms. Must match the static
// copy in public/__forms.html, which Netlify scans at deploy time.
const NETLIFY_FORM_NAME = 'contact';
const NETLIFY_FORM_ENDPOINT = '/__forms.html';

export type InquiryTopic = 'session' | 'distance' | 'certificates' | 'general';

interface ContactPageProps {
  initialTopic?: InquiryTopic;
  onNavigate: (view: PageView, sectionId?: string) => void;
}

const TOPIC_LABELS: Record<InquiryTopic, string> = {
  session: 'Individual Session (150 / person)',
  distance: 'Remote Distance Healing (150 / person)',
  certificates: 'Certificates & Credentials',
  general: 'General Question',
};

const TIME_LABELS: Record<string, string> = {
  morning: 'Morning (9:00 AM – 12:00 PM)',
  afternoon: 'Afternoon (12:00 PM – 4:00 PM)',
  evening: 'Evening (4:00 PM – 6:30 PM)',
  flexible: 'Flexible / Any Available Slot',
};

export default function ContactPage({ initialTopic = 'session', onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<InquiryTopic>(initialTopic);
  const [timeWindow, setTimeWindow] = useState('morning');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    topic: string;
    time: string;
  } | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    setTopic(initialTopic);
  }, [initialTopic]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prevent duplicate submissions (double clicks, repeated Enter presses).
    if (submittingRef.current) return;

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone) {
      setErrorMsg('Please enter both your name and phone number so Gayathri can reach you.');
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address or leave the field blank.');
      return;
    }

    setErrorMsg('');
    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      // FormData picks up every named field, including the hidden
      // form-name and honeypot inputs that Netlify Forms requires.
      const formData = new FormData(e.currentTarget);
      formData.set('name', trimmedName);
      formData.set('phone', trimmedPhone);
      formData.set('email', email.trim());

      const response = await fetch(NETLIFY_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });

      if (!response.ok) {
        throw new Error(`Form submission failed with status ${response.status}`);
      }

      setSubmittedSummary({
        name: trimmedName,
        topic: TOPIC_LABELS[topic],
        time: TIME_LABELS[timeWindow] ?? timeWindow,
      });
      setSubmitted(true);
    } catch {
      setErrorMsg(
        'Sorry, your message could not be sent. Please try again in a moment, or call Gayathri directly at 96532292.',
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setTopic('session');
    setTimeWindow('morning');
    setMessage('');
    setErrorMsg('');
    setSubmittedSummary(null);
    setSubmitted(false);
  };

  const handleCopyPhone = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('96532292').catch(() => {});
    }
    setCopiedPhone(true);
    window.setTimeout(() => {
      setCopiedPhone(false);
    }, 1800);
  };

  return (
    <main id="top" className="flex-1">
      {/* Page Header Band */}
      <section className="bg-light-surface-container-low py-12 md:py-section border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('home', 'top')}
              className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-primary hover:underline cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span>BACK TO HOME</span>
            </button>
          </div>

          <span className="font-label text-label-sm text-light-on-secondary-container bg-light-secondary-container px-4 py-1.5 rounded-full self-start">
            DIRECT INQUIRY &amp; SESSION BOOKING
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Contact Gayathri
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Reach out to schedule your 150 per-person Pranic Healing session, ask about certificate training, or confirm studio availability.
          </p>
        </div>
      </section>

      {/* Main Contact Form & Details Grid */}
      <section id="contact-form" className="py-section bg-light-surface">
        <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Contact Us Form */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest rounded-xl p-6 md:p-8 shadow-md flex flex-col gap-gutter-lg">
            <header className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Send a Message
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Share your preferred time and wellness focus. Gayathri responds personally within the same day.
              </p>
            </header>

            {submitted ? (
              <div
                role="status"
                className="bg-light-primary-container text-light-on-primary-container rounded-lg p-6 flex flex-col gap-gutter-sm"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    check_circle
                  </span>
                  <h3 className="font-headline text-title-lg">Inquiry Received</h3>
                </div>
                <p className="font-body text-body-md text-pretty">
                  Thank you for reaching out{submittedSummary?.name ? `, ${submittedSummary.name}` : ''}. Gayathri will review your message shortly. For immediate scheduling, please call{' '}
                  <a href="tel:96532292" className="font-mono tabular-nums underline underline-offset-4">
                    96532292
                  </a>
                  .
                </p>
                {submittedSummary && (
                  <p className="font-label text-label-sm opacity-90 pt-1">
                    {submittedSummary.topic} · {submittedSummary.time}
                  </p>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="self-start mt-2 px-4 py-2 rounded-full bg-light-surface-container-lowest text-light-on-surface font-body text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                name={NETLIFY_FORM_NAME}
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="flex flex-col gap-gutter-md"
                noValidate
                aria-busy={isSubmitting}
              >
                {/* Required by Netlify Forms for JavaScript-rendered forms */}
                <input type="hidden" name="form-name" value={NETLIFY_FORM_NAME} />

                {/* Honeypot spam trap: hidden from people, bots that fill it are rejected */}
                <p className="hidden" aria-hidden="true">
                  <label>
                    Don’t fill this out if you’re human:{' '}
                    <input name="bot-field" type="text" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="visitor-name" className="font-body text-label-lg text-light-on-surface">
                      Your Name <span className="text-light-error">*</span>
                    </label>
                    <input
                      id="visitor-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ananya Rao"
                      className="w-full rounded bg-light-surface border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="visitor-phone" className="font-body text-label-lg text-light-on-surface">
                      Phone Number <span className="text-light-error">*</span>
                    </label>
                    <input
                      id="visitor-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 96532292"
                      className="w-full rounded bg-light-surface border border-light-outline-variant px-4 py-3 font-mono text-mono-md text-light-on-surface placeholder:text-light-on-surface-variant tabular-nums focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="visitor-email" className="font-body text-label-lg text-light-on-surface">
                      Email Address (Optional)
                    </label>
                    <input
                      id="visitor-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded bg-light-surface border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="inquiry-topic" className="font-body text-label-lg text-light-on-surface">
                      Inquiry Topic
                    </label>
                    <select
                      id="inquiry-topic"
                      name="topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value as InquiryTopic)}
                      className="w-full rounded bg-light-surface border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                    >
                      <option value="session">Individual Session (150 / person)</option>
                      <option value="distance">Remote Distance Healing (150 / person)</option>
                      <option value="certificates">Certificates &amp; Credentials</option>
                      <option value="general">General Question</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="preferred-time" className="font-body text-label-lg text-light-on-surface">
                    Preferred Time Window
                  </label>
                  <select
                    id="preferred-time"
                    name="time"
                    value={timeWindow}
                    onChange={(e) => setTimeWindow(e.target.value)}
                    className="w-full rounded bg-light-surface border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                  >
                    <option value="morning">Morning (9:00 AM – 12:00 PM)</option>
                    <option value="afternoon">Afternoon (12:00 PM – 4:00 PM)</option>
                    <option value="evening">Evening (4:00 PM – 6:30 PM)</option>
                    <option value="flexible">Flexible / Any Available Slot</option>
                  </select>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="visitor-message" className="font-body text-label-lg text-light-on-surface">
                    Message or Wellness Goals
                  </label>
                  <textarea
                    id="visitor-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share what brings you to Pranic Healing or any questions for Gayathri..."
                    className="w-full rounded bg-light-surface border border-light-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="font-body text-body-md text-light-error">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-2">
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    SESSION RATE: 150 PER PERSON
                  </span>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-primary text-light-on-primary shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 cursor-pointer disabled:cursor-wait"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      send
                    </span>
                    <span className="font-body text-label-lg">{isSubmitting ? 'Sending…' : 'Send Inquiry'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Contact Details & Studio Info */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Direct Contact Card */}
            <article className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between gap-gutter-sm">
                <div>
                  <span className="font-label text-label-sm text-light-secondary">
                    DIRECT CONTACT DETAILS
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface mt-1">
                    Gayathri
                  </h3>
                </div>
                <span className="material-symbols-outlined text-light-primary text-headline-md" aria-hidden="true">
                  contact_phone
                </span>
              </header>

              <div className="flex flex-col gap-gutter-md pt-2">
                <div className="bg-light-surface-container-low rounded p-4 flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
                      call
                    </span>
                    <div className="flex flex-col">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        PHONE / WHATSAPP
                      </span>
                      <a
                        href="tel:96532292"
                        className="font-mono text-mono-md text-light-on-surface hover:text-light-primary tabular-nums"
                      >
                        96532292
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="px-4 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-body text-label-lg hover:bg-light-surface-container-highest transition-colors duration-state-change cursor-pointer"
                  >
                    {copiedPhone ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5" aria-hidden="true">
                    payments
                  </span>
                  <div className="flex flex-col">
                    <span className="font-body text-title-md text-light-on-surface">
                      Payment per person: 150
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Includes a 45–60 minute private Pranic Healing session and consultation.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5" aria-hidden="true">
                    schedule
                  </span>
                  <div className="flex flex-col">
                    <span className="font-body text-title-md text-light-on-surface">
                      Session Hours
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Monday – Saturday · 9:00 AM – 6:30 PM (By Appointment)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5" aria-hidden="true">
                    spa
                  </span>
                  <div className="flex flex-col">
                    <span className="font-body text-title-md text-light-on-surface">
                      Session Options
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      In-person studio sessions &amp; calm remote distance healing
                    </span>
                  </div>
                </div>
              </div>
            </article>

            {/* Studio Atmosphere Card */}
            <article className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-gutter-md">
              {imageError ? (
                <div className="w-full h-48 rounded bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-variant flex flex-col items-center justify-center gap-gutter-xs text-light-primary">
                  <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                    spa
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    Serene Healing Studio
                  </span>
                </div>
              ) : (
                <img
                  src="/src/assets/images/healing_session_1797309510041.jpg"
                  alt="Peaceful Pranic Healing session space"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-48 object-cover rounded"
                />
              )}
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Preparing for Your Visit
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Wear comfortable, loose clothing and arrive 5 minutes early so you can settle into a quiet, unhurried state before your session begins.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
