import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function LeadershipPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'About', href: '/about' }, { label: 'Leadership' }]} />
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
              Our Leadership
            </h1>
            <p className="text-xl text-white/90">
              Guided by experience, driven by passion for education
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="border-l-4 border-primary">
              <CardHeader>
                <CardTitle>Late Er. M. Shahul Hameed</CardTitle>
                <p className="text-primary font-medium">Founder (2004)</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Pearl Matriculation Higher Secondary School was founded by the late Er. M. Shahul Hameed in 2004. He was a profound businessman and great philanthropist who started his career as Project Manager at ETA in Dubai.
                </p>
                <p>
                  Through his firm determination and unwavering spirit, he became Executive Director in a very short span of time. In 2004, he accomplished this school with the vision of children's education. His strategy: <strong>"Study, Serve and Shine"</strong>.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-accent-teal">
              <CardHeader>
                <CardTitle>Late Er. Althaf S. Hameed</CardTitle>
                <p className="text-accent-teal font-medium">Chairman & Correspondent</p>
              </CardHeader>
              <CardContent>
                <p>
                  Chairman and Correspondent of Pearl School, he played the leading role in the development of the school. He devoted appropriate time in enhancing this school as an efficient institution. He was always there to encourage any new views adopted for the betterment of the school.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-primary">
              <CardHeader>
                <CardTitle>Late Mr. M.A. Habeeb Mohammed</CardTitle>
                <p className="text-primary font-medium">Administrative Officer</p>
              </CardHeader>
              <CardContent>
                <p>
                  Served as the Administrative Officer since 2012. A retired Headmaster with more than five decades of experience in education. His respect and delicate consideration for students as well as the faculties paved way for extraordinary results. Humanity personified, he was always there to lend a helping hand.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary bg-primary/5">
              <CardHeader>
                <CardTitle className="text-primary">Mr. Paul Raj</CardTitle>
                <p className="text-primary font-medium">Current Principal</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <blockquote className="italic text-lg border-l-4 border-primary pl-4">
                  "He who opens a school door, closes a prison" - Victor Hugo
                </blockquote>
                <p>
                  It is indeed an honour and privilege to be the principal of this esteemed institution. As our motto says, we concentrate on providing quality education to our students along with ethical values, life skills, tolerance, compassion, integrity and fortitude.
                </p>
                <p className="font-semibold text-accent-teal">
                  "A team of compassionate management, dedicated teachers, supportive parents and motivated students always make sure that our school shines like a real pearl."
                </p>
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
              <Link href="/about/mission">← Mission & Vision</Link>
            </Button>
            <Button asChild variant="primary">
              <Link href="/about/faculty">Our Faculty →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
