'use client';

/**
 * MeshHeroSection - Hero section with animated mesh background and centered logo
 */

import MeshCanvas from './MeshCanvas';
import AnimatedLogo from '../AnimatedLogo';

export default function MeshHeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated mesh background */}
      <MeshCanvas />

      {/* Centered logo content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
        <AnimatedLogo size="large" />
      </div>
    </section>
  );
}
