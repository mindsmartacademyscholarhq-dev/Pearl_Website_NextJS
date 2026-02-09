'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // Log error to error reporting service
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-light px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-4xl font-bold text-gray-dark mb-4">
            Oops! Something went wrong
          </h1>
          <p className="text-gray-600 mb-2">
            We're sorry, but something unexpected happened. Our team has been notified.
          </p>
          {error.digest && (
            <p className="text-sm text-gray-500 mt-4">
              Error ID: {error.digest}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={reset}
            variant="primary"
            size="lg"
          >
            Try Again
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
          >
            <Link href="/">Go Home</Link>
          </Button>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          <p>Need help? Contact us at:</p>
          <a href="tel:+91-9489601444" className="text-primary hover:underline">
            +91-9489601444
          </a>
        </div>
      </div>
    </div>
  );
}
