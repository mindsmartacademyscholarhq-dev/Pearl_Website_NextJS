import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { SCHOOL_INFO } from '@/lib/constants';

export default function TransportPage() {
  return (
    <>
      <div className="container mx-auto px-4">
        <Breadcrumb items={[
          { label: 'Infrastructure', href: '/infrastructure' },
          { label: 'Transportation' }
        ]} />
      </div>

      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              Safe & Reliable Transportation
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              GPS-Tracked Buses with Trained Drivers & Attendants
            </p>
          </div>
        </div>
      </section>

      {/* Transportation Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="mb-6">Comprehensive Bus Service</h2>
            <p className="text-xl text-gray-600">
              Our transportation system ensures safe, comfortable, and reliable travel for students from various locations to school and back home.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl mb-3">🚌</div>
                <p className="font-bold text-2xl text-primary mb-2">10+</p>
                <p className="text-gray-600">GPS-Tracked Buses</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl mb-3">📍</div>
                <p className="font-bold text-2xl text-accent-teal mb-2">25+</p>
                <p className="text-gray-600">Routes Covered</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-4xl mb-3">👨‍✈️</div>
                <p className="font-bold text-2xl text-primary mb-2">100%</p>
                <p className="text-gray-600">Trained Staff</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fleet & Features */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Our Bus Fleet & Features</h2>

          <div className="max-w-5xl mx-auto space-y-6">
            <Card className="border-primary border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <span className="text-3xl">🚌</span>
                  Modern Bus Fleet
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-lg">
                  <strong>10+ Well-Maintained Buses</strong> with comfortable seating and safety features
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Bus Specifications:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Comfortable padded seats</li>
                      <li>Adequate ventilation and windows</li>
                      <li>Emergency exits clearly marked</li>
                      <li>First aid kit on every bus</li>
                      <li>Fire extinguisher installed</li>
                      <li>Clean and well-maintained interiors</li>
                      <li>Proper lighting</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-3">Safety Features:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>GPS tracking system installed</li>
                      <li>Speed governors fitted</li>
                      <li>Emergency panic button</li>
                      <li>CCTV cameras inside buses</li>
                      <li>Seat belts for all students</li>
                      <li>Regular safety inspections</li>
                      <li>Valid permits and insurance</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">🔧</span>
                    Regular Maintenance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Daily vehicle checks before service</li>
                    <li>Weekly comprehensive inspection</li>
                    <li>Regular servicing at authorized centers</li>
                    <li>Immediate repair of any issues</li>
                    <li>Pollution Under Control (PUC) certification</li>
                    <li>Fitness certificate renewal</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">🧼</span>
                    Cleanliness & Hygiene
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Daily cleaning of all buses</li>
                    <li>Sanitization of seats and handles</li>
                    <li>Waste bins provided</li>
                    <li>Students taught to keep buses clean</li>
                    <li>Deep cleaning during holidays</li>
                    <li>Pest control as needed</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* GPS Tracking System */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">GPS Tracking for Parents</h2>

          <div className="max-w-5xl mx-auto">
            <Card className="border-accent-teal border-2 mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <span className="text-3xl">📍</span>
                  Real-Time Bus Tracking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-lg">
                  All our buses are equipped with GPS tracking systems that allow parents to monitor their child's journey in real-time.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-3">Parent Benefits:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Track bus location in real-time via mobile app</li>
                      <li>Get estimated arrival time at your stop</li>
                      <li>Receive alerts when bus reaches your area</li>
                      <li>Know when child boards/exits the bus</li>
                      <li>View complete journey route</li>
                      <li>Historical route tracking available</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary mb-3">School Monitoring:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Central control room monitors all buses</li>
                      <li>Speed monitoring and alerts</li>
                      <li>Route deviation detection</li>
                      <li>Emergency response coordination</li>
                      <li>Driver behavior monitoring</li>
                      <li>On-time performance tracking</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 bg-accent-teal/5 p-4 rounded-lg">
                  <p className="text-center font-semibold mb-2">Parent Tracking App - Coming Soon</p>
                  <p className="text-center text-sm text-gray-600">
                    Our mobile app for live bus tracking is currently under development. Stay tuned for updates!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Drivers & Attendants */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Trained Drivers & Bus Attendants</h2>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">👨‍✈️</span>
                  Experienced Drivers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3"><strong>Qualified & Licensed Drivers</strong></p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Valid heavy vehicle driving license</li>
                  <li>Minimum 5 years driving experience</li>
                  <li>Background verification completed</li>
                  <li>Regular training on child safety</li>
                  <li>First aid training provided</li>
                  <li>Courteous and responsible behavior</li>
                  <li>Strict adherence to traffic rules</li>
                  <li>No history of accidents or violations</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">👩‍🏫</span>
                  Bus Attendants
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-3"><strong>Dedicated Female Attendants</strong></p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Female attendants for all buses</li>
                  <li>Trained in child care and safety</li>
                  <li>Background verified staff</li>
                  <li>Ensure all children are seated safely</li>
                  <li>Assist younger children in boarding/exiting</li>
                  <li>Maintain discipline during journey</li>
                  <li>Emergency contact with school office</li>
                  <li>Student roll call at each stop</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-3xl mx-auto mt-6">
            <Card className="border-primary border-2">
              <CardContent className="pt-6">
                <h4 className="font-semibold text-center text-lg mb-3">Safety Training Program</h4>
                <p className="text-center text-sm text-gray-600 mb-3">
                  All drivers and attendants undergo regular safety training including:
                </p>
                <div className="grid md:grid-cols-2 gap-2 text-sm">
                  <ul className="list-disc list-inside space-y-1">
                    <li>Child psychology and behavior management</li>
                    <li>Emergency response procedures</li>
                    <li>First aid and CPR certification</li>
                  </ul>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Fire safety and evacuation drills</li>
                    <li>Safe driving practices</li>
                    <li>Parent communication protocols</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Routes & Coverage */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Routes & Coverage Area</h2>

          <div className="max-w-5xl mx-auto">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <span className="text-3xl">🗺️</span>
                  Extensive Route Network
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-6 text-lg">
                  Our buses cover <strong>25+ routes</strong> across Nagercoil and surrounding areas, making it convenient for students from various locations.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Major Areas Covered:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Nagercoil Town (all major areas)</li>
                      <li>Asaripallam</li>
                      <li>Thuckalay</li>
                      <li>Marthandam</li>
                      <li>Kulasekharam</li>
                      <li>Padmanabhapuram</li>
                      <li>Colachel</li>
                      <li>Kanyakumari</li>
                      <li>Boothapandy</li>
                      <li>Thirparappu</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-teal mb-3">Route Features:</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Optimized routes for shortest travel time</li>
                      <li>Multiple pickup/drop points per route</li>
                      <li>Morning pick-up and afternoon drop service</li>
                      <li>Punctual timing maintained</li>
                      <li>Route changes communicated in advance</li>
                      <li>New routes added based on demand</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">⏰</span>
                    Timings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li>
                      <p className="font-semibold text-primary">Morning Service:</p>
                      <p className="text-sm text-gray-600">Buses start between 6:30 AM - 7:30 AM depending on route</p>
                    </li>
                    <li>
                      <p className="font-semibold text-accent-teal">Afternoon Service:</p>
                      <p className="text-sm text-gray-600">Drop service starts at 3:45 PM (school closing time)</p>
                    </li>
                    <li>
                      <p className="text-sm italic">Exact pick-up time communicated individually to each family based on location</p>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">📞</span>
                    Route Inquiry
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-3">To check if bus service is available from your location:</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-primary">📞</span>
                      <div>
                        <p className="font-semibold text-sm">Call Transport Office:</p>
                        <p className="text-primary font-bold">{SCHOOL_INFO.phone.office}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-primary">✉️</span>
                      <div>
                        <p className="font-semibold text-sm">Email:</p>
                        <p className="text-primary text-sm break-all">{SCHOOL_INFO.email}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Rules & Protocols */}
      <section className="py-20 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-12">Safety Rules & Protocols</h2>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                title: 'Seat Belt Compliance',
                desc: 'All students must wear seat belts throughout the journey. Bus attendant ensures compliance.'
              },
              {
                title: 'Supervised Boarding/Exit',
                desc: 'Students board and exit only under attendant supervision. Parents/guardians must be present at stops.'
              },
              {
                title: 'Discipline on Bus',
                desc: 'Students must remain seated, speak softly, and follow attendant instructions at all times.'
              },
              {
                title: 'Emergency Procedures',
                desc: 'Regular emergency drill practice. Students know evacuation procedures and emergency contact numbers.'
              },
              {
                title: 'Attendance Tracking',
                desc: 'Roll call at every stop. Absent students immediately reported to school office and parents.'
              },
              {
                title: 'Communication Protocol',
                desc: 'Delays or route changes communicated to parents immediately via SMS/call.'
              }
            ].map((rule, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl text-primary">✓</span>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">{rule.title}</h4>
                      <p className="text-gray-600">{rule.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Transportation Fees */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center mb-8">Transportation Fees</h2>
            <Card className="border-primary border-2">
              <CardContent className="pt-6">
                <p className="text-center text-lg mb-6">
                  Transportation fees vary based on distance from school. Route-wise pricing available.
                </p>
                <div className="bg-gray-light p-6 rounded-lg">
                  <h4 className="font-semibold text-center mb-4">Fee Structure:</h4>
                  <ul className="space-y-2 list-disc list-inside max-w-2xl mx-auto">
                    <li>Fees charged quarterly along with tuition fees</li>
                    <li>Distance-based pricing (5km, 10km, 15km, 20km+ ranges)</li>
                    <li>No hidden charges - GPS tracking included</li>
                    <li>Sibling discount of 10% on transport fees</li>
                    <li>One-way service option available at reduced rate</li>
                  </ul>
                </div>
                <div className="mt-6 text-center">
                  <Button asChild variant="outline">
                    <Link href="/admissions/fees">View Complete Fee Structure →</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-white">Check Bus Service Availability</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us to check if bus service is available from your location
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/contact">Contact Transport Office</Link>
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
