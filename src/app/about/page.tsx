import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              22+ Years of Shaping Future Leaders
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              A legacy built on excellence, trust, and unwavering commitment to quality education
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '22+', label: 'Years of Excellence' },
              { value: '500+', label: 'Students' },
              { value: '100%', label: 'Pass Rate' },
              { value: '50+', label: 'Expert Faculty' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow border-l-4 border-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="text-3xl">📜</span>
                  Our History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Founded in 2004 by Er. M. Shahul Hameed, Pearl School has grown from a modest initiative to one of the most respected educational institutions in Tamil Nadu.
                </p>
                <Button asChild variant="outline">
                  <Link href="/about/history">Read Our Story →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-accent-teal">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="text-3xl">🎯</span>
                  Mission & Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  "Study, Serve, and Shine" - Our guiding philosophy that shapes every aspect of education at Pearl School.
                </p>
                <Button asChild variant="outline">
                  <Link href="/about/mission">Learn More →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="text-3xl">👥</span>
                  Our Leadership
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Meet the visionaries and leaders who have shaped Pearl School's legacy of excellence over two decades.
                </p>
                <Button asChild variant="outline">
                  <Link href="/about/leadership">Meet Our Leaders →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-accent-teal">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="text-3xl">👨‍🏫</span>
                  Our Faculty
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  50+ qualified educators with an average of 10+ years experience, dedicated to nurturing young minds.
                </p>
                <Button asChild variant="outline">
                  <Link href="/about/faculty">Meet Our Teachers →</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Experience Pearl School</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Schedule a campus visit to see our facilities and meet our team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/contact/visit">Schedule a Visit</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/admissions/apply">Apply Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
