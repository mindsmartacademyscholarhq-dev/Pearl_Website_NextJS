import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function FacultyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'About', href: '/about' }, { label: 'Faculty' }]} />
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Our Expert Educators
            </h1>
            <p className="text-xl text-white/90">
              50+ qualified teachers dedicated to nurturing young minds
            </p>
          </div>
        </div>
      </section>

      {/* Faculty Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8">
              <CardContent className="pt-6">
                <p className="text-lg mb-6">
                  Pearl School's success is built on the dedication and expertise of our 50+ qualified teachers. Each faculty member is carefully selected not just for their academic credentials, but for their passion for teaching and commitment to student development.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-primary">Faculty Highlights</h3>
                    <ul className="space-y-2">
                      {[
                        'Average teaching experience: 10+ years',
                        'Regular training in modern methodologies',
                        'Specialized subject experts for Grades IX-XII',
                        'Dedicated coordinators for each grade',
                        'Counselors for academic guidance',
                        'Special educators for extra support',
                      ].map((item, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-accent-teal mt-1">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-accent-teal">Faculty Development</h3>
                    <ul className="space-y-2">
                      {[
                        'Regular workshops and training sessions',
                        'Subject-specific certifications',
                        'Technology integration training',
                        'Student psychology and counseling',
                        'Performance monitoring and feedback',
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

      {/* Department Cards */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Our Departments</h2>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Languages', subjects: 'Tamil, English', icon: '📚' },
              { name: 'Mathematics', subjects: 'Pure & Applied Math', icon: '🔢' },
              { name: 'Science', subjects: 'Physics, Chemistry, Biology', icon: '🔬' },
              { name: 'Social Science', subjects: 'History, Geography, Civics', icon: '🌍' },
              { name: 'Computer Science', subjects: 'IT & Programming', icon: '💻' },
              { name: 'Physical Education', subjects: 'Sports & Fitness', icon: '⚽' },
            ].map((dept, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow text-center">
                <CardHeader>
                  <div className="text-4xl mb-2">{dept.icon}</div>
                  <CardTitle className="text-xl">{dept.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{dept.subjects}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6">Meet Our Team in Person</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Schedule a campus visit to meet our faculty and learn about our teaching methodology
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline">
              <Link href="/about/leadership">← Leadership</Link>
            </Button>
            <Button asChild variant="primary">
              <Link href="/contact/visit">Schedule a Visit →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
