import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function AlumniPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Achievements', href: '/achievements' }, { label: 'Alumni' }]} />
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Our Proud Alumni
            </h1>
            <p className="text-xl text-white/90">
              Success stories from Pearl School graduates
            </p>
          </div>
        </div>
      </section>

      {/* Alumni Stats */}
      <section className="py-12 bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '5000+', label: 'Alumni Network' },
              { value: '22+', label: 'Graduating Batches' },
              { value: '100+', label: 'In Top Institutions' },
              { value: 'Global', label: 'Presence' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Fields */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">Where Our Alumni Shine</h2>
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '⚕️', field: 'Medicine', desc: 'Doctors serving across India' },
              { icon: '⚙️', field: 'Engineering', desc: 'Engineers at top companies' },
              { icon: '📊', field: 'Business', desc: 'Entrepreneurs & executives' },
              { icon: '🏛️', field: 'Civil Services', desc: 'Government officers' },
              { icon: '📚', field: 'Education', desc: 'Teachers & professors' },
              { icon: '🌐', field: 'IT & Technology', desc: 'Software professionals' },
            ].map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow text-center">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-lg mb-1">{item.field}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Alumni */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">Featured Success Stories</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                name: 'Alumni Success Stories',
                batch: 'Various Batches',
                achievement: 'Our alumni have gone on to pursue higher education at prestigious institutions including IITs, NITs, AIIMS, and leading universities across India. Many have established successful careers in medicine, engineering, civil services, and entrepreneurship.',
              },
            ].map((alumni, index) => (
              <Card key={index} className="border-l-4 border-primary">
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                      🎓
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{alumni.name}</h3>
                      <p className="text-primary text-sm mb-2">{alumni.batch}</p>
                      <p className="text-gray-600">{alumni.achievement}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="text-center text-gray-500 mt-8 text-sm">
            More individual success stories coming soon
          </p>
        </div>
      </section>

      {/* Alumni Network */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6">Join Our Alumni Network</h2>
            <Card>
              <CardContent className="pt-8 pb-8">
                <p className="text-lg text-gray-600 mb-6">
                  Are you a Pearl School alumnus? Stay connected with your alma mater and fellow alumni. Share your success stories and inspire current students.
                </p>
                <Button asChild variant="primary">
                  <Link href="/contact">Connect With Us</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline">
              <Link href="/achievements/cultural">← Cultural Achievements</Link>
            </Button>
            <Button asChild variant="primary">
              <Link href="/achievements">All Achievements →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
