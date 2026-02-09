import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pearl Matriculation Higher Secondary School | 22+ Years of 100% Pass Rate",
  description: "Pearl School - 22+ years of consistent 100% board exam pass rate. Quality education with modern infrastructure on 25-acre campus in Therekalputhoor, Tamil Nadu.",
  keywords: ["Pearl School", "Therekalputhoor", "Matriculation School", "Nagercoil", "100% pass rate", "best school Tamil Nadu"],
  authors: [{ name: "Pearl Matriculation Higher Secondary School" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://pearlschool.edu.in",
    siteName: "Pearl Matriculation Higher Secondary School",
    title: "Pearl Matriculation Higher Secondary School | 22+ Years of 100% Pass Rate",
    description: "Pearl School - 22+ years of consistent 100% board exam pass rate. Quality education with modern infrastructure on 25-acre campus in Therekalputhoor, Tamil Nadu.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Pearl School Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pearl Matriculation Higher Secondary School | 22+ Years of 100% Pass Rate",
    description: "Pearl School - 22+ years of consistent 100% board exam pass rate. Quality education with modern infrastructure.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
      >
        <Header />
        <main className="min-h-screen pb-20 lg:pb-0">
          {children}
        </main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
