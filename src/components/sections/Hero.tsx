'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { SCHOOL_INFO, ACADEMIC_YEAR } from '@/lib/constants';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-campus.jpg"
          alt="Pearl School Campus - Main Building"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
        {/* Gradient Overlay - ensures text readability while showing image */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/75 to-primary/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-primary/40" />
      </div>

      {/* Animated Accent Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-10 w-64 h-64 bg-accent-teal/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-10 w-48 h-48 bg-white/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Admissions Open {ACADEMIC_YEAR}</span>
          </div>

          {/* School Name */}
          <h1 className="font-display font-bold text-white text-2xl md:text-3xl mb-4 animate-fade-in">
            {SCHOOL_INFO.name}
          </h1>

          {/* Main Headline */}
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-7xl text-white mb-6 animate-slide-up leading-tight">
            {SCHOOL_INFO.yearsOfExcellence} Years of
            <span className="block text-accent-teal drop-shadow-lg">100% Pass Rate</span>
          </h2>

          {/* Tagline */}
          <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-8 max-w-2xl animate-fade-in font-light">
            {SCHOOL_INFO.tagline} — Quality education with modern infrastructure on a {SCHOOL_INFO.campusSize} green campus.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-6 md:gap-10 mb-10 animate-fade-in">
            {[
              { value: '22+', label: 'Years Legacy' },
              { value: '500+', label: 'Students' },
              { value: '100%', label: 'Results' },
            ].map((stat, index) => (
              <div key={index} className="text-white">
                <div className="text-3xl md:text-4xl font-bold text-accent-teal">{stat.value}</div>
                <div className="text-sm text-white/70 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
            <Button
              asChild
              size="lg"
              className="bg-accent-red hover:bg-accent-red/90 text-white font-semibold px-8 py-6 text-lg shadow-lg shadow-accent-red/30 hover:shadow-xl hover:shadow-accent-red/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Link href="/admissions/apply">
                Apply for Admission
                <svg className="w-5 h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white hover:text-primary font-semibold px-8 py-6 text-lg transition-all duration-300"
            >
              <Link href="/contact/visit">Book Campus Tour</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
