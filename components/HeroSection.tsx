'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  const scrollToCV = () => {
    document.getElementById('cv-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="flex items-center px-6 max-w-5xl mx-auto py-10 md:py-16">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full gap-6 md:gap-10">

        <div className="flex-1 text-center md:text-left">
          <span className="text-accent font-semibold mb-3 block">
            Mathematical Engineering Student
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight text-primary leading-tight">
            Eren Hasan Kasap
          </h1>
          <p className="text-lg md:text-xl text-secondary max-w-2xl leading-relaxed mb-6 mx-auto md:mx-0">
            I study how machine learning models use information. My applied AI research spans retrieval-augmented generation for large language models, data engineering and mathematical optimization.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <Link
              href="/projects"
              className="px-5 py-3 bg-primary text-background font-medium rounded-lg hover:opacity-90 transition-all shadow-sm"
            >
              View My Projects
            </Link>
            <button
              onClick={scrollToCV}
              className="px-5 py-3 border border-primary text-primary font-medium rounded-lg hover:bg-surface transition-all"
            >
              View CV
            </button>
          </div>
        </div>

        <div className="flex-shrink-0 relative w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60">
          <Image
            src="/eren-photo.jpg"
            alt="Eren Hasan Kasap Profile Photo"
            sizes="(min-width: 768px) 240px, 128px"
            fill
            className="rounded-full object-cover border border-surface"
            priority
          />
        </div>

      </div>
    </section>
  );
}
