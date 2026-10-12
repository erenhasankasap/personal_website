'use client';

import React, { useState } from 'react';
import { FaGraduationCap, FaBriefcase, FaFilePdf, FaExternalLinkAlt, FaCheckCircle } from 'react-icons/fa';

interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string[];
  badges?: string[];
}

const experiences: TimelineItem[] = [
  {
    period: 'Sep. 2024 – Present',
    title: 'Frontend Developer',
    organization: 'ESTIEM (European Students of Industrial Engineering and Management)',
    location: 'Remote',
    description: [
      'Collaborated with 20+ international contributors on an internal web platform, coordinating tasks across distributed teams.',
      'Reviewed 30+ pull requests and evaluated code quality, functionality, maintainability, and project requirements.',
      'Resolved 17 production issues and delivered 4 core features, enhancing platform reliability and user experience.',
      'Designed 4 relational database tables to segment members by local group and support dynamic data visualization.',
    ],
    badges: ['TypeScript', 'Web Platform', 'Git/GitHub', 'International Team'],
  },
  {
    period: 'May 2024 – Sep. 2024',
    title: 'Vice President of Corporate Relations',
    organization: 'ESTIEM Local Group Izmir-Economy',
    location: 'Izmir, Turkey',
    description: [
      'Co-led 2 multi-country events across a 3-country region, overseeing project planning and stakeholder coordination.',
      'Secured 2 corporate sponsors and managed a TRY 50,000 event budget with strict allocation and expense tracking.',
      'Appointed and mentored Project Leaders while coordinating board-level operational initiatives.',
    ],
    badges: ['Leadership', 'Budget Management', 'Stakeholder Relations'],
  },
  {
    period: 'Jul. 2024',
    title: 'Strategic Planning Workshop Coordinator',
    organization: 'Izmir University of Economics',
    location: 'Izmir, Turkey',
    description: [
      'Contributed to the university’s 2024–2028 strategic plan representing student perspectives in institutional discussions.',
      'Moderated cross-functional sessions with deans, department heads, academics, and administrative leadership.',
      'Documented feedback and presented consolidated outcomes directly to the Rectorate.',
    ],
    badges: ['Strategic Planning', 'Institutional Governance'],
  },
];

const education: TimelineItem[] = [
  {
    period: '2024 – Expected 2028',
    title: 'B.E. in Mathematical Engineering',
    organization: 'Yıldız Technical University',
    location: 'Istanbul, Turkey',
    description: [
      '100% English curriculum focusing on applied mathematics, numerical optimization algorithms, data structures, and computer science fundamentals.',
      'Active researcher in deep learning gradient optimization algorithms (TÜBİTAK 2209-A).',
    ],
    badges: ['Applied Mathematics', 'Optimization', 'Deep Learning'],
  },
  {
    period: '2023 – 2024',
    title: 'B.E. in Computer Engineering',
    organization: 'Izmir University of Economics',
    location: 'Izmir, Turkey',
    description: [
      '100% Scholarship, 100% English curriculum.',
      'Core foundations in algorithms, software engineering principles, and object-oriented programming.',
    ],
    badges: ['100% Scholarship', 'Computer Science Fundamentals'],
  },
];

export default function CVSection() {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');

  const activeItems = activeTab === 'experience' ? experiences : education;

  return (
    <section className="max-w-5xl mx-auto px-6 py-20" id="cv-section">
      <div className="flex flex-col items-center">
        {/* Title & Subtitle */}
        <div className="text-center mb-10">
          <span className="text-accent font-semibold tracking-widest uppercase text-xs block mb-2">
            Curriculum Vitae
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">
            Experience & Education
          </h2>
          <p className="text-secondary text-base md:text-lg max-w-xl mx-auto">
            A track record of engineering practical solutions, cross-functional leadership, and rigorous mathematical foundations.
          </p>

          {/* Action Buttons: PDF Download & View CV */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-background font-medium hover:opacity-90 transition-all shadow-sm text-sm"
            >
              <FaFilePdf className="w-4 h-4 text-accent" />
              Download Full CV (PDF)
            </a>
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface border border-surface text-primary hover:text-accent font-medium transition-all text-sm"
            >
              <FaExternalLinkAlt className="w-3.5 h-3.5" />
              View CV
            </a>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="w-full max-w-md flex p-1.5 rounded-2xl bg-surface/70 border border-surface mb-10">
          <button
            type="button"
            onClick={() => setActiveTab('experience')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'experience'
                ? 'bg-white dark:bg-background text-primary shadow-sm'
                : 'text-secondary hover:text-primary'
            }`}
          >
            <FaBriefcase className="w-3.5 h-3.5" />
            Experience & Leadership
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('education')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'education'
                ? 'bg-white dark:bg-background text-primary shadow-sm'
                : 'text-secondary hover:text-primary'
            }`}
          >
            <FaGraduationCap className="w-4 h-4" />
            Education
          </button>
        </div>

        {/* Timeline Stream */}
        <div className="w-full max-w-3xl relative border-l-2 border-surface pl-6 md:pl-8 space-y-10 ml-4 md:ml-0">
          {activeItems.map((item) => (
            <div key={`${item.title}-${item.period}`} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-surface border-4 border-background group-hover:border-accent transition-colors" />

              {/* Card Container */}
              <div className="bg-white dark:bg-surface rounded-2xl border border-surface dark:border-white/10 p-6 md:p-8 shadow-sm transition-all hover:shadow-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full w-fit">
                    {item.period}
                  </span>
                  <span className="text-xs text-secondary font-medium">
                    {item.location}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-primary mt-3">
                  {item.title}
                </h3>
                <div className="text-sm font-medium text-secondary mb-4">
                  {item.organization}
                </div>

                <ul className="space-y-2 mb-6">
                  {item.description.map((desc, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2.5 text-sm text-secondary leading-relaxed">
                      <FaCheckCircle className="w-3.5 h-3.5 text-accent/80 flex-shrink-0 mt-1" />
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>

                {/* Badges */}
                {item.badges && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-surface/60">
                    {item.badges.map((b) => (
                      <span
                        key={b}
                        className="text-xs font-medium px-2.5 py-1 rounded-lg bg-surface/70 text-primary border border-surface"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
