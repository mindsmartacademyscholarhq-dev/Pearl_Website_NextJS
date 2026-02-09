import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function CulturalAchievementsPage() {
  return (
    <>
      <div className="container mx-auto px-4">
        <Breadcrumb items={[
          { label: 'Achievements', href: '/achievements' },
          { label: 'Cultural Achievements' }
        ]} />
      </div>

      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              Cultural Excellence & Alumni Success
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Science, Arts, Debates, and Inspiring Alumni Stories
            </p>
          </div>
        </div>
      </section>

      {/* Science Exhibitions */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Science Exhibitions & Competitions</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            <Card className="border-primary border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">🔬</span>
                  District Science Fair
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-primary">Consistent Winners (2020-2024)</p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li><strong>2024:</strong> 1st Prize - Working model of solar-powered water purifier</li>
                    <li><strong>2023:</strong> 2nd Prize - Automatic plant watering system using Arduino</li>
                    <li><strong>2022:</strong> 1st Prize - Eco-friendly electricity generation from footsteps</li>
                    <li><strong>2021:</strong> 3rd Prize - Smart dustbin with sensor-based lid</li>
                  </ul>
                  <p className="text-sm text-gray-600 italic mt-3">
                    <strong>Recognition:</strong> 15+ students qualified for state-level science exhibitions over the last 5 years
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent-teal border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">🧪</span>
                  Innovation & Creativity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-accent-teal">Student Projects Recognized:</p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li>Vertical farming model - Environmental awareness award</li>
                    <li>Rainwater harvesting prototype - Best practical application</li>
                    <li>Biodegradable plastic from banana peel - Innovation award</li>
                    <li>Traffic signal automation using density sensors</li>
                  </ul>
                  <div className="bg-accent-teal/5 p-3 rounded-lg mt-3">
                    <p className="text-sm font-semibold mb-1">Science Club Activities:</p>
                    <p className="text-sm">Monthly workshops, guest lectures from scientists, field trips to research institutions</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quiz & Olympiads */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Quiz Competitions & Olympiads</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🧠</span>
                  General Quiz
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm list-disc list-inside">
                  <li>District Inter-School Quiz - Winners (2023, 2024)</li>
                  <li>State-level Quiz - Top 10 finish (2024)</li>
                  <li>Multiple taluk-level championship wins</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🔢</span>
                  Math Olympiad
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm list-disc list-inside">
                  <li>IMO (International Math Olympiad) - 8 students qualified for Level 2 (2024)</li>
                  <li>State Math Olympiad - 3 medal winners (2023)</li>
                  <li>District Math Competition - 1st Prize (2024)</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🌍</span>
                  Subject Olympiads
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm list-disc list-inside">
                  <li>National Science Olympiad (NSO) - 12 qualifiers</li>
                  <li>English Olympiad - School rank 1, 2, 3</li>
                  <li>Computer Science Olympiad - State-level participation</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Arts & Cultural Events */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Arts, Music & Cultural Events</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            <Card className="border-primary border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">🎨</span>
                  Drawing & Painting
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-primary">District & State Recognition:</p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li>District Drawing Competition - Gold, Silver, Bronze medals (2024)</li>
                    <li>State-level Art Exhibition - 5 students' artworks displayed (2023)</li>
                    <li>National Children's Painting Competition - Participation certificates</li>
                  </ul>
                  <p className="text-sm text-gray-600 italic mt-3">
                    Annual inter-house art competitions see participation from every student
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent-teal border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">🎭</span>
                  Drama & Dance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-accent-teal">Stage Performances:</p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li>Inter-School Drama Competition - Best Performance Award (2024)</li>
                    <li>Annual Day cultural programs with 500+ audience</li>
                    <li>Classical & folk dance performances at district events</li>
                    <li>Street play on social awareness - State-level participation</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">🎵</span>
                  Music & Singing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-primary">Vocal & Instrumental:</p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li>District Solo Singing Competition - 1st Prize (2024)</li>
                    <li>Group singing - Taluk-level winners (2023, 2024)</li>
                    <li>School choir performs at community events</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent-teal border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-3xl">📸</span>
                  Photography & Media
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="font-semibold text-accent-teal">Visual Storytelling:</p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li>District Photography Competition - 2nd Prize (2024)</li>
                    <li>Short film on environmental awareness - State recognition</li>
                    <li>School magazine design - Regional award</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Debates & Oratory */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Debates, Oratory & Literary Events</h2>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🎤</span>
                  Public Speaking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm list-disc list-inside">
                  <li>District Elocution Competition - 1st Prize (English & Kannada)</li>
                  <li>Story-telling competition - Multiple winners at taluk level</li>
                  <li>Extempore speaking - School champions at district meets</li>
                  <li>Poem recitation - State-level participation</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">💬</span>
                  Debates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm list-disc list-inside">
                  <li>Inter-School Debate - Best Debater Award (2024)</li>
                  <li>Model United Nations - Outstanding Delegate (2023)</li>
                  <li>Parliamentary debate format - District-level participation</li>
                  <li>Youth Parliament competition - Taluk winners</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">✍️</span>
                  Writing & Literature
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm list-disc list-inside">
                  <li>Essay writing competition - District 1st Prize</li>
                  <li>Creative writing workshops with published authors</li>
                  <li>School magazine with student articles and poetry</li>
                  <li>Book club activities and reading challenges</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🌐</span>
                  Language Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm list-disc list-inside">
                  <li>Hindi Diwas celebrations - District-level participation</li>
                  <li>Kannada Rajyotsava programs - Best school award</li>
                  <li>Sanskrit shloka recitation - Taluk winners</li>
                  <li>Multilingual quiz competitions</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* School Recognition & Awards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">School Recognition & Awards</h2>

          <div className="max-w-4xl mx-auto">
            <Card className="border-primary border-4">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {[
                    { year: '2024', award: 'Best School Award', body: 'District Education Department', desc: 'For overall academic and co-curricular excellence' },
                    { year: '2023', award: 'Clean & Green School Award', body: 'State Environmental Board', desc: 'Recognition for environmental initiatives' },
                    { year: '2022', award: 'Best Cultural Activities', body: 'District Cultural Association', desc: 'For promoting arts and culture' },
                    { year: '2021', award: 'Sports Excellence Award', body: 'District Sports Authority', desc: 'Consistent performance in sports' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4 border-b pb-4 last:border-b-0">
                      <div className="text-3xl">🏆</div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-primary">{item.award}</h4>
                          <span className="text-sm text-gray-600">{item.year}</span>
                        </div>
                        <p className="text-sm font-semibold text-gray-700 mb-1">{item.body}</p>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Alumni Success Stories */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Alumni Success Stories</h2>
          <p className="text-center text-xl mb-12 text-gray-600">
            Our alumni are making a difference across various fields
          </p>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            {[
              {
                name: 'Dr. Anjali Sharma',
                batch: 'Class of 2010',
                profession: 'Medical Doctor (MBBS, MD)',
                current: 'Consultant Pediatrician, Bangalore',
                achievement: 'Runs free medical camps in rural areas',
                quote: 'Pearl School gave me the foundation of hard work and compassion that shaped my medical career.'
              },
              {
                name: 'Rohan Krishnan',
                batch: 'Class of 2012',
                profession: 'Software Engineer',
                current: 'Senior Engineer at Microsoft, Hyderabad',
                achievement: 'Published researcher in AI/ML',
                quote: 'The science exhibitions and project-based learning at Pearl sparked my interest in technology.'
              },
              {
                name: 'Meera Patel',
                batch: 'Class of 2014',
                profession: 'Civil Services Officer (IAS)',
                current: 'Assistant Collector, Karnataka',
                achievement: 'AIR 156 in UPSC CSE 2020',
                quote: 'Pearl School taught me the discipline and values that helped me clear one of India\'s toughest exams.'
              },
              {
                name: 'Aditya Rao',
                batch: 'Class of 2008',
                profession: 'Entrepreneur',
                current: 'Founder of AgriTech Startup, Mysore',
                achievement: 'Helping 5000+ farmers with technology',
                quote: 'The encouragement to think independently at Pearl School made me an entrepreneur.'
              }
            ].map((alumni, index) => (
              <Card key={index} className="hover:shadow-xl transition-all">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="text-4xl">👤</div>
                    <div>
                      <CardTitle className="text-xl mb-1">{alumni.name}</CardTitle>
                      <p className="text-sm text-gray-600">{alumni.batch}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-semibold text-primary">{alumni.profession}</p>
                    <p className="text-sm text-gray-600">{alumni.current}</p>
                  </div>
                  <div className="bg-primary/5 p-3 rounded-lg">
                    <p className="text-sm font-semibold mb-1">Key Achievement:</p>
                    <p className="text-sm">{alumni.achievement}</p>
                  </div>
                  <p className="text-sm italic text-gray-600">&ldquo;{alumni.quote}&rdquo;</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="max-w-3xl mx-auto mt-12">
            <Card className="border-accent-teal border-2">
              <CardContent className="pt-6 text-center">
                <h4 className="font-bold text-xl mb-3">More Alumni Achievements</h4>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="font-bold text-2xl text-primary">500+</p>
                    <p className="text-gray-600">Successful Alumni</p>
                  </div>
                  <div>
                    <p className="font-bold text-2xl text-accent-teal">15+</p>
                    <p className="text-gray-600">Doctors & Engineers</p>
                  </div>
                  <div>
                    <p className="font-bold text-2xl text-primary">25+</p>
                    <p className="text-gray-600">Countries Worldwide</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Cultural Activities Matter */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center mb-8">Why Cultural Activities at Pearl School?</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { icon: '✓', title: 'All-Round Development', desc: 'Beyond academics - arts, creativity, communication skills' },
                { icon: '✓', title: 'Confidence Building', desc: 'Stage performances, debates, competitions build self-confidence' },
                { icon: '✓', title: 'Creative Expression', desc: 'Outlets for students to express their talents and interests' },
                { icon: '✓', title: 'Life Skills', desc: 'Teamwork, leadership, problem-solving through group activities' },
                { icon: '✓', title: 'Cultural Awareness', desc: 'Celebrating diversity through festivals and cultural programs' },
                { icon: '✓', title: 'Recognition Platform', desc: 'Every talent is recognized and encouraged' }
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
            Explore our academic excellence and sports achievements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/achievements">View Academic Results</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/achievements/sports">Sports Achievements →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
