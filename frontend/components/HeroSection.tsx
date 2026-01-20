'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';

// Dynamically import 3D scene with SSR disabled
const Hero3DScene = dynamic(() => import('./3d/Hero3DScene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 z-0 bg-gradient-to-br from-cyan-500/20 to-indigo-500/20" />
});

export default function HeroSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // GSAP entrance animations
    const tl = gsap.timeline();
    tl.fromTo(
      headingRef.current,
      { opacity: 0, scale: 0.8, y: 30 },
      { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'power3.out' }
    )
      .fromTo(
        descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.6' // Overlap animation
      )
      .fromTo(
        ctaRef.current ? Array.from(ctaRef.current.children) : [],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.2, ease: 'power2.out' },
        '-=0.4'
      );
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background Canvas (Full Screen) */}
      {mounted && <Hero3DScene />}

      {/* Centered Text Content (Layered Over 3D) */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Main Heading */}
        <h1
          ref={headingRef}
          className="text-7xl md:text-8xl lg:text-9xl font-extrabold leading-none mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
          style={{
            textShadow: '0 0 40px rgba(74, 222, 237, 0.3), 0 0 80px rgba(18, 0, 82, 0.2)',
          }}
        >
          Savify
        </h1>

        {/* Tagline */}
        <p
          ref={descRef}
          className="text-lg md:text-xl lg:text-2xl text-white/95 mb-10 max-w-2xl mx-auto font-light tracking-wide"
        >
          Your AI-powered financial companion
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex gap-4 justify-center flex-wrap">
          <a
            href="/auth/signup"
            className="px-8 py-4 rounded-full bg-white text-blue-700 font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Get Started
          </a>
          <a
            href="/auth/login"
            className="px-8 py-4 rounded-full border-2 border-white text-white hover:bg-white/20 backdrop-blur-sm transition-all duration-300"
          >
            Log In
          </a>
        </div>
      </div>

      {/* Bottom Navigation Hint (Optional) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
