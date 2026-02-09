import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function AcademicsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              Where Learning Meets Excellence
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Comprehensive Tamil Nadu State Board curriculum from Pre-KG to Grade XII
            </p>
          </div>
        </div>
      </section>

      {/* Academic Philosophy */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center mb-8">Our Academic Philosophy</h2>
            <Card>
              <CardContent className="pt-6">
                <p className="text-lg mb-4">
                  At Pearl School, academics is not just about textbooks and exams. We believe in:
                </p>
                <ul className="grid md:grid-cols-2 gap-3">
                  {[
                    { title: 'Conceptual Understanding', desc: 'over rote memorization' },
                    { title: 'Application of Knowledge', desc: 'through practical learning' },
                    { title: 'Critical Thinking', desc: 'through inquiry-based teaching' },
                    { title: 'Regular Assessment', desc: 'to track progress' },
                    { title: 'Individual Attention', desc: 'for different learning paces' },
                    { title: 'Technology Integration', desc: 'for modern learning' },
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-accent-teal mt-1">✓</span>
                      <span><strong>{item.title}</strong> {item.desc}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Program Cards */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Our Academic Programs</h2>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Pre-Primary',
                grades: 'Pre-KG & KG',
                age: 'Ages 3-5',
                href: '/academics/pre-primary',
                color: 'border-accent-teal',
                icon: '🎨',
              },
              {
                title: 'Primary',
                grades: 'Grades I-V',
                age: 'Ages 6-10',
                href: '/academics/primary',
                color: 'border-primary',
                icon: '📚',
              },
              {
                title: 'Middle School',
                grades: 'Grades VI-VIII',
                age: 'Ages 11-13',
                href: '/academics/middle',
                color: 'border-accent-teal',
                icon: '🔬',
              },
              {
                title: 'Secondary',
                grades: 'Grades IX-X',
                age: 'Ages 14-15',
                href: '/academics/secondary',
                color: 'border-primary',
                icon: '📝',
              },
              {
                title: 'Higher Secondary',
                grades: 'Grades XI-XII',
                age: 'Ages 16-17',
                href: '/academics/higher-secondary',
                color: 'border-accent-teal',
                icon: '🎓',
              },
            ].map((program, index) => (
              <Card key={index} className={`hover:shadow-lg transition-shadow border-l-4 ${program.color}`}>
                <CardHeader>
                  <div className="text-4xl mb-2">{program.icon}</div>
                  <CardTitle>{program.title}</CardTitle>
                  <p className="text-primary font-medium">{program.grades}</p>
                  <p className="text-sm text-gray-500">{program.age}</p>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={program.href}>Learn More →</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Results Highlight */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="mb-8">22+ Years of 100% Pass Rate</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: '100%', label: 'Pass Rate' },
                { value: '60%+', label: 'Score 450+ in Grade X' },
                { value: '20-30', label: 'District Ranks/Year' },
                { value: '90%+', label: 'Join Top Colleges' },
              ].map((stat, index) => (
                <div key={index} className="p-4">
                  <p className="text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
            <Button asChild size="lg" className="mt-8">
              <Link href="/achievements">View Our Achievements →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Join Pearl School and experience education that shapes futures
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/admissions/apply">Apply Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/contact/visit">Schedule a Visit</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
