import React from 'react';
import "./globals.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { ThemeProvider } from "../components/ThemeProvider";
import 'katex/dist/katex.min.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.erenhasankasap.tech'),
  title: {
    default: 'Eren Hasan Kasap | Mathematical Engineering & Software Developer',
    template: '%s | Eren Hasan Kasap',
  },
  description: 'Mathematical Engineering Student & Software Developer — building practical solutions with applied mathematics, optimization algorithms, and modern software engineering.',
  keywords: [
    'Eren Hasan Kasap',
    'Mathematical Engineering',
    'Yıldız Technical University',
    'Software Developer',
    'Frontend Developer',
    'Next.js',
    'React',
    'TypeScript',
    'Optimization Algorithms',
    'Machine Learning',
    'ESTIEM',
  ],
  authors: [{ name: 'Eren Hasan Kasap', url: 'https://www.erenhasankasap.tech' }],
  creator: 'Eren Hasan Kasap',
  openGraph: {
    title: 'Eren Hasan Kasap | Mathematical Engineering & Software Developer',
    description: 'Mathematical Engineering Student & Software Developer — building practical solutions with applied mathematics, optimization algorithms, and modern software engineering.',
    url: 'https://www.erenhasankasap.tech',
    siteName: 'Eren Hasan Kasap Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eren Hasan Kasap | Mathematical Engineering & Software Developer',
    description: 'Building practical solutions with applied mathematics, optimization algorithms, and modern web software.',
    creator: '@erenhasankasap',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navbar />
          <div className="flex-1">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
