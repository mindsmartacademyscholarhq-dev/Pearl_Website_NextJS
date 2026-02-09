import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function HistoryPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'About', href: '/about' }, { label: 'History' }]} />
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Our Journey of Excellence
            </h1>
            <p className="text-xl text-white/90">
              From humble beginnings to becoming a beacon of quality education
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            {[
              {
                year: '2004',
                title: 'The Beginning',
                content: 'Pearl Matriculation Higher Secondary School was founded by Er. M. Shahul Hameed with a clear vision: to provide quality education that transforms lives. What started as a modest initiative has grown into one of the most respected educational institutions in the region.',
              },
              {
                year: '2006',
                title: 'First Milestone',
                content: 'Our first batch of Grade X students achieved 100% pass rate - a tradition we have proudly maintained for 22+ consecutive years.',
              },
              {
                year: '2010',
                title: 'Campus Expansion',
                content: 'Responding to growing demand and trust from parents, we expanded our infrastructure. Added state-of-the-art laboratories, digital classrooms, and a comprehensive library.',
              },
              {
                year: '2015',
                title: 'Sports Excellence',
                content: 'Inaugurated modern sports facilities including athletics track, cricket ground, and indoor games complex. Our students began winning district and state-level championships.',
              },
              {
                year: '2020',
                title: 'Digital Transformation',
                content: 'Upgraded to smart classrooms and digital learning tools. Successfully adapted to hybrid learning during challenging times while maintaining academic excellence.',
              },
              {
                year: '2026',
                title: 'Present Day',
                content: 'Today, Pearl School stands as a symbol of educational excellence with 500+ students, 50+ faculty, and a sprawling 25-acre campus. Our alumni excel in engineering, medicine, civil services, and various professional fields.',
              },
            ].map((item, index) => (
              <Card key={index} className="relative border-l-4 border-primary">
                <div className="absolute -left-4 top-6 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                <CardHeader className="pl-8">
                  <p className="text-primary font-bold text-lg">{item.year}</p>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="pl-8">
                  <p className="text-gray-600">{item.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline">
              <Link href="/about">← Back to About</Link>
            </Button>
            <Button asChild variant="primary">
              <Link href="/about/mission">Mission & Vision →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
