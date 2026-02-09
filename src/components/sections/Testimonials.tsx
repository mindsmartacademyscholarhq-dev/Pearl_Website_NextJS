'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';

const testimonials = [
  {
    quote: "We enrolled our daughter in Pearl School three years ago, and the transformation has been remarkable. The teachers don't just teach - they mentor. The consistent 100% pass rate isn't luck; it's the result of dedicated educators who truly care about each child's success. Best decision we ever made for our daughter's education.",
    author: 'Mrs. Lakshmi Devi',
    role: 'Parent of Priya (Grade IX)',
    rating: 5,
  },
  {
    quote: "My son struggled with mathematics in his previous school. Within six months at Pearl School, he went from failing to scoring 95%. The remedial classes and personal attention from teachers made all the difference. They didn't give up on him, and now he's confident and excelling in all subjects.",
    author: 'Mr. Suresh Kumar',
    role: 'Parent of Arun (Grade X)',
    rating: 5,
  },
  {
    quote: "As a working mother, the GPS-tracked school buses and regular SMS updates give me complete peace of mind. I know exactly when my child boards and reaches school. The teachers are also very responsive to parent calls. Safety and communication are top-notch at Pearl School.",
    author: 'Dr. Priya Mohan',
    role: 'Parent of Kavya (Grade VI)',
    rating: 5,
  },
  {
    quote: "Pearl School doesn't just focus on academics. My daughter has developed confidence through cultural programs, learned discipline through sports, and gained values through the school's character-building approach. She's not just a good student - she's becoming a good human being.",
    author: 'Mr. Venkatesh Iyer',
    role: 'Parent of Meera (Grade VII)',
    rating: 5,
  },
  {
    quote: "We compared several schools in the area, and Pearl School offers the best value. Experienced teachers, excellent facilities, proven results, and all at reasonable fees. The 22-year legacy of 100% pass rate speaks volumes. We're proud to have our son study here.",
    author: 'Mr. Rajesh Nair',
    role: 'Parent of Karthik (Grade VIII)',
    rating: 5,
  },
  {
    quote: "Our son scored 485/500 in his Grade X board exams, securing a district rank. The credit goes entirely to Pearl School's systematic preparation, regular mock tests, and excellent teaching. They prepared him not just for exams, but for life. Thank you, Pearl School!",
    author: 'Mrs. Deepa Shankar',
    role: 'Parent of Rahul (Grade X passout, 2024)',
    rating: 5,
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent-teal/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-dark mb-4">
            What Parents Say
          </h2>
          <p className="text-lg text-gray-600">
            Real stories from real parents who trust Pearl School
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12">
            <CardContent className="space-y-6">
              {/* Stars */}
              <div className="flex justify-center gap-1 text-yellow-400">
                {[...Array(current.rating)].map((_, i) => (
                  <svg key={i} className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg md:text-xl text-gray-700 text-center italic">
                "{current.quote}"
              </blockquote>

              {/* Author */}
              <div className="text-center">
                <p className="font-semibold text-gray-dark">{current.author}</p>
                <p className="text-sm text-gray-600">{current.role}</p>
              </div>

              {/* Navigation */}
              <div className="flex justify-center items-center gap-4 pt-4" role="group" aria-label="Testimonial navigation">
                <button
                  onClick={prev}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
                  aria-label="Previous testimonial"
                  type="button"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <div className="flex gap-2" role="tablist" aria-label="Testimonial selection">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`p-2 -m-2 ${
                        index === currentIndex ? 'bg-primary w-8 h-2' : 'bg-gray-300 w-2 h-2'
                      } rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-primary`}
                      aria-label={`Go to testimonial ${index + 1}`}
                      aria-current={index === currentIndex ? 'true' : 'false'}
                      role="tab"
                      type="button"
                    />
                  ))}
                </div>

                <button
                  onClick={next}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
                  aria-label="Next testimonial"
                  type="button"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
