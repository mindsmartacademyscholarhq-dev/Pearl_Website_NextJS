import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SCHOOL_INFO } from '@/lib/constants';

export default function AdmissionsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              Begin Your Child's Journey to Excellence
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-4">
              Admissions Open for Academic Year 2026-2027 | Pre-KG to Grade XI
            </p>
            <div className="inline-block bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 mb-8">
              <p className="text-lg text-white font-semibold">
                Limited Seats Available | Apply Before March 31, 2026 for Early Bird Benefits
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" variant="primary" className="w-full sm:w-auto min-w-[200px]">
                <Link href="/admissions/apply">Apply Online Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto min-w-[200px] bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-primary">
                <Link href="/contact#tour">Book Campus Visit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Pearl */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center mb-12">Why Choose Pearl School?</h2>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                '22+ Years of 100% Board Results - Proven track record',
                '25-Acre Modern Campus - Safe, spacious, well-equipped',
                'Individual Attention - Limited students per class',
                'Experienced Faculty - 10+ years average experience',
                'Holistic Development - Academics, sports, arts, values',
                'Safe Transportation - GPS-tracked buses',
                'Affordable Quality Education - Premium at reasonable fees'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 bg-gray-light p-4 rounded-lg">
                  <span className="text-2xl text-primary">✓</span>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Open For */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Admissions Open For</h2>

          <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-4">
            {[
              { grade: 'Pre-KG & KG', age: 'Ages 3-5 years' },
              { grade: 'Grade I', age: '5-6 years' },
              { grade: 'Grades II - V', age: 'Transfer students welcome' },
              { grade: 'Grades VI - VIII', age: 'Transfer students welcome' },
              { grade: 'Grade IX', age: 'Fresh admissions and transfers' },
              { grade: 'Grade XI', age: 'Commerce & Science streams' }
            ].map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <h4 className="font-bold text-primary text-lg mb-1">{item.grade}</h4>
                  <p className="text-gray-600">{item.age}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center mt-6 text-sm text-gray-600">
            <strong>Note:</strong> Grade X admissions only through transfer from Grade IX
          </p>
        </div>
      </section>

      {/* Quick Links to Sub-Pages */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Everything You Need to Know</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
            <Card className="hover:shadow-xl transition-all card-hover group">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl">📋</span>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                    Admission Process
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Step-by-step guide: inquiry, application, assessment, and confirmation. Required documents and important dates.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/admissions/process">View Process →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all card-hover group">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl">💰</span>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                    Fee Structure
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Transparent pricing with no hidden costs. One-time fees, annual fees, and optional charges. Scholarships available.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/admissions/fees">View Fees →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-all card-hover group">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl">📝</span>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                    Apply Now
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Fill out our online application form. Get instant confirmation and application number via email.
                </p>
                <Button asChild variant="primary" className="w-full">
                  <Link href="/admissions/apply">Start Application →</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="mb-8">Have Questions?</h2>
            <p className="text-xl mb-8 text-gray-600">
              Our admissions team is here to help you every step of the way
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl mb-3">📞</div>
                  <p className="font-semibold mb-2">Call Us</p>
                  <p className="text-primary font-bold">{SCHOOL_INFO.phone.admissions}</p>
                  <p className="text-sm text-gray-600 mt-1">Mon-Sat, 8 AM - 5 PM</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl mb-3">✉️</div>
                  <p className="font-semibold mb-2">Email Us</p>
                  <p className="text-primary font-bold break-all">{SCHOOL_INFO.email}</p>
                  <p className="text-sm text-gray-600 mt-1">24-48 hour response</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl mb-3">🏫</div>
                  <p className="font-semibold mb-2">Visit Campus</p>
                  <Button asChild variant="outline" size="sm" className="mt-2">
                    <Link href="/contact#tour">Schedule Tour</Link>
                  </Button>
                  <p className="text-sm text-gray-600 mt-2">See our facilities firsthand</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-white">Ready to Start Your Child's Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join the Pearl School family and give your child the gift of quality education
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/admissions/apply">Apply Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/contact#tour">Schedule Campus Visit</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
