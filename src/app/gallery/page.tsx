import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function GalleryPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              Campus Gallery
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Experience Pearl School Through Pictures
            </p>
          </div>
        </div>
      </section>

      {/* Coming Soon Notice */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="border-primary border-4">
              <CardContent className="pt-12 pb-12">
                <div className="text-6xl mb-6">📸</div>
                <h2 className="mb-4">Photo Gallery Coming Soon</h2>
                <p className="text-xl text-gray-600 mb-8">
                  We're currently curating high-quality photographs of our campus, facilities, and student activities. Check back soon!
                </p>
                <div className="text-left max-w-2xl mx-auto">
                  <h3 className="text-center mb-4 text-primary">What You'll See:</h3>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {[
                      '25-acre green campus',
                      'Modern classrooms and smart boards',
                      'Science laboratories',
                      'Computer lab facilities',
                      'Library with 10,000+ books',
                      'Sports facilities and playgrounds',
                      'Auditorium and cultural events',
                      'Annual day celebrations',
                      'Sports day highlights',
                      'Science exhibitions',
                      'Student activities',
                      'Campus infrastructure'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="text-accent-teal">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Gallery Categories Preview */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Gallery Categories</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: '🏫',
                title: 'Campus & Infrastructure',
                desc: 'Explore our 25-acre campus, modern buildings, and world-class facilities'
              },
              {
                icon: '📚',
                title: 'Academic Facilities',
                desc: 'Classrooms, laboratories, library, and computer labs'
              },
              {
                icon: '⚽',
                title: 'Sports Facilities',
                desc: 'Athletics track, cricket ground, football field, and indoor games'
              },
              {
                icon: '🎭',
                title: 'Events & Celebrations',
                desc: 'Annual day, sports day, cultural programs, and festivals'
              },
              {
                icon: '🔬',
                title: 'Student Activities',
                desc: 'Science exhibitions, art competitions, debates, and projects'
              },
              {
                icon: '👨‍🎓',
                title: 'Daily Life',
                desc: 'Students learning, playing, and engaging in various activities'
              }
            ].map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="text-center">
                    <div className="text-5xl mb-3">{category.icon}</div>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-sm text-gray-600">{category.desc}</p>
                  <div className="mt-4 text-center">
                    <span className="text-xs text-gray-500 italic">Coming Soon</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour Alternative */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center mb-8">Want to See Our Campus?</h2>
            <Card className="border-accent-teal border-2">
              <CardContent className="pt-8 pb-8">
                <div className="text-center">
                  <div className="text-5xl mb-4">🏫</div>
                  <h3 className="text-2xl font-semibold mb-4">Schedule a Campus Visit</h3>
                  <p className="text-lg text-gray-600 mb-6">
                    Nothing beats experiencing our campus in person. Schedule a personalized campus tour to see our facilities, meet our faculty, and feel the Pearl School atmosphere.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild size="lg" variant="primary">
                      <Link href="/contact#tour">Book Campus Tour</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <Link href="/infrastructure">View Infrastructure →</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Explore More</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-xl transition-all card-hover group border-primary border-2">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-5xl">🏗️</span>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                    Infrastructure
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Explore detailed information about our campus, academic facilities, safety measures, and transportation system.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/infrastructure">View Infrastructure →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all card-hover group border-accent-teal border-2">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-5xl">🏆</span>
                  <CardTitle className="text-2xl group-hover:text-accent-teal transition-colors">
                    Achievements
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Discover our 22+ years of 100% board results, sports championships, cultural achievements, and alumni success stories.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/achievements">View Achievements →</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Media Notice */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6">Stay Connected</h2>
            <Card>
              <CardContent className="pt-8 pb-8">
                <p className="text-lg text-gray-600 mb-6">
                  Follow us on social media for regular updates, event photos, and student achievements
                </p>
                <div className="flex justify-center gap-6">
                  <a
                    href="https://www.instagram.com/pearlmatric"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-4xl hover:scale-110 transition-transform"
                    aria-label="Follow us on Instagram"
                  >
                    📷
                  </a>
                  <a
                    href="https://www.facebook.com/Pearlmatricschool"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-4xl hover:scale-110 transition-transform"
                    aria-label="Follow us on Facebook"
                  >
                    📘
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-white">Ready to Join Pearl School?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Schedule a campus visit or start your admission application today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/admissions/apply">Apply for Admission</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/contact#tour">Schedule Campus Tour</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
