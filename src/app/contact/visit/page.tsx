import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { SCHOOL_INFO } from '@/lib/constants';

export default function VisitCampusPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Contact', href: '/contact' }, { label: 'Visit Campus' }]} />
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Visit Our Campus
            </h1>
            <p className="text-xl text-white/90">
              Experience Pearl School in person
            </p>
          </div>
        </div>
      </section>

      {/* Campus Address & Hours */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📍</span>
                  Campus Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg mb-4">
                  <strong>{SCHOOL_INFO.name}</strong><br />
                  Theroor Rd, Therekalputhoor<br />
                  Tamil Nadu 629901, India
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  Walk-ins welcome | Prior appointment recommended for personalized tour
                </p>
                <Button asChild variant="primary">
                  <a
                    href="https://maps.app.goo.gl/UXeBpw3PvHYTx1NR6"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Directions
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🕐</span>
                  Office Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold">Monday to Saturday</p>
                    <p className="text-primary text-xl font-bold">8:00 AM - 5:00 PM</p>
                  </div>
                  <div>
                    <p className="font-semibold">Sunday</p>
                    <p className="text-gray-600">Closed</p>
                    <p className="text-sm text-gray-500">(Special appointments available)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How to Reach */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">How to Reach Us</h2>
          <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">
            {[
              { from: 'Nagercoil', distance: '20 km', route: 'Theroor Road via Therekalputhoor', time: '30 min' },
              { from: 'Kanyakumari', distance: '35 km', route: 'NH 47, then Theroor Road', time: '45 min' },
            ].map((item, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>From {item.from}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li><strong>Distance:</strong> {item.distance}</li>
                    <li><strong>Route:</strong> {item.route}</li>
                    <li><strong>Travel Time:</strong> {item.time}</li>
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="max-w-3xl mx-auto mt-8">
            <CardHeader>
              <CardTitle>Nearby Landmarks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-1 text-sm">
                  <li>• Opposite Therekalputhoor Temple</li>
                  <li>• Near Government Hospital</li>
                  <li>• 2 km from Therekalputhoor Bus Stand</li>
                </ul>
                <ul className="space-y-1 text-sm">
                  <li>• Regular bus services from Nagercoil</li>
                  <li>• Auto-rickshaws available</li>
                  <li>• School buses from various routes</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">Location Map</h2>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center">
                    <div className="text-4xl mb-2">🗺️</div>
                    <p className="text-gray-600">Interactive Map</p>
                    <p className="text-sm text-gray-500">Lat: 8.1833, Long: 77.5500</p>
                  </div>
                </div>
                <div className="text-center">
                  <Button asChild variant="primary">
                    <a
                      href="https://maps.app.goo.gl/UXeBpw3PvHYTx1NR6"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Google Maps
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4">Ready to Visit?</h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            Contact us to schedule a personalized campus tour or just drop by during office hours
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline">
              <Link href="/contact">← Contact Us</Link>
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
