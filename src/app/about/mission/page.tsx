import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function MissionPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'About', href: '/about' }, { label: 'Mission & Vision' }]} />
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Mission & Vision
            </h1>
            <p className="text-xl text-white/90">
              Our guiding principles that shape every aspect of education at Pearl School
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <Card className="border-primary border-2">
              <CardHeader>
                <CardTitle className="text-primary text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg">
                  To provide quality education with progressive emphasis on character building, cooperation, and excellence. We inspire sparkling imaginations, fertile minds, and willingness to take risks in every student.
                </p>
              </CardContent>
            </Card>

            <Card className="border-accent-teal border-2">
              <CardHeader>
                <CardTitle className="text-accent-teal text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-xl mb-3">"Study, Serve, and Shine"</p>
                <p className="text-lg">
                  To ensure efficient teaching, enthusiastic coaching, and excellent learning that prepares students not just for exams, but for life.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Our Core Values</h2>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Excellence', icon: '⭐', description: 'Striving for the highest standards in academics and character development' },
              { title: 'Integrity', icon: '🤝', description: 'Maintaining honesty, transparency, and ethical practices in all we do' },
              { title: 'Innovation', icon: '💡', description: 'Embracing modern teaching methods while respecting traditional values' },
              { title: 'Inclusivity', icon: '🌍', description: 'Providing equal opportunities for every student regardless of background' },
              { title: 'Discipline', icon: '📋', description: 'Instilling self-discipline, time management, and responsibility' },
              { title: 'Compassion', icon: '❤️', description: 'Nurturing empathy, kindness, and social responsibility' },
            ].map((value, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow text-center">
                <CardHeader>
                  <div className="text-4xl mb-2">{value.icon}</div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{value.description}</p>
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
              <Link href="/about/history">← Our History</Link>
            </Button>
            <Button asChild variant="primary">
              <Link href="/about/leadership">Our Leadership →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
