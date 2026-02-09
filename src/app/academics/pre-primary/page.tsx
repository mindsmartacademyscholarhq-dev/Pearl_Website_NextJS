import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function PrePrimaryPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Academics', href: '/academics' }, { label: 'Pre-Primary' }]} />
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Pre-Primary Education
            </h1>
            <p className="text-xl text-white/90">
              Pre-KG & KG | Ages 3-5 Years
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
                  Our pre-primary program focuses on play-based learning that nurtures curiosity and builds a strong foundation for future academic success. We create a safe, loving environment where young learners can explore and grow.
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-primary">Focus Areas</h3>
                    <ul className="space-y-2">
                      {[
                        'Play-based learning for foundational development',
                        'Early literacy and numeracy concepts',
                        'Social and emotional skill building',
                        'Fine and gross motor skill development',
                        'Creative expression through art & music',
                        'English and Tamil language introduction',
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
                        'Colorful, child-friendly classrooms',
                        'Trained early childhood educators',
                        'Activity-based learning',
                        'Regular parent interaction',
                        'Safe play areas',
                        'Age-appropriate learning materials',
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

      {/* Daily Schedule */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">A Day in Pre-Primary</h2>
          <div className="max-w-3xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { time: 'Morning', activity: 'Circle Time & Prayers' },
              { time: 'Mid-Morning', activity: 'Play & Learning Activities' },
              { time: 'Snack Time', activity: 'Healthy Break' },
              { time: 'Late Morning', activity: 'Art & Craft' },
              { time: 'Noon', activity: 'Story Time' },
              { time: 'Afternoon', activity: 'Free Play & Dismissal' },
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-4 pb-4">
                  <p className="text-primary font-semibold">{item.time}</p>
                  <p className="text-gray-600">{item.activity}</p>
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
              <Link href="/academics">← All Programs</Link>
            </Button>
            <Button asChild variant="primary">
              <Link href="/academics/primary">Primary School →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
