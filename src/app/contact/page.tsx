'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { SCHOOL_INFO } from '@/lib/constants';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^(\+91)?[6-9]\d{9}$/, 'Please enter a valid phone number'),
  interest: z.string().min(1, 'Please select an option'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000, 'Message is too long'),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log('Form submitted:', data);
      setSubmitStatus('success');
      reset();
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
              Let's Connect
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Have questions? We're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '📞', title: 'Admissions', phone: SCHOOL_INFO.phone.admissions, desc: 'Admission queries' },
              { icon: '📞', title: 'School Office', phone: SCHOOL_INFO.phone.office, desc: 'General inquiries' },
              { icon: '📞', title: 'Accounts', phone: SCHOOL_INFO.phone.accounts, desc: 'Fee-related queries' },
              { icon: '📧', title: 'Email', phone: SCHOOL_INFO.email, desc: 'Response within 24hrs' },
            ].map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-bold mb-1">{item.title}</h3>
                  <p className="text-primary font-bold mb-1">{item.phone}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/contact/visit">Visit Our Campus →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-16 bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-center mb-8">Send Us a Message</h2>

            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                <p className="font-semibold">Thank you for your inquiry!</p>
                <p className="text-sm">We will contact you within 24 hours.</p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                <p className="font-semibold">Something went wrong</p>
                <p className="text-sm">Please try again or call us directly.</p>
              </div>
            )}

            <Card>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label="Name"
                      {...register('name')}
                      error={errors.name?.message}
                      placeholder="Your full name"
                      required
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      {...register('email')}
                      error={errors.email?.message}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label="Phone Number"
                      type="tel"
                      {...register('phone')}
                      error={errors.phone?.message}
                      placeholder="+91-XXXXXXXXXX"
                      required
                    />
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        I am interested in <span className="text-accent-red">*</span>
                      </label>
                      <select
                        {...register('interest')}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                          errors.interest ? 'border-accent-red' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Select...</option>
                        <option value="admission">Admission Inquiry</option>
                        <option value="campus-visit">Campus Visit</option>
                        <option value="general">General Information</option>
                        <option value="fee-structure">Fee Structure</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.interest && (
                        <p className="mt-1 text-sm text-accent-red">{errors.interest.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Message <span className="text-accent-red">*</span>
                    </label>
                    <textarea
                      {...register('message')}
                      rows={4}
                      placeholder="Please describe your inquiry..."
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none ${
                        errors.message ? 'border-accent-red' : 'border-gray-300'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-sm text-accent-red">{errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4">Prefer to Visit in Person?</h2>
          <p className="text-gray-600 mb-6">Schedule a campus tour and see our facilities firsthand</p>
          <Button asChild size="lg">
            <Link href="/contact/visit">Plan Your Visit →</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
