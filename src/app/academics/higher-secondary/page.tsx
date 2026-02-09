import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function HigherSecondaryPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Academics', href: '/academics' }, { label: 'Higher Secondary' }]} />
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Higher Secondary
            </h1>
            <p className="text-xl text-white/90">
              Grades XI-XII | Tamil Nadu State Board | Ages 16-17
            </p>
          </div>
        </div>
      </section>

      {/* Board Results */}
      <section className="py-12 bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '100%', label: 'Pass Rate (22+ Years)' },
              { value: '50%+', label: 'Score Above 1000/1200' },
              { value: '90%+', label: 'Join Top Colleges' },
              { value: 'Multiple', label: 'State Ranks' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stream Options */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">Stream Options</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle className="text-primary">Science Stream</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {['Physics', 'Chemistry', 'Mathematics', 'Biology/Computer Science', 'English', 'Tamil'].map((subject, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-primary">•</span>
                      <span>{subject}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-gray-600">
                  Ideal for students aspiring to Engineering, Medicine, or Pure Sciences
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent-teal">
              <CardHeader>
                <CardTitle className="text-accent-teal">Commerce Stream</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {['Accountancy', 'Commerce', 'Economics', 'Business Mathematics', 'English', 'Tamil'].map((subject, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-accent-teal">•</span>
                      <span>{subject}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-gray-600">
                  Ideal for students aspiring to Business, Finance, or Management
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">What Sets Us Apart</h2>
          <div className="max-w-4xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { icon: '👨‍🏫', title: 'Expert Faculty', desc: 'M.Sc./M.Phil qualified' },
              { icon: '🔬', title: 'Modern Labs', desc: 'Practical learning' },
              { icon: '📝', title: 'NEET/JEE Guidance', desc: 'Basic coaching' },
              { icon: '🎯', title: 'Career Counseling', desc: 'Individual sessions' },
              { icon: '🎓', title: 'College Support', desc: 'Application guidance' },
              { icon: '📊', title: 'Monthly Tests', desc: 'Board exam simulation' },
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6">Ready for Higher Secondary?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join our proven program that has produced district and state toppers for 22+ years
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline">
              <Link href="/academics/secondary">← Secondary School</Link>
            </Button>
            <Button asChild variant="primary">
              <Link href="/admissions/apply">Apply Now →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
