// src/pages/HomePage.jsx
import { HeroSection } from '../components/Home/HeroSection';
import { FeatureSection } from '../components/Home/FeatureSection';
import { HowItWorks } from '../components/Home/HowItWorks';
import { CTASection } from '../components/Home/CTASection';

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeatureSection />
      <HowItWorks />
      <CTASection />
    </div>
  );
}