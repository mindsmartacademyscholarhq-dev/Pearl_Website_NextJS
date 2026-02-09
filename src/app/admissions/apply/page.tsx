import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { SCHOOL_INFO } from '@/lib/constants';

export default function AdmissionApplyPage() {
  return (
    <>
      <div className="container mx-auto px-4">
        <Breadcrumb items={[
          { label: 'Admissions', href: '/admissions' },
          { label: 'Apply Now' }
        ]} />
      </div>

      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              Apply for Admission
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-4">
              Academic Year 2026-2027 | Pre-KG to Grade XI
            </p>
            <p className="text-lg text-accent-teal font-semibold">
              Application Deadline: March 31, 2026 for Early Bird Benefits
            </p>
          </div>
        </div>
      </section>

      {/* Application Options */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Choose Your Application Method</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Online Application */}
            <Card className="border-primary border-2 hover:shadow-xl transition-all">
              <CardHeader className="text-center">
                <div className="text-5xl mb-4">💻</div>
                <CardTitle className="text-2xl text-primary">Online Application</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3 text-lg">Why Choose Online?</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-accent-teal">✓</span>
                      <span>Fill form from anywhere, anytime</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent-teal">✓</span>
                      <span>Upload scanned documents directly</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent-teal">✓</span>
                      <span>Instant confirmation via email</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent-teal">✓</span>
                      <span>Track application status online</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent-teal">✓</span>
                      <span>Pay application fee online (UPI/Cards)</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-primary/5 p-4 rounded-lg">
                  <h5 className="font-semibold mb-2">What You'll Need:</h5>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li>Student and parent details</li>
                    <li>Scanned documents (PDF/JPG)</li>
                    <li>Recent passport photo (digital)</li>
                    <li>Payment method (UPI/Net Banking/Cards)</li>
                  </ul>
                </div>

                <Button asChild variant="primary" size="lg" className="w-full">
                  <Link href="/contact">Start Online Application →</Link>
                </Button>
                <p className="text-xs text-center text-gray-600">
                  Redirects to contact form. Full application form coming soon.
                </p>
              </CardContent>
            </Card>

            {/* Offline Application */}
            <Card className="border-accent-teal border-2 hover:shadow-xl transition-all">
              <CardHeader className="text-center">
                <div className="text-5xl mb-4">📄</div>
                <CardTitle className="text-2xl text-accent-teal">Offline Application</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3 text-lg">Prefer Paper Forms?</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">✓</span>
                      <span>Collect form from school office</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">✓</span>
                      <span>Fill at your convenience</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">✓</span>
                      <span>Submit with original documents</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">✓</span>
                      <span>Pay by cash/DD at school</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">✓</span>
                      <span>Get instant acknowledgment slip</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-accent-teal/5 p-4 rounded-lg">
                  <h5 className="font-semibold mb-2">Visit School Office:</h5>
                  <p className="text-sm mb-2">{SCHOOL_INFO.address}</p>
                  <p className="text-sm">
                    <strong>Office Hours:</strong> Mon-Sat, 8 AM - 5 PM
                  </p>
                  <p className="text-sm mt-2">
                    <strong>Call ahead:</strong> {SCHOOL_INFO.phone.admissions}
                  </p>
                </div>

                <div className="space-y-3">
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <a href="tel:+919489601444">Call to Schedule Visit</a>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <Link href="/contact#tour">Book Campus Tour</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Before You Apply */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Before You Apply</h2>

          <div className="max-w-4xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📋</span>
                  Review Admission Process
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Understand the complete 4-step admission process, assessment criteria, and timeline.</p>
                <Button asChild variant="outline">
                  <Link href="/admissions/process">View Process →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">💰</span>
                  Check Fee Structure
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Review transparent fee structure, payment schedule, and available scholarships/concessions.</p>
                <Button asChild variant="outline">
                  <Link href="/admissions/fees">View Fees →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📄</span>
                  Prepare Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3">Keep these documents ready for application:</p>
                <ul className="grid md:grid-cols-2 gap-2 text-sm list-disc list-inside mb-4">
                  <li>Birth Certificate</li>
                  <li>Aadhar Card</li>
                  <li>Recent Photos (4 nos)</li>
                  <li>Blood Group Certificate</li>
                  <li>Parent ID Proof</li>
                  <li>Address Proof</li>
                  <li>Previous Report Card</li>
                  <li>Transfer Certificate (if applicable)</li>
                </ul>
                <Button asChild variant="outline">
                  <Link href="/admissions/process#documents">Full Document List →</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Application Fee */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="border-primary border-2">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Application Fee</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">₹500</div>
                <p className="text-gray-600 mb-4">(Non-refundable)</p>
                <div className="bg-gray-light p-4 rounded-lg">
                  <p className="text-sm mb-2"><strong>Payment Methods:</strong></p>
                  <p className="text-sm">Online: UPI, Net Banking, Credit/Debit Cards</p>
                  <p className="text-sm">Offline: Cash or Demand Draft</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Help & Support */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="mb-8">Need Help with Application?</h2>
            <p className="text-xl mb-8 text-gray-600">
              Our admissions team is ready to assist you
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl mb-3">📞</div>
                  <p className="font-semibold mb-2">Call Us</p>
                  <p className="text-primary font-bold">{SCHOOL_INFO.phone.admissions}</p>
                  <p className="text-sm text-gray-600 mt-1">Mon-Sat, 8 AM - 5 PM</p>
                  <Button asChild variant="outline" size="sm" className="mt-3 w-full">
                    <a href={`tel:${SCHOOL_INFO.phone.admissions}`}>Call Now</a>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl mb-3">✉️</div>
                  <p className="font-semibold mb-2">Email Us</p>
                  <p className="text-primary font-bold text-sm break-all">{SCHOOL_INFO.email}</p>
                  <p className="text-sm text-gray-600 mt-1">24-48 hour response</p>
                  <Button asChild variant="outline" size="sm" className="mt-3 w-full">
                    <a href={`mailto:${SCHOOL_INFO.email}`}>Send Email</a>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl mb-3">🏫</div>
                  <p className="font-semibold mb-2">Visit Campus</p>
                  <p className="text-sm text-gray-600 mb-3">Schedule a personalized tour</p>
                  <Button asChild variant="outline" size="sm" className="mt-3 w-full">
                    <Link href="/contact#tour">Book Tour</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-white">Ready to Begin?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Take the first step towards your child's bright future at Pearl School
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/contact">Start Application →</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/admissions">Back to Admissions</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
