import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export default function AchievementsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              22+ Years of Excellence
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Academic Excellence, Sports Championships, Cultural Achievements
            </p>
          </div>
        </div>
      </section>

      {/* Board Exam Legacy */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="border-primary border-4">
              <CardContent className="pt-8 pb-8">
                <div className="text-6xl font-bold text-primary mb-4">100%</div>
                <div className="text-2xl font-semibold mb-2">Pass Rate for 22+ Consecutive Years</div>
                <div className="text-lg text-gray-600">2004 - 2026: Unbroken Tradition</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '60%+', label: 'Score 450+ in Grade X' },
              { value: '20-30', label: 'District Ranks/Year' },
              { value: '90%+', label: 'Join Top Colleges' },
              { value: 'Multiple', label: 'State Ranks' },
            ].map((stat, index) => (
              <div key={index}>
                <p className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Results Summary */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">2024-25 Board Results</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-primary">
              <CardHeader>
                <CardTitle className="text-primary">Grade X</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li><strong>Pass Rate:</strong> 100%</li>
                  <li><strong>Students:</strong> 185</li>
                  <li><strong>Above 450/500:</strong> 120 (65%)</li>
                  <li><strong>District Ranks:</strong> 18 students</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-accent-teal">
              <CardHeader>
                <CardTitle className="text-accent-teal">Grade XII</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li><strong>Pass Rate:</strong> 100%</li>
                  <li><strong>Students:</strong> 142</li>
                  <li><strong>Above 1000/1200:</strong> 75 (53%)</li>
                  <li><strong>State Rank:</strong> Rank 78</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Competitive Exams */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">Competitive Exam Success (2024)</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>🏥</span> NEET (Medical)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p><strong>8 students</strong> qualified | Top: 645/720</p>
                <p className="text-sm text-gray-600">3 in Government Medical Colleges</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>⚙️</span> JEE (Engineering)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p><strong>25 students</strong> qualified | Top: 92 percentile</p>
                <p className="text-sm text-gray-600">2 in NIT/IIT</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Explore More */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-center mb-8">Explore All Achievements</h2>
          <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow border-l-4 border-accent-teal">
              <CardHeader>
                <div className="text-4xl mb-2">🏆</div>
                <CardTitle>Sports</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">District & state championships in athletics, cricket, football, and more</p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/achievements/sports">View Sports →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-primary">
              <CardHeader>
                <div className="text-4xl mb-2">🎭</div>
                <CardTitle>Cultural</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Science exhibitions, arts, debates, quiz competitions & more</p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/achievements/cultural">View Cultural →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-accent-teal">
              <CardHeader>
                <div className="text-4xl mb-2">🎓</div>
                <CardTitle>Alumni</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Success stories from our graduates in medicine, engineering & more</p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/achievements/alumni">View Alumni →</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Join the Legacy</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Be part of Pearl School's 22+ year tradition of 100% success
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/admissions/apply">Apply Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href="/contact/visit">Visit Campus</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
