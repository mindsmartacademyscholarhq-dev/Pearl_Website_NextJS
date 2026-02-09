import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function SecondaryPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Academics', href: '/academics' }, { label: 'Secondary' }]} />
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Secondary Education
            </h1>
            <p className="text-xl text-white/90">
              Grades IX-X | Tamil Nadu State Board | Ages 14-15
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
              { value: '60%+', label: 'Score Above 450/500' },
              { value: '20-30', label: 'District Ranks/Year' },
              { value: 'Multiple', label: 'Centums in Math & Science' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-primary">Core Subjects</h3>
                    <ul className="space-y-2">
                      {[
                        'Tamil/English (First Language)',
                        'English/Tamil (Second Language)',
                        'Mathematics',
                        'Science (Physics, Chemistry, Biology)',
                        'Social Science',
                      ].map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-accent-teal mt-1">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-accent-teal">Key Features</h3>
                    <ul className="space-y-2">
                      {[
                        'Experienced board exam faculty',
                        'Special coaching for difficult chapters',
                        'Monthly mock tests',
                        'Individual progress monitoring',
                        'Comprehensive study materials',
                        'Dedicated doubt clearing sessions',
                      ].map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-primary mt-1">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline">
              <Link href="/academics/middle">← Middle School</Link>
            </Button>
            <Button asChild variant="primary">
              <Link href="/academics/higher-secondary">Higher Secondary →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
