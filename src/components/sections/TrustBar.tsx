import React from 'react';
import { TRUST_BADGES } from '@/lib/constants';

export function TrustBar() {
  return (
    <section className="py-8 bg-white border-y border-gray-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {TRUST_BADGES.map((badge, index) => (
            <div
              key={index}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-display font-bold text-primary mb-1">
                {badge.value}
              </p>
              <p className="text-sm md:text-base text-gray-600 font-medium">
                {badge.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
