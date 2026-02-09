import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { SCHOOL_INFO } from '@/lib/constants';

export default function AdmissionProcessPage() {
  return (
    <>
      <div className="container mx-auto px-4">
        <Breadcrumb items={[
          { label: 'Admissions', href: '/admissions' },
          { label: 'Process' }
        ]} />
      </div>

      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              Admission Process
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              4 Simple Steps to Join Pearl School Family
            </p>
          </div>
        </div>
      </section>

      {/* Admission Process - 4 Steps */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">How to Apply - Step by Step</h2>

          <div className="max-w-5xl mx-auto space-y-6">
            {/* Step 1 */}
            <Card className="border-l-4 border-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold">1</span>
                  Inquiry & Campus Visit
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-primary mb-2">What to do:</h4>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Visit school campus on working days (Mon-Sat, 8 AM - 5 PM)</li>
                    <li>OR Call admissions hotline: {SCHOOL_INFO.phone.admissions}</li>
                    <li>OR Fill online inquiry form on website</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">What you'll get:</h4>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Campus tour by admissions counselor</li>
                    <li>Meeting with academic coordinator</li>
                    <li>Prospectus and admission form</li>
                    <li>Fee structure details</li>
                    <li>All your questions answered</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card className="border-l-4 border-accent-teal">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-teal text-white font-bold">2</span>
                  Application Submission
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-accent-teal mb-2">What to do:</h4>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Fill admission application form (online or offline)</li>
                    <li>Submit required documents (see list below)</li>
                    <li>Pay application fee (₹500 - non-refundable)</li>
                  </ul>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <h5 className="font-semibold mb-2">Online Application:</h5>
                    <ul className="text-sm space-y-1 list-disc list-inside">
                      <li>Fill form on website</li>
                      <li>Upload scanned documents</li>
                      <li>Pay online via UPI/Net Banking</li>
                      <li>Receive application number via email</li>
                    </ul>
                    <Button asChild variant="primary" size="sm" className="w-full mt-3">
                      <Link href="/admissions/apply">Apply Online →</Link>
                    </Button>
                  </div>
                  <div className="bg-accent-teal/5 p-4 rounded-lg">
                    <h5 className="font-semibold mb-2">Offline Application:</h5>
                    <ul className="text-sm space-y-1 list-disc list-inside">
                      <li>Collect form from school office</li>
                      <li>Submit filled form with documents</li>
                      <li>Pay by cash/DD at school office</li>
                      <li>Receive acknowledgment slip</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card className="border-l-4 border-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold">3</span>
                  Interaction & Assessment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">For Pre-KG to Grade II:</h4>
                    <ul className="list-disc list-inside">
                      <li>Informal interaction with child</li>
                      <li>Parent meeting with academic coordinator</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">For Grades III to VIII:</h4>
                    <ul className="list-disc list-inside">
                      <li>Informal assessment (age-appropriate)</li>
                      <li>Parent-teacher interaction</li>
                      <li>Previous school performance review</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">For Grades IX to XI:</h4>
                    <ul className="list-disc list-inside">
                      <li>Entrance assessment in core subjects</li>
                      <li>Interview with principal</li>
                      <li>Stream selection counseling (for Grade XI)</li>
                    </ul>
                  </div>
                  <p className="text-sm italic text-gray-600 mt-4">
                    <strong>Purpose:</strong> Not to reject but to understand child's current level and plan appropriate support
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Step 4 */}
            <Card className="border-l-4 border-accent-teal">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-accent-teal text-white font-bold">4</span>
                  Admission Confirmation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-accent-teal mb-2">What to do:</h4>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Receive admission offer letter</li>
                    <li>Pay admission fees within 7 days</li>
                    <li>Submit original documents for verification</li>
                    <li>Receive admission confirmation</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-accent-teal mb-2">You'll receive:</h4>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>Admission confirmation letter</li>
                    <li>Fee receipt</li>
                    <li>Student ID card (within 2 weeks)</li>
                    <li>Uniform details and book list</li>
                    <li>Academic calendar and parent handbook</li>
                  </ul>
                </div>
                <p className="text-lg font-semibold text-accent-teal text-center mt-4">
                  Welcome! Your child is now part of Pearl School family! 🎉
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Required Documents</h2>

          <div className="max-w-4xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>For All Grades:</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-2 list-decimal list-inside">
                  <li>Birth Certificate (original + 2 photocopies)</li>
                  <li>Aadhar Card of student (photocopy)</li>
                  <li>Recent Passport Photos - 4 nos. of student</li>
                  <li>Blood Group Certificate (from registered medical practitioner)</li>
                  <li>Parent/Guardian ID Proof (Aadhar/Passport/Driving License - photocopy)</li>
                  <li>Address Proof (Ration card/Electricity bill/Aadhar - photocopy)</li>
                  <li>Community Certificate (if applicable, for fee concession)</li>
                </ol>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>For Grades I and Above:</CardTitle>
              </CardHeader>
              <CardContent>
                <ol start={8} className="space-y-2 list-decimal list-inside">
                  <li>Previous Grade Report Card/Mark Sheet (original + 2 photocopies)</li>
                </ol>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>For Transfer Students:</CardTitle>
              </CardHeader>
              <CardContent>
                <ol start={9} className="space-y-2 list-decimal list-inside">
                  <li>Transfer Certificate from previous school (original)</li>
                  <li>Conduct Certificate from previous school</li>
                </ol>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>For Grade XI Admissions:</CardTitle>
              </CardHeader>
              <CardContent>
                <ol start={11} className="space-y-2 list-decimal list-inside">
                  <li>Grade X Board Exam Mark Sheet (original + 2 photocopies)</li>
                  <li>Grade X Transfer Certificate (original)</li>
                </ol>
              </CardContent>
            </Card>

            <p className="text-center text-sm text-gray-600 mt-6">
              <strong>Important:</strong> Keep all original documents ready. Photocopies will be attested and originals returned.
            </p>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Important Dates 2026-2027</h2>

          <div className="max-w-3xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold">Admissions Open</span>
                    <span className="text-primary">January 15, 2026</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold">Early Bird Benefit Deadline</span>
                    <span className="text-accent-red">March 31, 2026</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold">Grade XI Admissions Final Date</span>
                    <span className="text-primary">May 31, 2026</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold">New Student Orientation</span>
                    <span className="text-primary">June 1-7, 2026</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Academic Year Begins</span>
                    <span className="text-accent-teal">June 10, 2026</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6">Ready to Apply?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-600">
            Start your application now or explore our fee structure
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="primary">
              <Link href="/admissions/apply">Start Application →</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/admissions/fees">View Fee Structure →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
