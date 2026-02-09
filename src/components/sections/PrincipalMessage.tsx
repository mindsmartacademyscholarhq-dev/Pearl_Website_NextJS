import React from 'react';
import Image from 'next/image';

export function PrincipalMessage() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 to-accent-teal/10 relative">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-teal via-primary to-accent-teal"></div>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-dark mb-4">
              Principal's Message
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Principal Photo */}
              <div className="flex-shrink-0 mx-auto md:mx-0">
                <div className="relative w-32 h-32 md:w-40 md:h-40">
                  {/* Decorative ring */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-accent-teal to-primary animate-spin-slow"></div>
                  {/* Photo container */}
                  <div className="absolute inset-1 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                    <Image
                      src="/principal.png"
                      alt="Mr. Paul Raj - Principal, Pearl School"
                      width={160}
                      height={160}
                      className="w-full h-full object-cover object-top"
                      priority
                    />
                  </div>
                </div>
              </div>

              {/* Message Content */}
              <div className="flex-1 space-y-4">
                <blockquote className="text-lg md:text-xl italic text-gray-700 border-l-4 border-primary pl-4">
                  "He who opens a school door, closes a prison"
                  <footer className="text-sm text-gray-600 mt-2">- Victor Hugo</footer>
                </blockquote>

                <p className="text-gray-700 leading-relaxed">
                  At Pearl School, we believe in providing quality education enriched with ethical values.
                  Our focus is not just on academics, but on nurturing well-rounded individuals equipped
                  with life skills, tolerance, compassion, integrity, and fortitude.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  "Educating the mind without educating the heart is no education at all." This principle
                  guides everything we do. We prepare our students not just for exams, but for the
                  challenges of tomorrow.
                </p>

                <p className="text-gray-700 leading-relaxed font-semibold">
                  "A team of compassionate management, dedicated teachers, supportive parents and motivated
                  students always make sure that our school shines like a real pearl."
                </p>

                <div className="pt-4 border-t border-gray-200">
                  <p className="font-semibold text-gray-dark">Mr. Paul Raj</p>
                  <p className="text-sm text-gray-600">Principal, Pearl School</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
