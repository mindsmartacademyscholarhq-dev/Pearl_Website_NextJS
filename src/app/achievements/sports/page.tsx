import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function SportsAchievementsPage() {
  return (
    <>
      <div className="container mx-auto px-4">
        <Breadcrumb items={[
          { label: 'Achievements', href: '/achievements' },
          { label: 'Sports Achievements' }
        ]} />
      </div>

      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              Sports Excellence
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Champions in Athletics, Team Sports, and Indoor Games
            </p>
          </div>
        </div>
      </section>

      {/* Annual Sports Day */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="mb-6">Annual Sports Day</h2>
            <Card className="border-primary border-4">
              <CardContent className="pt-8 pb-8">
                <div className="text-5xl mb-4">🏆</div>
                <p className="text-xl font-semibold mb-2">A Grand Celebration of Sportsmanship</p>
                <p className="text-gray-600">
                  Our annual sports day is a highlight of the school calendar, featuring track and field events,
                  relay races, ball games, and fun activities. Every student participates, and every child wins recognition.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* District & State Level Achievements */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">District & State Level Champions</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            {/* Athletics */}
            <Card className="border-primary border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">🏃</span>
                  Athletics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Track Events:</h4>
                    <ul className="space-y-1 list-disc list-inside text-sm">
                      <li>100m, 200m, 400m sprint champions (district level)</li>
                      <li>800m and 1500m long-distance winners</li>
                      <li>4x100m relay - Gold medal at district meet</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Field Events:</h4>
                    <ul className="space-y-1 list-disc list-inside text-sm">
                      <li>Long jump and high jump champions</li>
                      <li>Shot put and discus throw medalists</li>
                    </ul>
                  </div>
                  <p className="text-sm text-gray-600 italic mt-3">
                    <strong>Recent Achievement:</strong> Qualified 12 students for state-level athletics meet (2024)
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Cricket */}
            <Card className="border-accent-teal border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">🏏</span>
                  Cricket
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-accent-teal">Under-14 & Under-16 Teams</p>
                  <ul className="space-y-1 list-disc list-inside text-sm">
                    <li>District Inter-School Tournament - Runners-up (2024)</li>
                    <li>Taluk-level Championship - Winners (2023, 2024)</li>
                    <li>Multiple students selected for district-level team trials</li>
                  </ul>
                  <div className="bg-accent-teal/5 p-3 rounded-lg mt-3">
                    <p className="text-sm font-semibold mb-1">Star Performers:</p>
                    <p className="text-sm">Arun Kumar (U-16) - Best Batsman award, district meet</p>
                    <p className="text-sm">Vishnu Prasad (U-14) - Best Bowler award, taluk meet</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Football */}
            <Card className="border-primary border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">⚽</span>
                  Football
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-primary">Under-14 & Under-16 Teams</p>
                  <ul className="space-y-1 list-disc list-inside text-sm">
                    <li>Inter-School Football Tournament - Winners (2023)</li>
                    <li>District Championship - Semi-finalists (2024)</li>
                    <li>Taluk-level Tournament - Winners (2022, 2023)</li>
                  </ul>
                  <p className="text-sm text-gray-600 italic mt-3">
                    Our football team is known for its coordination, sportsmanship, and teamwork
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Badminton */}
            <Card className="border-accent-teal border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">🏸</span>
                  Badminton
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-accent-teal">Singles & Doubles Categories</p>
                  <ul className="space-y-1 list-disc list-inside text-sm">
                    <li>District Under-16 Singles - Gold Medal (2024)</li>
                    <li>Under-14 Doubles - Silver Medal (2023)</li>
                    <li>Inter-School Championship - Winners (2023, 2024)</li>
                  </ul>
                  <div className="bg-accent-teal/5 p-3 rounded-lg mt-3">
                    <p className="text-sm font-semibold mb-1">Notable Players:</p>
                    <p className="text-sm">Priya Lakshmi - District Under-16 Champion</p>
                    <p className="text-sm">Karthik & Rahul - Doubles Silver Medalists</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Chess */}
            <Card className="border-primary border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">♟️</span>
                  Chess
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-primary">Individual & Team Competitions</p>
                  <ul className="space-y-1 list-disc list-inside text-sm">
                    <li>State-level Under-14 Chess Tournament - 3rd Place (2024)</li>
                    <li>District Inter-School Championship - Winners (2023, 2024)</li>
                    <li>Taluk-level Individual Champion (multiple students)</li>
                  </ul>
                  <p className="text-sm text-gray-600 italic mt-3">
                    <strong>Highlight:</strong> Our chess team has consistently ranked in top 3 at district level for 5 years
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Volleyball & Throwball */}
            <Card className="border-accent-teal border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">🏐</span>
                  Volleyball & Throwball
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-2">Girls Teams:</h4>
                    <ul className="space-y-1 list-disc list-inside text-sm">
                      <li>Throwball - District Championship Winners (2024)</li>
                      <li>Volleyball - Inter-School Tournament Runners-up (2023)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-2">Boys Teams:</h4>
                    <ul className="space-y-1 list-disc list-inside text-sm">
                      <li>Volleyball - Taluk-level Winners (2023, 2024)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Individual Champions Spotlight */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Individual Champions (2023-2025)</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
            {[
              {
                name: 'Arun Kumar',
                sport: 'Cricket (Batting)',
                achievement: 'District Best Batsman 2024',
                record: 'Scored 285 runs in 6 matches',
                quote: 'Cricket taught me discipline and teamwork. Pearl School gave me the platform to excel.'
              },
              {
                name: 'Priya Lakshmi',
                sport: 'Badminton',
                achievement: 'District U-16 Singles Champion',
                record: 'Undefeated in district matches',
                quote: 'The sports facilities and coaching at Pearl School helped me become a champion.'
              },
              {
                name: 'Vishnu Prasad',
                sport: 'Chess',
                achievement: 'State Tournament 3rd Place',
                record: 'Rating: 1650',
                quote: 'Chess taught me patience and strategy. Grateful to Pearl School for the guidance.'
              }
            ].map((champion, index) => (
              <Card key={index} className="hover:shadow-xl transition-all">
                <CardHeader>
                  <div className="text-center">
                    <div className="text-4xl mb-3">🏆</div>
                    <CardTitle className="text-xl">{champion.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-center font-semibold text-primary">{champion.sport}</p>
                  <p className="text-center text-sm text-gray-600">{champion.achievement}</p>
                  <p className="text-center text-sm font-semibold">{champion.record}</p>
                  <p className="text-sm italic text-gray-600 mt-3">&ldquo;{champion.quote}&rdquo;</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Facilities */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Our Sports Facilities</h2>

          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Outdoor Facilities:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>400m running track</li>
                      <li>Full-size cricket pitch</li>
                      <li>Football ground</li>
                      <li>4 outdoor badminton courts</li>
                      <li>2 volleyball courts</li>
                      <li>Long jump & high jump pits</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-3">Indoor Facilities:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Indoor badminton court</li>
                      <li>Table tennis room</li>
                      <li>Chess room with 20 boards</li>
                      <li>Yoga & fitness room</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <Button asChild variant="outline">
                    <Link href="/infrastructure">View All Facilities →</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Sports Matter */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center mb-8">Why Sports at Pearl School?</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { icon: '✓', title: 'Holistic Development', desc: 'Physical fitness, mental strength, and character building' },
                { icon: '✓', title: 'Expert Coaching', desc: 'Trained sports coaches for cricket, football, badminton, athletics' },
                { icon: '✓', title: 'Regular Competitions', desc: 'Participate in inter-house, inter-school, and district-level events' },
                { icon: '✓', title: 'Every Child Participates', desc: 'Sports are compulsory from Pre-KG to Grade XII' },
                { icon: '✓', title: 'Annual Sports Day', desc: 'Grand celebration with track & field events for all students' },
                { icon: '✓', title: 'Recognition & Awards', desc: 'Medals, certificates, and special recognition for achievers' }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 bg-gray-light p-4 rounded-lg">
                  <span className="text-2xl text-primary">{item.icon}</span>
                  <div>
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-white">Discover More Achievements</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Explore our academic excellence and cultural achievements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/achievements">View Academic Results</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/achievements/cultural">Cultural Achievements →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
