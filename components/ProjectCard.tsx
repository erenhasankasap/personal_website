'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FaGithub } from 'react-icons/fa';
import type { Project, ProjectStatus } from '../lib/content';

export default function ProjectCard({
  title,
  description,
  techStack,
  status,
  link,
  github,
  generalPurpose,
  myRole,
}: Project) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusStyles = (status: ProjectStatus) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-200/60 dark:border-emerald-800/40';
      case 'Processing':
        return 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-200/60 dark:border-amber-800/40';
      case 'Failed':
        return 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-200/60 dark:border-rose-800/40';
      default:
        return 'bg-surface text-primary border-primary/5';
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      onClick={() => setIsExpanded(!isExpanded)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsExpanded(!isExpanded);
        }
      }}
      className={`group block bg-white dark:bg-surface rounded-2xl border border-surface shadow-sm hover:shadow-xl p-6 md:p-8 transition-all duration-300 ease-in-out cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent/40 ${
        isExpanded ? 'scale-[1.01] shadow-xl border-accent/30 dark:border-accent/40' : 'hover:-translate-y-1'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className={`text-2xl font-bold transition-colors pr-4 ${isExpanded ? 'text-accent' : 'text-primary group-hover:text-accent'}`}>
          {title}
        </h3>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className={`w-6 h-6 text-secondary transition-transform duration-300 flex-shrink-0 ${
            isExpanded ? 'rotate-180 text-accent' : 'group-hover:text-accent group-hover:translate-y-1'
          }`}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>

      <p className="text-secondary mb-6 leading-relaxed">
        {description}
      </p>

      {/* Durum Etiketi ve Teknoloji Etiketleri */}
      <div className="flex flex-wrap gap-2 items-center">
        {/* Status Badge */}
        <span className={`text-xs font-bold px-3 py-1.5 rounded-full border tracking-wide uppercase ${getStatusStyles(status)}`}>
          {status}
        </span>
        
        {/* Ayırıcı Nokta */}
        <span className="text-secondary/40 mx-1">•</span>

        {/* Tech Stack Badges */}
        {techStack.map((tech) => (
          <span
            key={tech}
            className="bg-surface/80 dark:bg-background text-primary text-sm font-medium px-3 py-1.5 rounded-full border border-primary/5"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* GENİŞLEYEN ALAN */}
      <div className={`grid transition-all duration-500 ease-in-out ${
        isExpanded ? 'grid-rows-[1fr] opacity-100 mt-6' : 'grid-rows-[0fr] opacity-0'
      }`}>
        <div className="overflow-hidden">
          <div className="border-t border-surface pt-6 space-y-6">
            <div>
              <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">1. General Purpose</h4>
              <p className="text-secondary leading-relaxed">{generalPurpose}</p>
            </div>

            <div>
              <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">2. My Role</h4>
              <p className="text-secondary leading-relaxed">{myRole}</p>
            </div>

            {/* Links Section (Case Study / Demo + GitHub) */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              {link && link !== "#" && !link.includes("github.com") && (
                <div>
                  <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-2">3. Case Study</h4>
                  {link.startsWith('/') ? (
                    <Link
                      href={link}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center text-accent hover:underline font-medium text-sm gap-1"
                    >
                      View Case Study
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  ) : (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center text-accent hover:underline font-medium text-sm gap-1"
                    >
                      Live Demo
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              )}

              {github && (
                <div>
                  <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-2">GitHub Repository</h4>
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-surface hover:bg-surface/80 border border-surface text-primary hover:text-accent font-medium text-sm transition-all"
                  >
                    <FaGithub className="w-4 h-4" />
                    Source Code
                    <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
