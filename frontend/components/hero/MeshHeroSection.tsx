'use client';

/**
 * MeshHeroSection - Hero section with animated mesh background and centered logo
 */

import MeshCanvas from './MeshCanvas';
import AnimatedLogo from '../AnimatedLogo';
import { ChevronDown } from 'lucide-react';

export default function MeshHeroSection() {
  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('why-savify');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated mesh background */}
      <MeshCanvas />

      {/* Centered logo content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
        <AnimatedLogo size="large" />
      </div>

      {/* Scroll down arrow */}
      <button
        onClick={scrollToFeatures}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/80 hover:text-white transition-all animate-bounce"
        aria-label="Scroll to Why Savify section"
      >
        <ChevronDown className="w-10 h-10" />
      </button>
    </section>
  );
}
