/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import ContactPage, { type InquiryTopic } from './components/ContactPage';
import Footer from './components/Footer';
import Header, { type PageView } from './components/Header';
import HomePage from './components/HomePage';

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>('contact');
  const [activeSection, setActiveSection] = useState<string>('contact-form');
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);
  const [inquiryTopic, setInquiryTopic] = useState<InquiryTopic>('session');

  const handleNavigate = (view: PageView, sectionId?: string, topic?: InquiryTopic) => {
    if (topic) {
      setInquiryTopic(topic);
    }
    setCurrentView(view);
    if (sectionId) {
      setActiveSection(sectionId);
      setPendingScrollId(sectionId);
    } else {
      setActiveSection(view === 'contact' ? 'contact-form' : 'top');
      setPendingScrollId('top');
    }
  };

  useEffect(() => {
    document.title =
      currentView === 'contact'
        ? 'Contact Us — Gayathri Pranic Healing'
        : 'Gayathri Pranic Healing — Certified Energy Balancing';
  }, [currentView]);

  useEffect(() => {
    if (!pendingScrollId) return;

    const timer = window.setTimeout(() => {
      if (pendingScrollId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(pendingScrollId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      setPendingScrollId(null);
    }, 40);

    return () => window.clearTimeout(timer);
  }, [currentView, pendingScrollId]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header
        currentView={currentView}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {currentView === 'contact' ? (
        <ContactPage initialTopic={inquiryTopic} onNavigate={handleNavigate} />
      ) : (
        <HomePage onNavigate={handleNavigate} />
      )}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
