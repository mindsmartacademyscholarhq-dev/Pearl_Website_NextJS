import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';

const pillars = [
  {
    title: 'Academic Excellence',
    description: '22+ years of consistent 100% board exam pass rate with district toppers every year.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: 'Modern Infrastructure',
    description: '25-acre campus with smart classrooms, advanced labs, library, and sports facilities.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: 'Holistic Development',
    description: 'Focus on academics, sports, cultural activities, and character building for all-round growth.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Safety & Security',
    description: '20+ CCTV cameras, GPS-tracked buses, trained security personnel, and comprehensive safety measures.',
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export function FourPillars() {
  return (
    <section className="py-20 bg-white relative pattern-dots">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent-teal to-primary"></div>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-dark mb-4">
            Why Parents Trust Pearl School
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Four pillars of excellence that make us the preferred choice for quality education
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <Card key={index} hover className="text-center p-6 focus-within:ring-2 focus-within:ring-primary card-hover group">
              <div className="flex justify-center mb-4 text-primary transition-all duration-300 group-hover:scale-110 group-hover:text-accent-teal">
                {pillar.icon}
              </div>
              <CardHeader>
                <CardTitle className="text-xl mb-2 transition-colors group-hover:text-primary">{pillar.title}</CardTitle>
                <CardDescription className="text-base">
                  {pillar.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
