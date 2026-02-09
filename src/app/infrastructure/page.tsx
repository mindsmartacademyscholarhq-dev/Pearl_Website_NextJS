import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function InfrastructurePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              A Campus Designed for Holistic Growth
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              25 acres of modern infrastructure, green spaces, and world-class facilities
            </p>
          </div>
        </div>
      </section>

      {/* Campus Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center mb-12">Campus Overview</h2>
            <Card className="mb-8">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-3 gap-6 text-center mb-6">
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">25 Acres</div>
                    <div className="text-gray-600">Total Campus Area</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-accent-teal mb-2">60+</div>
                    <div className="text-gray-600">Modern Classrooms</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">100%</div>
                    <div className="text-gray-600">Green & Safe</div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-lg text-gray-700">
                    Located in Therekalputhoor, Tamil Nadu, our campus offers a pollution-free, green, and serene environment for learning and growth.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Modern architectural design',
                'Spacious, well-ventilated buildings',
                'Lush green surroundings',
                'Safe and secure environment',
                'Ample parking space',
                'Beautiful landscaping'
              ].map((highlight, index) => (
                <div key={index} className="flex items-center gap-3 bg-gray-light p-4 rounded-lg">
                  <span className="text-2xl text-primary">✓</span>
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Academic Infrastructure */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Academic Infrastructure</h2>

          <div className="max-w-5xl mx-auto space-y-6">
            {/* Classrooms */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🏫</span>
                  Classrooms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4"><strong>60+ Classrooms</strong> designed for optimal learning</p>
                <ul className="grid md:grid-cols-2 gap-2 list-disc list-inside">
                  <li>Spacious and well-ventilated</li>
                  <li>Natural lighting and fans</li>
                  <li>Ergonomic furniture</li>
                  <li>Smart boards in senior classes</li>
                  <li>Proper acoustics</li>
                  <li>Clean and maintained daily</li>
                </ul>
              </CardContent>
            </Card>

            {/* Science Labs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🔬</span>
                  Science Laboratories
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Physics Lab</h4>
                    <ul className="text-sm space-y-1 list-disc list-inside">
                      <li>Modern equipment</li>
                      <li>Safety equipment</li>
                      <li>Individual setups</li>
                      <li>Demonstration area</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-2">Chemistry Lab</h4>
                    <ul className="text-sm space-y-1 list-disc list-inside">
                      <li>Fume hoods</li>
                      <li>Safety showers</li>
                      <li>Work stations</li>
                      <li>Proper storage</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Biology Lab</h4>
                    <ul className="text-sm space-y-1 list-disc list-inside">
                      <li>Microscopes</li>
                      <li>Specimens & models</li>
                      <li>Dissection area</li>
                      <li>Aquarium & plants</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Computer Lab */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">💻</span>
                  Computer Laboratory
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid md:grid-cols-2 gap-2 list-disc list-inside">
                  <li>50+ modern computers</li>
                  <li>High-speed internet connection</li>
                  <li>Licensed software</li>
                  <li>Air-conditioned environment</li>
                  <li>Printer and scanner facilities</li>
                  <li>Individual workstations</li>
                </ul>
              </CardContent>
            </Card>

            {/* Library */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📚</span>
                  Library
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4"><strong>10,000+ Books</strong> with 100+ seating capacity</p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Collections:</h4>
                    <ul className="space-y-1 list-disc list-inside">
                      <li>Subject reference books</li>
                      <li>Fiction and non-fiction</li>
                      <li>Magazines and newspapers</li>
                      <li>Tamil and English literature</li>
                      <li>Competitive exam books</li>
                      <li>Digital library access</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-2">Facilities:</h4>
                    <ul className="space-y-1 list-disc list-inside">
                      <li>Book issue system</li>
                      <li>Reading room</li>
                      <li>Librarian assistance</li>
                      <li>Silent study area</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Sports & Recreation */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Sports & Recreation Facilities</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">⚽</span>
                  Outdoor Facilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Full-size cricket practice ground</li>
                  <li>Standard football field</li>
                  <li>400m athletics track</li>
                  <li>Full-size basketball court</li>
                  <li>Multiple volleyball courts</li>
                  <li>Outdoor badminton courts</li>
                  <li>Playground with swings and slides</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🏓</span>
                  Indoor Facilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Indoor games room</li>
                  <li>Table tennis tables</li>
                  <li>Chess and carrom boards</li>
                  <li>Basic gymnasium equipment</li>
                  <li>Qualified physical education teachers</li>
                  <li>Regular sports periods</li>
                  <li>Inter-house competitions</li>
                  <li>Annual sports day</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/achievements/sports">View Sports Achievements →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Other Facilities */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Other Facilities</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🎭</span>
                  Auditorium
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3"><strong>500+ seating capacity</strong></p>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Modern lighting and sound system</li>
                  <li>Air-conditioned</li>
                  <li>Annual day celebrations</li>
                  <li>Guest lectures and cultural programs</li>
                  <li>Parent-teacher meetings</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🍽️</span>
                  Cafeteria
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Hygienic food preparation</li>
                  <li>Nutritious meals and snacks</li>
                  <li>Affordable prices</li>
                  <li>Clean dining area</li>
                  <li>Supervised by staff</li>
                  <li>Regular health inspections</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🏥</span>
                  Medical Room
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Qualified nursing staff</li>
                  <li>First aid equipment</li>
                  <li>Emergency medicines</li>
                  <li>Rest beds</li>
                  <li>Regular health check-ups</li>
                  <li>Tie-up with nearby hospital</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">💻</span>
                  Technology
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Smart classrooms with digital projectors</li>
                  <li>Interactive whiteboards</li>
                  <li>High-speed Wi-Fi campus</li>
                  <li>Digital attendance system</li>
                  <li>Management software</li>
                  <li>Parent communication app</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Links to Sub-Pages */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Explore More</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-xl transition-all card-hover group border-primary border-2">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-5xl">🔒</span>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                    Safety & Security
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  20+ CCTV cameras, 24/7 security personnel, fire safety measures, health & hygiene protocols, and a safe campus environment.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/infrastructure/safety">View Safety Features →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all card-hover group border-accent-teal border-2">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-5xl">🚌</span>
                  <CardTitle className="text-2xl group-hover:text-accent-teal transition-colors">
                    Transportation
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  10+ GPS-tracked buses covering Nagercoil and surrounding areas with trained drivers, bus attendants, and tracking for parents (app coming soon).
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/infrastructure/transport">View Transport Details →</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-white">Experience Our Campus</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Visit us to see our world-class facilities and infrastructure
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/contact#tour">Schedule Campus Tour</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/gallery">View Gallery →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
