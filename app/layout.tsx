import React from 'react';
import "./globals.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { ThemeProvider } from "../components/ThemeProvider";
import 'katex/dist/katex.min.css';
import type { Metadata } from 'next';

const title = 'Eren Hasan Kasap | Applied AI & Mathematical Engineering';
const description = 'Machine learning, large language models, retrieval-augmented generation, data engineering and mathematical optimization projects by Eren Hasan Kasap.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.erenhasankasap.tech'),
  title: {
    default: title,
    template: '%s | Eren Hasan Kasap',
  },
  description,
  keywords: [
    'Eren Hasan Kasap',
    'Mathematical Engineering',
    'Yıldız Technical University',
    'Artificial Intelligence', 'Applied AI Research', 'Large Language Models',
    'Retrieval-Augmented Generation', 'Data Engineering', 'Mathematical Optimization',
    'Python', 'C', 'SQL', 'MATLAB',
    'Machine Learning',
    'ESTIEM',
  ],
  authors: [{ name: 'Eren Hasan Kasap', url: 'https://www.erenhasankasap.tech' }],
  creator: 'Eren Hasan Kasap',
  openGraph: {
    title,
    description,
    url: 'https://www.erenhasankasap.tech',
    siteName: 'Eren Hasan Kasap Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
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
