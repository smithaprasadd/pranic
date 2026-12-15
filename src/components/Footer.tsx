import { useState } from 'react';
import type { PageView } from './Header';

interface FooterProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('96532292').catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  return (
    <footer id="contact" className="bg-light-inverse-surface text-light-inverse-on-surface py-section">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  spa
                </span>
              </span>
              <span className="font-headline text-headline-md text-light-inverse-on-surface">
                Gayathri Pranic Healing
              </span>
            </div>
            <p className="font-body text-body-md text-light-inverse-on-surface opacity-90 max-w-prose text-pretty">
              Certified holistic energy balancing for stress relief, calm focus, and emotional renewal. Reach out directly by phone to schedule your 150 per-person session.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-light-inverse-primary">
              CONTACT INFORMATION
            </span>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-light-inverse-primary text-title-md shrink-0" aria-hidden="true">
                  person
                </span>
                <span className="font-body text-body-lg text-light-inverse-on-surface">
                  Practitioner: Gayathri
                </span>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-light-inverse-primary text-title-md shrink-0" aria-hidden="true">
                  call
                </span>
                <a
                  href="tel:96532292"
                  className="font-mono text-mono-md text-light-inverse-on-surface hover:text-light-inverse-primary underline underline-offset-4 tabular-nums"
                >
                  96532292
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="ml-2 px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:opacity-90 transition-opacity duration-state-change cursor-pointer"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-light-inverse-primary text-title-md shrink-0" aria-hidden="true">
                  schedule
                </span>
                <span className="font-body text-body-md text-light-inverse-on-surface">
                  Mon – Sat · 9:00 AM – 6:30 PM (By Appointment)
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-light-inverse-primary">
              QUICK LINKS
            </span>
            <div className="flex flex-col gap-gutter-xs items-start">
              <button
                type="button"
                onClick={() => onNavigate('home', 'about')}
                className="font-body text-body-md text-light-inverse-on-surface hover:text-light-inverse-primary cursor-pointer"
              >
                About Gayathri
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'certificates')}
                className="font-body text-body-md text-light-inverse-on-surface hover:text-light-inverse-primary cursor-pointer"
              >
                Verified Certificates
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home', 'pricing')}
                className="font-body text-body-md text-light-inverse-on-surface hover:text-light-inverse-primary tabular-nums cursor-pointer"
              >
                Session Fee (150 / Person)
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-light-outline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-light-inverse-on-surface opacity-80">
            © 2026 GAYATHRI PRANIC HEALING · ALL RIGHTS RESERVED
          </span>
          <span className="font-label text-label-sm text-light-inverse-on-surface opacity-80 tabular-nums">
            DIRECT LINE: 96532292
          </span>
        </div>
      </div>
    </footer>
  );
}
