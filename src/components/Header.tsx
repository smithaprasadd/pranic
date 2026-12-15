import { useState } from 'react';

export type PageView = 'contact' | 'home';

interface HeaderProps {
  currentView: PageView;
  activeSection?: string;
  onNavigate: (view: PageView, sectionId?: string) => void;
}

export default function Header({ currentView, activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: PageView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  const navLinkClass = (isActive: boolean) =>
    `font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change ${
      isActive
        ? 'text-light-primary underline underline-offset-8 decoration-2'
        : 'text-light-on-surface-variant hover:text-light-primary'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin py-4 flex items-center justify-between gap-gutter-sm sm:gap-gutter-md">
        <button
          type="button"
          onClick={() => handleNavClick('home', 'top')}
          className="flex items-center gap-gutter-sm shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-full pr-1 cursor-pointer"
          aria-label="Gayathri Pranic Healing Home"
        >
          <span className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center shadow-sm shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              spa
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-light-on-surface leading-none whitespace-nowrap">
              Gayathri
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
              PRANIC HEALING
            </span>
          </div>
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          <button
            type="button"
            onClick={() => handleNavClick('home', 'about')}
            className={`${navLinkClass(currentView === 'home' && activeSection === 'about')} cursor-pointer`}
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'certificates')}
            className={`${navLinkClass(currentView === 'home' && activeSection === 'certificates')} cursor-pointer`}
          >
            Certificates
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'pricing')}
            className={`${navLinkClass(currentView === 'home' && activeSection === 'pricing')} cursor-pointer`}
          >
            Pricing
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('contact', 'contact-form')}
            aria-current={currentView === 'contact' ? 'page' : undefined}
            className={`${navLinkClass(currentView === 'contact')} cursor-pointer`}
          >
            Contact
          </button>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="tel:96532292"
            className="shrink-0 inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm px-4 sm:px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span className="font-body text-label-lg tabular-nums">Call 96532292</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-4 py-3 flex flex-col gap-gutter-xs"
        >
          <button
            type="button"
            onClick={() => handleNavClick('home', 'about')}
            className="w-full text-left px-3 py-2.5 rounded-sm font-body text-label-lg text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'certificates')}
            className="w-full text-left px-3 py-2.5 rounded-sm font-body text-label-lg text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            Certificates
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('home', 'pricing')}
            className="w-full text-left px-3 py-2.5 rounded-sm font-body text-label-lg text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            Pricing
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('contact', 'contact-form')}
            className={`w-full text-left px-3 py-2.5 rounded-sm font-body text-label-lg cursor-pointer ${
              currentView === 'contact'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface hover:bg-light-surface-container'
            }`}
          >
            Contact
          </button>
        </nav>
      )}
    </header>
  );
}
