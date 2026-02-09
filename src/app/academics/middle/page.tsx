import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function MiddleSchoolPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Academics', href: '/academics' }, { label: 'Middle School' }]} />
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Middle School
            </h1>
            <p className="text-xl text-white/90">
              Grades VI-VIII | Ages 11-13 Years
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <p className="text-lg mb-6">
                  Middle school is a crucial transition period. Our program prepares students for the rigors of high school with deeper subject knowledge, enhanced critical thinking, and stronger study skills.
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-primary">Core Subjects</h3>
                    <ul className="space-y-2">
                      {[
                        'Tamil/English (First Language)',
                        'English/Tamil (Second Language)',
                        'Mathematics',
                        'Science (Physics, Chemistry, Biology)',
                        'Social Science (History, Geography, Civics)',
                        'Computer Science',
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
                        'Subject-specific expert teachers',
                        'Well-equipped science laboratories',
                        'Computer lab with internet facility',
                        'Extensive library resources',
                        'Regular tests and assessments',
                        'Parent-teacher meetings quarterly',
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

      {/* Labs */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">Learning Facilities</h2>
          <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-6">
            {[
              { icon: '🔬', name: 'Science Lab', desc: 'Hands-on experiments' },
              { icon: '💻', name: 'Computer Lab', desc: 'Digital literacy' },
              { icon: '📚', name: 'Library', desc: '10,000+ books' },
            ].map((item, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-2">{item.icon}</div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline">
              <Link href="/academics/primary">← Primary School</Link>
            </Button>
            <Button asChild variant="primary">
              <Link href="/academics/secondary">Secondary School →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
