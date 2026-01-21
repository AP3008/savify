"use client";
import React from "react";
import Image from "next/image";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <section className="relative py-20 px-6 md:px-12 lg:px-24 text-center bg-gradient-to-b from-brand-indigo via-brand-blue to-grayblue-1 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-grayblue-2/20 rounded-full blur-3xl"></div>

      {/* Desktop */}
      <div className="hidden md:block relative z-10">
        {/* Top bar with icons and contact */}
        <div className="max-w-6xl mx-auto mb-24 pl-12">
          <div className="flex items-center justify-between">
            {/* Social Icons Left */}
            <div className="flex items-center space-x-6">
              <a
                href="https://www.instagram.com/savify.official/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-2 rounded-full bg-white/5 hover:bg-white/10 transition-all"
              >
                <svg className="w-6 h-6 text-white/80 group-hover:text-brand-cyan transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/savifyca/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-2 rounded-full bg-white/5 hover:bg-white/10 transition-all"
              >
                <svg className="w-6 h-6 text-white/80 group-hover:text-brand-cyan transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>

            {/* Slogan center */}
            <div className="text-center flex-1 flex items-center justify-center">
              <p className="text-2xl font-bold leading-snug text-white">
                Simplify Your Finances.
                <br />
                Savify Your Future.
              </p>
            </div>

            {/* Email right */}
            <div className="flex items-center space-x-3 bg-white/5 px-4 py-2 rounded-full">
              <Mail className="w-5 h-5 text-brand-cyan" />
              <a
                href="mailto:business@savify.com"
                className="text-white text-base font-semibold hover:text-brand-cyan transition"
              >
                business@savify.com
              </a>
            </div>
          </div>
        </div>

        {/* Main CTA */}
        <div className="relative mb-16 text-center">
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
        {/* Social Icons Row */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <a
            href="https://www.instagram.com/savify.official/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-all"
          >
            <svg className="w-6 h-6 text-white/80" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/company/savifyca/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-all"
          >
            <svg className="w-6 h-6 text-white/80" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>

        {/* Email */}
        <div className="mb-6 inline-flex items-center justify-center gap-2 bg-white/5 px-4 py-2 rounded-full mx-auto">
          <Mail className="w-4 h-4 text-brand-cyan flex-shrink-0" />
          <a
            href="mailto:business@savify.com"
            className="text-white font-semibold text-sm hover:text-brand-cyan transition"
          >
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

