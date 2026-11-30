import React from 'react';
import './wedding-mobile.css';
import WebsiteNavbar from '../components/website/layout/WebsiteNavbar';
import WebsiteFooter from '../components/website/layout/WebsiteFooter';
import HeroSection from '../components/website/home/HeroSection';
import FeaturedCompetitionsSection from '../components/website/home/FeaturedCompetitionsSection';
import HowItWorksSection from '../components/website/home/HowItWorksSection';
import FinalCtaSection from '../components/website/home/FinalCtaSection';
import WinnersSection from '../components/website/home/WinnersSection';
import FaqSection from '../components/website/home/FaqSection';
import NewsletterSection from '../components/website/home/NewsletterSection';
import HomepagePaymentAndInstantWinModal from '../components/website/home/HomepagePaymentAndInstantWinModal';

/**
 * Public Homepage for the Wedding Draws wedding competitions & luxury prizes platform.
 * Composes layout and modular sections for high performance and responsiveness matching tuneddraws.com.
 */
export default function Home() {
  return (
    <>
      {/* Payment return & Instant Win Modal */}
      <HomepagePaymentAndInstantWinModal />

      {/* Sticky Top Navigation */}
      <WebsiteNavbar />

      {/* Main Page Content */}
      <main className='home-wedding wedding-page min-h-screen flex flex-col bg-white text-[#1a1510] flex-grow'>
        <HeroSection />

        <FeaturedCompetitionsSection />

        <HowItWorksSection />

        <FinalCtaSection />

        <WinnersSection />

        <FaqSection />

        <NewsletterSection />
      </main>

      {/* Footer Details */}
      <WebsiteFooter />
    </>
  );
}
