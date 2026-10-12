'use client';

import React, { useEffect, useState } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { useTheme } from 'next-themes';

export default function GithubActivity() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className="w-full max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white dark:bg-surface rounded-2xl border border-surface dark:border-white/10 shadow-sm p-6 md:p-10 min-h-[260px] animate-pulse">
          <div className="h-6 w-52 bg-surface/80 dark:bg-gray-700/50 rounded mb-3" />
          <div className="h-4 w-72 bg-surface/50 dark:bg-gray-700/30 rounded mb-8" />
          <div className="h-28 bg-surface/40 dark:bg-gray-700/20 rounded" />
        </div>
      </section>
    );
  }

  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-12">
      <div className="bg-white dark:bg-surface rounded-2xl border border-surface dark:border-white/10 shadow-sm p-6 md:p-10 transition-colors">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-primary mb-2">
            Open Source Contributions
          </h3>
          <p className="text-secondary">
            My daily coding and project development activity on GitHub.
          </p>
        </div>

        <div className="flex justify-center overflow-x-auto pb-4">
          <GitHubCalendar
            username="erenhasankasap"
            colorScheme={resolvedTheme === 'dark' ? 'dark' : 'light'}
          />
        </div>
      </div>
    </section>
  );
}
