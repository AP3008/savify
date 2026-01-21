"use client";
import React from "react";
import Image from "next/image";

export default function Footer() {
  return (
    <section className="relative py-20 px-6 md:px-12 lg:px-24 text-center bg-gradient-to-br from-brand-indigo via-brand-blue to-grayblue-1 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-grayblue-2/20 rounded-full blur-3xl"></div>

      {/* Desktop */}
      <div className="hidden md:block relative z-10">
        {/* Social Icons Left */}
        <div className="absolute top-0 left-20 flex items-center space-x-6">
          <a href="https://www.instagram.com/savify.official/" target="_blank" className="group">
            <Image
              src="/images/icon-instagram.png"
              alt="Instagram"
              width={32}
              height={32}
              className="opacity-80 group-hover:opacity-100 transition group-hover:scale-110"
            />
          </a>
          <a href="https://www.linkedin.com/company/savifyca/" target="_blank" className="group">
            <Image
              src="/images/icon-linkedin.png"
              alt="LinkedIn"
              width={32}
              height={32}
              className="opacity-80 group-hover:opacity-100 transition group-hover:scale-110"
            />
          </a>
        </div>

        {/* Email right */}
        <div className="absolute top-0 right-20 flex items-center space-x-3">
          <Image src="/images/icon-email.png" alt="Email" width={32} height={32} />
          <a
            href="mailto:business@savify.com"
            className="text-white text-lg font-semibold hover:text-brand-cyan transition"
          >
            business@savify.com
          </a>
        </div>

        {/* Slogan center */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2">
          <p className="text-2xl font-bold leading-snug text-white">
            Simplify Your Finances.
            <br />
            Savify Your Future.
          </p>
        </div>

        {/* Main CTA */}
        <div className="relative mt-32 mb-16 text-center">
          <Image
            src="/images/full-logo-no-bg.png"
            alt="Savify"
            width={200}
            height={60}
            className="mb-8 mx-auto"
          />
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white">
            Start Saving Smarter Today
          </h2>
          <a
            href="/auth/signup"
            className="px-8 py-4 bg-brand-cyan text-brand-indigo font-bold rounded-full shadow-lg hover:shadow-xl hover:bg-white hover:scale-105 transition-all inline-block"
          >
            Join Savify
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm text-white/60">
          Copyright © {new Date().getFullYear()}, Savify. All Rights Reserved.
        </div>
      </div>

      {/* Mobile */}
      <div className="block md:hidden text-center px-4 pt-2 pb-3 relative z-10">
        {/* Social Icons */}
        <div className="absolute top-3 left-4">
          <a href="https://www.instagram.com/savify.official/" target="_blank">
            <Image
              src="/images/icon-instagram.png"
              alt="Instagram"
              width={28}
              height={28}
              className="opacity-80 hover:opacity-100 transition"
            />
          </a>
        </div>

        <div className="absolute top-3 right-4">
          <a href="https://www.linkedin.com/company/savifyca/" target="_blank">
            <Image
              src="/images/icon-linkedin.png"
              alt="LinkedIn"
              width={28}
              height={28}
              className="opacity-80 hover:opacity-100 transition"
            />
          </a>
        </div>

        <div className="pt-12"></div>

        {/* Email */}
        <div className="mb-6 flex items-center justify-center gap-2">
          <Image src="/images/icon-email.png" alt="Email" width={24} height={24} />
          <a href="mailto:business@savify.com" className="text-white font-semibold text-base hover:text-brand-cyan transition">
            business@savify.com
          </a>
        </div>

        {/* Slogan */}
        <h2 className="text-xl font-bold my-6 text-white">
          Simplify Your Finances,
          <br />
          Savify Your Future.
        </h2>

        {/* CTA */}
        <div className="my-8">
          <Image
            src="/images/full-logo-no-bg.png"
            alt="Savify"
            width={150}
            height={45}
            className="mb-6 mx-auto"
          />
          <h2 className="text-2xl font-bold mb-6 text-white">Start Saving Smarter Today</h2>
          <a
            href="/auth/signup"
            className="px-6 py-3 bg-brand-cyan text-brand-indigo font-bold rounded-full shadow-lg hover:shadow-xl hover:bg-white transition inline-block"
          >
            Join Savify
          </a>
        </div>

        <div className="text-sm text-white/60 mt-8">
          Copyright © {new Date().getFullYear()}, Savify. All Rights Reserved.
        </div>
      </div>
    </section>
  );
}

