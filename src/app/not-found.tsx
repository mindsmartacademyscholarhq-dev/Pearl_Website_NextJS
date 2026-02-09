import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-light px-4">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8">
          <Image
            src="/logo.png"
            alt="Pearl School Logo"
            width={80}
            height={80}
            className="w-20 h-20 mx-auto mb-6 object-contain"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAGCAYAAAD68A/GAAAACXBIWXMAAA7DAAAOwwHHb6hkAAABAUlEQVR4nAH2AAn/AAD//wEqar8MKmqqJC5qrjwwa6pFK2esOzFqsSQ6YrANf39/Av8AAAEAM2bMBSpqtBgvaqowMG6vSjB1tFUvcK1LMGytLzVqqhhVf6oG/wD/AQB/SH8OQ2ShJjFqrD4tfLxgLoLAcyx+vWE6ZqRBcUt2NrM3SyXdISwXANYzPTKnR2BSild7aWttl4BidqOOanCcf4lXeW+3Ok510ig0ZuEhKUQA7DAzRdY9R2vDSluJsVdslKtbc5myWm+Sv0xcjNQ3QYndJi9x4CIoSwD0Ly8w7zo9U+FESXrSS1aUzE5coNBOWJXdR0156jc6V+cpLjfnHycgcEJihcv0FKYAAAAASUVORK5CYII="
          />
          <div className="text-8xl font-bold text-primary mb-4">404</div>
          <h1 className="text-4xl font-bold text-gray-dark mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Sorry, we couldn't find the page you're looking for. The page may have been moved or deleted.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button asChild variant="primary" size="lg">
            <Link href="/">Go to Homepage</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h2 className="font-semibold text-gray-dark mb-4">Quick Links</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/about" className="text-primary hover:underline">
              About Us
            </Link>
            <Link href="/academics" className="text-primary hover:underline">
              Academics
            </Link>
            <Link href="/admissions" className="text-primary hover:underline">
              Admissions
            </Link>
            <Link href="/achievements" className="text-primary hover:underline">
              Achievements
            </Link>
            <Link href="/infrastructure" className="text-primary hover:underline">
              Infrastructure
            </Link>
            <Link href="/contact" className="text-primary hover:underline">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
