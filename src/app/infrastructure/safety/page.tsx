import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

export default function SafetyPage() {
  return (
    <>
      <div className="container mx-auto px-4">
        <Breadcrumb items={[
          { label: 'Infrastructure', href: '/infrastructure' },
          { label: 'Safety & Security' }
        ]} />
      </div>

      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              Your Child's Safety is Our Priority
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Comprehensive Security, Safety Measures, and Health Protocols
            </p>
          </div>
        </div>
      </section>

      {/* Safety Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="mb-6">Multi-Layered Security System</h2>
            <p className="text-xl text-gray-600">
              We employ a comprehensive safety and security framework to ensure every child feels safe, protected, and cared for throughout their time at Pearl School.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl mb-3">📹</div>
                <p className="font-bold text-2xl text-primary mb-2">20+</p>
                <p className="text-gray-600">CCTV Cameras</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl mb-3">👮</div>
                <p className="font-bold text-2xl text-accent-teal mb-2">24/7</p>
                <p className="text-gray-600">Security Personnel</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl mb-3">🔒</div>
                <p className="font-bold text-2xl text-primary mb-2">100%</p>
                <p className="text-gray-600">Safe Campus</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CCTV Surveillance */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">CCTV Surveillance System</h2>

          <div className="max-w-5xl mx-auto">
            <Card className="border-primary border-2 mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <span className="text-3xl">📹</span>
                  Complete Campus Coverage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-lg">
                  <strong>20+ High-Definition Cameras</strong> strategically placed across the entire campus with 24/7 monitoring and recording.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Coverage Areas:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>All classrooms and corridors</li>
                      <li>Staircases and common areas</li>
                      <li>Entry and exit points</li>
                      <li>Playground and sports facilities</li>
                      <li>Parking areas</li>
                      <li>Canteen and auditorium</li>
                      <li>Boundary walls and perimeter</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-3">Features:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>24/7 recording and monitoring</li>
                      <li>High-definition video quality</li>
                      <li>Night vision capability</li>
                      <li>30-day footage storage</li>
                      <li>Central monitoring room</li>
                      <li>Quick incident review</li>
                      <li>Regular system maintenance</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-primary/5 p-6 rounded-lg">
              <p className="text-center font-semibold mb-2">Privacy Policy:</p>
              <p className="text-center text-sm text-gray-600">
                CCTV footage is used strictly for security purposes and is accessible only to authorized personnel. Student privacy is always maintained.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security Personnel */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Security Personnel & Access Control</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">👮</span>
                  Trained Security Guards
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3"><strong>Professional security team on duty 24/7</strong></p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Background-verified security personnel</li>
                  <li>Round-the-clock monitoring at main gate</li>
                  <li>Regular patrolling of campus</li>
                  <li>Emergency response trained</li>
                  <li>Coordination with local police</li>
                  <li>Incident reporting and logging</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🚪</span>
                  Visitor Management System
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3"><strong>Strict access control protocols</strong></p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>All visitors must register at main gate</li>
                  <li>ID proof required for entry</li>
                  <li>Visitor badges issued</li>
                  <li>Entry and exit times logged</li>
                  <li>Authorized personnel only beyond reception</li>
                  <li>Parent pick-up verification system</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🪪</span>
                  Student ID Card System
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 list-disc list-inside">
                  <li>All students issued photo ID cards</li>
                  <li>Must be worn at all times on campus</li>
                  <li>Required for bus boarding</li>
                  <li>Used for attendance tracking</li>
                  <li>Helps identify unauthorized persons</li>
                  <li>Lost cards reported immediately</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🧱</span>
                  Physical Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Boundary wall around entire campus</li>
                  <li>Controlled entry/exit points</li>
                  <li>Main gate with barrier system</li>
                  <li>Well-lit campus at night</li>
                  <li>Secure storage for student belongings</li>
                  <li>Regular security audits</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fire Safety & Emergency */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Fire Safety & Emergency Preparedness</h2>

          <div className="max-w-5xl mx-auto space-y-6">
            <Card className="border-accent-red border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <span className="text-3xl">🔥</span>
                  Fire Safety Measures
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-accent-red mb-3">Equipment & Systems:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Fire extinguishers on every floor</li>
                      <li>Fire alarms in all buildings</li>
                      <li>Emergency exit signs and markings</li>
                      <li>Sand buckets at strategic locations</li>
                      <li>Fire hydrants on campus</li>
                      <li>Regular equipment inspection</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-red mb-3">Drills & Training:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Monthly fire drill practice</li>
                      <li>Evacuation procedures taught to all</li>
                      <li>Assembly points clearly marked</li>
                      <li>Staff trained in fire safety</li>
                      <li>Mock emergency drills</li>
                      <li>Student awareness programs</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">🚨</span>
                    Emergency Response
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Emergency contact numbers displayed</li>
                    <li>Dedicated emergency response team</li>
                    <li>Direct line to local police and fire station</li>
                    <li>Parent emergency contact database</li>
                    <li>Ambulance on-call arrangement</li>
                    <li>Crisis management protocols</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">🩹</span>
                    First Aid Readiness
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>First aid kits on every floor</li>
                    <li>Staff trained in basic first aid</li>
                    <li>Medical room with nursing staff</li>
                    <li>Emergency medicines available</li>
                    <li>Incident reporting system</li>
                    <li>Parent notification protocol</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Health & Hygiene */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Health & Hygiene</h2>

          <div className="max-w-5xl mx-auto space-y-6">
            <Card className="border-accent-teal border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <span className="text-3xl">🧼</span>
                  Cleanliness & Sanitation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-3">Daily Cleaning:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>All classrooms cleaned daily</li>
                      <li>Toilets sanitized multiple times daily</li>
                      <li>Common areas mopped regularly</li>
                      <li>Desks and furniture wiped down</li>
                      <li>Waste bins emptied daily</li>
                      <li>Deep cleaning during holidays</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-3">Hygiene Facilities:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Clean drinking water (RO filtered)</li>
                      <li>Separate toilets for boys and girls</li>
                      <li>Hand wash stations with soap</li>
                      <li>Sanitizer dispensers</li>
                      <li>Proper drainage system</li>
                      <li>Adequate ventilation</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">🏥</span>
                    Medical Facilities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Qualified nursing staff on campus</li>
                    <li>Well-equipped medical room</li>
                    <li>Emergency medicines stocked</li>
                    <li>Rest beds for unwell students</li>
                    <li>Regular health check-ups</li>
                    <li>Tie-up with nearby hospital</li>
                    <li>Immunization camps organized</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">🦠</span>
                    Pest & Disease Control
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Regular pest control measures</li>
                    <li>Mosquito breeding prevention</li>
                    <li>Fumigation during holidays</li>
                    <li>Waste segregation system</li>
                    <li>Proper garbage disposal</li>
                    <li>Awareness programs on hygiene</li>
                    <li>Illness monitoring and reporting</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Child Safety Policies */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Child Safety Policies</h2>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                title: 'Anti-Bullying Policy',
                desc: 'Zero tolerance for bullying. Immediate action taken on any complaints with counseling and corrective measures.'
              },
              {
                title: 'Child Protection Policy',
                desc: 'All staff undergo background verification. POCSO awareness training conducted regularly for staff.'
              },
              {
                title: 'Supervised Movement',
                desc: 'Students are supervised at all times. Teacher escorts for younger children during breaks and transitions.'
              },
              {
                title: 'Safe Drop & Pick-up',
                desc: 'Parents/guardians verified during pick-up. Only authorized persons allowed to collect children.'
              },
              {
                title: 'Incident Reporting',
                desc: 'All incidents logged and reported to parents immediately. Follow-up actions documented and tracked.'
              },
              {
                title: 'Student Well-being',
                desc: 'Counselor available for student support. Regular wellness check-ins and emotional support programs.'
              }
            ].map((policy, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl text-primary">✓</span>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">{policy.title}</h4>
                      <p className="text-gray-600">{policy.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Communication */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center mb-8">Parent Communication & Transparency</h2>
            <Card className="border-primary border-2">
              <CardContent className="pt-6">
                <p className="text-lg mb-6 text-center">
                  We believe in complete transparency with parents regarding campus safety and student well-being.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { icon: '📱', text: 'SMS alerts for student attendance' },
                    { icon: '🚌', text: 'Real-time bus tracking via GPS' },
                    { icon: '🏥', text: 'Immediate notification of any illness/injury' },
                    { icon: '📞', text: 'Emergency contact system 24/7' },
                    { icon: '👪', text: 'Regular parent-teacher meetings' },
                    { icon: '📧', text: 'Email updates on important matters' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3 bg-gray-light p-3 rounded-lg">
                      <span className="text-2xl">{item.icon}</span>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-white">See Our Safety Measures in Person</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Schedule a campus visit to experience our comprehensive safety and security systems firsthand
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/contact#tour">Schedule Campus Tour</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/infrastructure">Back to Infrastructure →</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
