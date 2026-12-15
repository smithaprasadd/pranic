import { useState } from 'react';
import type { InquiryTopic } from './ContactPage';
import type { PageView } from './Header';

interface HomePageProps {
  onNavigate: (view: PageView, sectionId?: string, topic?: InquiryTopic) => void;
}

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year: string;
  summary: string;
  focus: string[];
}

const CERTIFICATES: Certificate[] = [
  {
    id: 'basic',
    title: 'Basic Pranic Healing',
    issuer: 'Institute for Inner Studies',
    year: '2021',
    summary:
      'Foundational certification in scanning, sweeping, and energizing the human energy field without physical touch to support natural recovery and relaxation.',
    focus: ['Aura & chakra scanning', 'Energy cleansing & sweeping', 'Self-healing & breathing practices'],
  },
  {
    id: 'advanced',
    title: 'Advanced Pranic Healing',
    issuer: 'Institute for Inner Studies',
    year: '2022',
    summary:
      'Specialized training using color pranas for targeted, efficient balancing of deeper physical fatigue, stress patterns, and recurring tension.',
    focus: ['Color prana techniques', 'Targeted chakra revitalization', 'Accelerated energy balancing'],
  },
  {
    id: 'psychotherapy',
    title: 'Pranic Psychotherapy',
    issuer: 'Institute for Inner Studies',
    year: '2023',
    summary:
      'Application of Pranic Healing principles specifically to emotional overwhelm, lingering stress, anxious thoughts, and restless sleep.',
    focus: ['Emotional clearing', 'Stress & tension release', 'Protective shielding protocols'],
  },
  {
    id: 'crystal',
    title: 'Pranic Crystal Healing',
    issuer: 'World Pranic Healing Foundation',
    year: '2024',
    summary:
      'Focused practice incorporating properly cleansed and programmed natural crystals to amplify calm, clarity, and sustained session balance.',
    focus: ['Crystal preparation & care', 'Focused energy projection', 'Long-distance healing support'],
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [heroImgErr, setHeroImgErr] = useState(false);
  const [studioImgErr, setStudioImgErr] = useState(false);

  return (
    <main id="top" className="flex-1">
      {/* Hero Section */}
      <section className="bg-light-surface-container-low py-12 md:py-section border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-light-on-secondary-container bg-light-secondary-container px-4 py-1.5 rounded-full self-start">
              CERTIFIED PRANIC HEALING PRACTICE
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Calm, restorative energy balancing with Gayathri
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Private, non-touch Pranic Healing sessions designed to gently clear stress, renew mental clarity, and support emotional stillness.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact', 'contact-form', 'session')}
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-primary text-light-on-primary shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  event_available
                </span>
                <span className="font-body text-label-lg">Book a Session</span>
              </button>
              <a
                href="tel:96532292"
                className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full border border-light-outline text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change tabular-nums"
              >
                <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                  call
                </span>
                <span className="font-body text-label-lg">Call 96532292</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            {heroImgErr ? (
              <div className="w-full aspect-video rounded-xl bg-gradient-to-br from-light-surface-container via-light-surface-container-high to-light-surface-variant flex items-center justify-center text-light-primary shadow-md">
                <span className="material-symbols-outlined text-display-lg" aria-hidden="true">
                  spa
                </span>
              </div>
            ) : (
              <img
                src="/src/assets/images/hero_sanctuary_1797309509225.jpg"
                alt="Sunlit sanctuary room at Gayathri Pranic Healing"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgErr(true)}
                className="w-full aspect-video object-cover rounded-xl shadow-md"
              />
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-section bg-light-surface border-b border-light-outline-variant scroll-mt-20">
        <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            {studioImgErr ? (
              <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-br from-light-surface-container-low to-light-surface-variant flex items-center justify-center text-light-primary shadow-sm">
                <span className="material-symbols-outlined text-display-lg" aria-hidden="true">
                  eco
                </span>
              </div>
            ) : (
              <img
                src="/src/assets/images/practitioner_studio_1797309511023.jpg"
                alt="Quiet consultation corner with ceramic tea and eucalyptus"
                referrerPolicy="no-referrer"
                onError={() => setStudioImgErr(true)}
                className="w-full aspect-[4/3] object-cover rounded-xl shadow-sm"
              />
            )}
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-light-secondary">
              ABOUT GAYATHRI
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Grounded, compassionate care in a quiet setting
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Pranic Healing is a gentle, non-touch modality that clears congested energy and replenishes vital life force. Each visit begins with a calm conversation about how you are feeling and what you hope to restore.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Whether you join in person at the studio or connect through a remote distance healing session, Gayathri holds an unhurried space focused on practical stress relief, clearer sleep, and steady emotional balance.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-2">
              <div className="bg-light-surface-container-low rounded-lg p-4">
                <div className="font-headline text-headline-md text-light-primary tabular-nums">45–60 min</div>
                <div className="font-body text-body-md text-light-on-surface-variant">Private session length</div>
              </div>
              <div className="bg-light-surface-container-low rounded-lg p-4">
                <div className="font-headline text-headline-md text-light-primary tabular-nums">100%</div>
                <div className="font-body text-body-md text-light-on-surface-variant">Non-touch gentle method</div>
              </div>
              <div className="bg-light-surface-container-low rounded-lg p-4">
                <div className="font-headline text-headline-md text-light-primary">In-Person</div>
                <div className="font-body text-body-md text-light-on-surface-variant">&amp; remote distance options</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-section bg-light-surface-container-low border-b border-light-outline-variant scroll-mt-20">
        <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-sm text-light-secondary">
              VERIFIED CREDENTIALS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Training &amp; Certificates
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Select any certificate below to review the focus areas covered during formal practitioner training.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {CERTIFICATES.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="text-left bg-light-surface-container-lowest rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-state-change flex flex-col gap-gutter-sm border border-transparent hover:border-light-outline-variant cursor-pointer"
              >
                <div className="flex items-start justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary tabular-nums">
                    {cert.issuer} · {cert.year}
                  </span>
                  <span className="material-symbols-outlined text-light-primary text-title-lg shrink-0" aria-hidden="true">
                    verified
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {cert.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {cert.summary}
                </p>
                <span className="mt-1 inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-primary">
                  <span>View Details</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-section bg-light-surface scroll-mt-20">
        <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-sm text-light-secondary">
              TRANSPARENT SESSION FEE
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Simple, flat pricing per person
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Both in-person studio visits and remote distance healing sessions share the same flat fee with no hidden charges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="bg-light-surface-container-lowest rounded-xl p-6 md:p-8 shadow-sm border border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">IN-PERSON STUDIO</span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Individual Session
                </h3>
              </div>
              <div className="flex items-baseline gap-gutter-sm">
                <span className="font-display text-display-lg text-light-primary tabular-nums">150</span>
                <span className="font-body text-body-lg text-light-on-surface-variant">per person</span>
              </div>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant flex-1">
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Brief intake consultation before energy balancing</span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>45–60 minute calm, non-touch Pranic Healing session</span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Post-session grounding guidance</span>
                </li>
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('contact', 'contact-form', 'session')}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-body text-label-lg">Schedule Studio Session</span>
              </button>
            </article>

            <article className="bg-light-surface-container-low rounded-xl p-6 md:p-8 shadow-sm border border-light-outline-variant flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">FROM HOME</span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Remote Distance Healing
                </h3>
              </div>
              <div className="flex items-baseline gap-gutter-sm">
                <span className="font-display text-display-lg text-light-primary tabular-nums">150</span>
                <span className="font-body text-body-lg text-light-on-surface-variant">per person</span>
              </div>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant flex-1">
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Phone check-in at your scheduled time</span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Full remote Pranic Healing session from your own quiet space</span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5" aria-hidden="true">check</span>
                  <span>Follow-up message summarizing session notes</span>
                </li>
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('contact', 'contact-form', 'distance')}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-body text-label-lg">Schedule Distance Session</span>
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* Certificate Detail Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-light-surface-container-lowest rounded-xl max-w-lg w-full p-6 md:p-8 shadow-xl flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-gutter-sm">
              <div>
                <span className="font-label text-label-sm text-light-primary tabular-nums">
                  {selectedCert.issuer} · {selectedCert.year}
                </span>
                <h3 id="cert-modal-title" className="font-headline text-headline-md text-light-on-surface mt-1">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
                aria-label="Close certificate details"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {selectedCert.summary}
            </p>

            <div className="bg-light-surface-container-low rounded-lg p-4 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">
                CORE FOCUS AREAS
              </span>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
                {selectedCert.focus.map((item) => (
                  <li key={item} className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-light-primary text-title-md" aria-hidden="true">
                      check_circle
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="px-4 py-2 rounded-full border border-light-outline-variant font-body text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedCert(null);
                  onNavigate('contact', 'contact-form', 'certificates');
                }}
                className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-body text-label-lg hover:bg-light-primary-container cursor-pointer"
              >
                Ask About Credentials
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
