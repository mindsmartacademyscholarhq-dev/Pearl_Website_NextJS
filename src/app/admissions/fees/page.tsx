import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { SCHOOL_INFO } from '@/lib/constants';

export default function AdmissionFeesPage() {
  return (
    <>
      <div className="container mx-auto px-4">
        <Breadcrumb items={[
          { label: 'Admissions', href: '/admissions' },
          { label: 'Fee Structure' }
        ]} />
      </div>

      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              Fee Structure 2026-2027
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Transparent Pricing with No Hidden Costs
            </p>
          </div>
        </div>
      </section>

      {/* Contact for Detailed Fees */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8 border-primary border-2">
              <CardContent className="pt-6 text-center">
                <p className="text-lg mb-4">
                  For detailed and current fee structure, please contact school office.
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <p className="font-semibold">Admissions:</p>
                    <p className="text-primary">{SCHOOL_INFO.phone.admissions}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Accounts:</p>
                    <p className="text-primary">{SCHOOL_INFO.phone.accounts}</p>
                  </div>
                  <div>
                    <p className="font-semibold">Visit:</p>
                    <p className="text-primary">Mon-Sat, 8 AM - 5 PM</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fee Components */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Fee Components</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">💵</span>
                  One-Time Fees
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Application Fee</h4>
                    <p className="text-sm text-gray-600">₹500 (Non-refundable)</p>
                    <p className="text-sm text-gray-600 mt-1">Payable at time of application submission</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Admission Fee</h4>
                    <p className="text-sm text-gray-600">Varies by grade</p>
                    <p className="text-sm text-gray-600 mt-1">One-time payment upon admission confirmation</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Caution Deposit</h4>
                    <p className="text-sm text-gray-600">Refundable</p>
                    <p className="text-sm text-gray-600 mt-1">Returned after completion of studies</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📅</span>
                  Annual Fees
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-2">Tuition Fee</h4>
                    <p className="text-sm text-gray-600">Grade-wise structure</p>
                    <p className="text-sm text-gray-600 mt-1">Payable in 3 installments (June, October, January)</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-2">Development Fee</h4>
                    <p className="text-sm text-gray-600">Infrastructure and facility upgrades</p>
                    <p className="text-sm text-gray-600 mt-1">Annual charge</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-2">Exam Fee</h4>
                    <p className="text-sm text-gray-600">Internal assessments and board exams</p>
                    <p className="text-sm text-gray-600 mt-1">Covers all examination costs</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-2">Activity Fee</h4>
                    <p className="text-sm text-gray-600">Sports, cultural events, field trips</p>
                    <p className="text-sm text-gray-600 mt-1">Includes all co-curricular activities</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🚌</span>
                  Optional Fees
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Transportation Fee</h4>
                    <p className="text-sm text-gray-600">Route-wise pricing</p>
                    <p className="text-sm text-gray-600 mt-1">GPS-tracked buses with attendants</p>
                    <Button asChild variant="outline" size="sm" className="mt-2">
                      <Link href="/infrastructure/transport">View Routes →</Link>
                    </Button>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Lunch/Snacks</h4>
                    <p className="text-sm text-gray-600">Optional cafeteria service</p>
                    <p className="text-sm text-gray-600 mt-1">Nutritious meals at affordable rates</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">📚</span>
                  Additional Costs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-2">Uniform</h4>
                    <p className="text-sm text-gray-600">Available at school-approved vendors</p>
                    <p className="text-sm text-gray-600 mt-1">Details provided upon admission</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-2">Books & Materials</h4>
                    <p className="text-sm text-gray-600">Textbooks and notebooks</p>
                    <p className="text-sm text-gray-600 mt-1">Book list provided at start of year</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Payment Methods</h2>

          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-4xl mb-3">💳</div>
                    <h4 className="font-semibold mb-2">Online Payment</h4>
                    <p className="text-sm text-gray-600">UPI, Net Banking, Credit/Debit Cards</p>
                  </div>
                  <div>
                    <div className="text-4xl mb-3">💵</div>
                    <h4 className="font-semibold mb-2">Cash/DD</h4>
                    <p className="text-sm text-gray-600">At school accounts office</p>
                  </div>
                  <div>
                    <div className="text-4xl mb-3">🏦</div>
                    <h4 className="font-semibold mb-2">Bank Transfer</h4>
                    <p className="text-sm text-gray-600">Direct deposit to school account</p>
                  </div>
                </div>
                <p className="text-center mt-6 text-sm text-gray-600">
                  Official receipt provided for all payments
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Concessions & Scholarships */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Concessions & Scholarships</h2>

          <div className="max-w-4xl mx-auto">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-center text-2xl">Financial Assistance Available</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="text-accent-teal text-2xl">✓</span>
                      <div>
                        <h4 className="font-semibold mb-1">Sibling Discount</h4>
                        <p className="text-sm text-gray-600">10% fee concession for second child onwards</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-accent-teal text-2xl">✓</span>
                      <div>
                        <h4 className="font-semibold mb-1">Merit Scholarship</h4>
                        <p className="text-sm text-gray-600">For Grade IX & XI toppers based on Grade VIII & X results</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="text-accent-teal text-2xl">✓</span>
                      <div>
                        <h4 className="font-semibold mb-1">Financial Assistance</h4>
                        <p className="text-sm text-gray-600">For economically weaker students (limited, on merit basis)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-accent-teal text-2xl">✓</span>
                      <div>
                        <h4 className="font-semibold mb-1">Early Bird Discount</h4>
                        <p className="text-sm text-gray-600">Special benefit for applications before March 31, 2026</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary border-2">
              <CardContent className="pt-6">
                <p className="text-center mb-4">
                  <strong>How to Apply for Concession:</strong>
                </p>
                <ol className="space-y-2 list-decimal list-inside max-w-2xl mx-auto">
                  <li>Mention concession requirement in application form</li>
                  <li>Submit relevant proof documents (income certificate, previous marks, etc.)</li>
                  <li>Concession committee will review and decide</li>
                  <li>Decision communicated within 7 days of application</li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fee Payment Schedule */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Fee Payment Schedule</h2>

          <div className="max-w-3xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b pb-3">
                    <div>
                      <p className="font-semibold">First Installment</p>
                      <p className="text-sm text-gray-600">Admission + Term 1 Fees</p>
                    </div>
                    <span className="text-primary font-bold">June 2026</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-3">
                    <div>
                      <p className="font-semibold">Second Installment</p>
                      <p className="text-sm text-gray-600">Term 2 Fees</p>
                    </div>
                    <span className="text-primary font-bold">October 2026</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold">Third Installment</p>
                      <p className="text-sm text-gray-600">Term 3 Fees</p>
                    </div>
                    <span className="text-primary font-bold">January 2027</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 text-center mt-6">
                  <strong>Note:</strong> Annual fees can also be paid in full at the start of the year with additional discount
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Frequently Asked Questions</h2>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                q: 'Is there any admission fee refund if we cancel?',
                a: 'Application fee (₹500) is non-refundable. Admission fee can be refunded if cancellation is done before the academic year starts, as per school policy.'
              },
              {
                q: 'Can I pay fees monthly instead of termly?',
                a: 'Currently, we accept fees in 3 installments (termly). Monthly payment option is not available.'
              },
              {
                q: 'What happens if I miss the fee payment deadline?',
                a: 'Late fee charges apply after due date. Students may not be allowed to attend classes until fees are cleared.'
              },
              {
                q: 'Are there any hidden charges?',
                a: 'No hidden charges. All fees are clearly communicated upfront. Only exception is exam fees for special examinations (Olympiad, etc.) which are optional.'
              },
              {
                q: 'Do you provide fee receipts?',
                a: 'Yes, official receipts are provided for all payments immediately upon payment.'
              }
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6">Ready to Proceed?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-600">
            Have more questions? Contact our accounts department or proceed with application
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="primary">
              <Link href="/admissions/apply">Apply Now →</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Accounts →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
