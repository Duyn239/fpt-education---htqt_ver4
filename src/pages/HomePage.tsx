import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { CalendarSection } from '../components/CalendarSection';
import { NewsSection } from '../components/NewsSection';
import { StatsSection } from '../components/StatsSection';
import { PartnersSection } from '../components/PartnersSection';

export function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <CalendarSection />
      <NewsSection />
      <StatsSection />
      <PartnersSection />
      {/* Footer padding to deal with the last section being white and footer being dark ok */}
      <div className="h-12 bg-white"></div>
    </div>
  );
}
