'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  GitFork,
  ExternalLink,
  Award,
  Code2,
  Terminal,
  Loader2,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/BrandIcons';
import SectionHeading from '@/components/ui/SectionHeading';
import { leetcodeStats, githubConfig } from '@/data/journey';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
}

const languageColors: Record<string, string> = {
  Python: '#3572A5',
  'C++': '#f34b7d',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  Shell: '#89e051',
  Dockerfile: '#384d54',
};

export default function CodingJourney() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);
  const [selectedRepoLang, setSelectedRepoLang] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    async function fetchRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${githubConfig.username}/repos?sort=updated&per_page=100`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error('GitHub API unavailable');
        const data: GitHubRepo[] = await res.json();
        setRepos(data.filter((r) => !r.fork));
      } catch {
        setApiError(true);
      } finally {
        setLoading(false);
        clearTimeout(timeout);
      }
    }

    fetchRepos();
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  // Compute real language distribution from fetched repos
  const langCounts = repos.reduce<Record<string, number>>((acc, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + 1;
    }
    return acc;
  }, {});

  const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0);
  const sortedLangs = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const featuredRepos = repos.slice(0, 4);
  const totalSolved = leetcodeStats.byLanguage.reduce((sum, item) => sum + item.solved, 0);
  const maxLangSolved = Math.max(...leetcodeStats.byLanguage.map((i) => i.solved));

  return (
    <section
      id="journey"
      className="relative py-28 px-5 sm:px-8 border-y border-border-subtle/60 bg-bg-secondary/30"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          command="htop --filter=problems_solved"
          title="MY PROBLEM-SOLVING JOURNEY"
          description="Code. Debug. Repeat. Consistent practice in Data Structures, Algorithms, and SQL — paired with building real repositories."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: GitHub Dashboard */}
          <div className="min-w-0 lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-border-subtle bg-bg-panel/50 overflow-hidden">
              {/* Panel header */}
              <div className="px-6 py-4 border-b border-border-subtle bg-bg-panel flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Github size={20} className="text-text-primary" />
                  <span className="font-heading font-bold text-text-primary">
                    github.com/{githubConfig.username}
                  </span>
                </div>
                <a
                  href={githubConfig.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-blue hover:underline"
                >
                  OPEN PROFILE <ExternalLink size={12} />
                </a>
              </div>

              {/* Language distribution (live from GitHub API) */}
              <div className="p-6 border-b border-border-subtle">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-mono text-xs text-text-secondary flex items-center gap-2">
                    <Code2 size={13} className="text-accent-blue" /> REPOSITORY LANGUAGE DISTRIBUTION
                  </h3>
                  {totalLangRepos > 0 && (
                    <span className="font-mono text-[10px] text-accent-green">● LIVE API</span>
                  )}
                </div>

                {loading ? (
                  <div className="h-14 flex items-center gap-2 text-text-secondary text-xs font-mono">
                    <Loader2 size={14} className="animate-spin text-accent-blue" /> Querying GitHub API...
                  </div>
                ) : sortedLangs.length > 0 ? (
                  <>
                    <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-bg-primary">
                      {sortedLangs.map(([lang, count]) => {
                        const pct = (count / totalLangRepos) * 100;
                        return (
                          <div
                            key={lang}
                            title={`${lang}: ${count} repos (${pct.toFixed(1)}%)`}
                            onMouseEnter={() => setSelectedRepoLang(lang)}
                            onMouseLeave={() => setSelectedRepoLang(null)}
                            style={{
                              width: `${pct}%`,
                              backgroundColor: languageColors[lang] || '#6C9EFF',
                            }}
                            className="h-full transition-all hover:opacity-80"
                          />
                        );
                      })}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                      {sortedLangs.map(([lang, count]) => {
                        const pct = ((count / totalLangRepos) * 100).toFixed(1);
                        const isHovered = selectedRepoLang === lang;
                        return (
                          <button
                            key={lang}
                            onMouseEnter={() => setSelectedRepoLang(lang)}
                            onMouseLeave={() => setSelectedRepoLang(null)}
                            className={`flex items-center gap-1.5 font-mono text-[11px] transition-opacity ${
                              isHovered ? 'text-text-primary opacity-100' : 'text-text-secondary opacity-90 hover:opacity-100'
                            }`}
                          >
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: languageColors[lang] || '#6C9EFF' }}
                            />
                            {lang} <span className="text-text-secondary/70">({pct}%)</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="text-xs font-mono text-text-secondary flex items-center gap-2">
                    <AlertCircle size={13} className="text-accent-purple" />
                    {apiError
                      ? 'Live GitHub stats unavailable right now (rate limit or network). Visit GitHub directly.'
                      : 'Language statistics unavailable for current public repositories.'}
                  </p>
                )}
              </div>

              {/* Featured Repositories */}
              <div className="p-6">
                <h3 className="font-mono text-xs text-text-secondary mb-4 flex items-center gap-2">
                  <Terminal size={13} className="text-accent-green" /> PUBLIC REPOSITORIES
                  {repos.length > 0 && <span className="text-accent-green">({repos.length})</span>}
                </h3>

                {loading ? (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((n) => (
                      <div key={n} className="h-32 rounded-xl bg-bg-primary/60 border border-border-subtle animate-pulse" />
                    ))}
                  </div>
                ) : featuredRepos.length > 0 ? (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {featuredRepos.map((repo, idx) => (
                      <motion.a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.06 }}
                        className="p-4 rounded-xl bg-bg-primary/70 border border-border-subtle hover:border-accent-blue/50 transition-all flex flex-col justify-between group"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-sm font-semibold text-accent-blue group-hover:underline truncate">
                              {repo.name}
                            </span>
                            <Github size={14} className="text-text-secondary shrink-0" />
                          </div>
                          <p className="mt-2 text-xs text-text-secondary line-clamp-2 leading-relaxed">
                            {repo.description || 'Repository exploring code and software experiments.'}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center gap-4 font-mono text-[10px] text-text-secondary">
                          {repo.language && (
                            <span className="flex items-center gap-1.5">
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: languageColors[repo.language] || '#6C9EFF' }}
                              />
                              {repo.language}
                            </span>
                          )}
                          {repo.stargazers_count > 0 && (
                            <span className="flex items-center gap-1">
                              <Star size={11} /> {repo.stargazers_count}
                            </span>
                          )}
                          {repo.forks_count > 0 && (
                            <span className="flex items-center gap-1">
                              <GitFork size={11} /> {repo.forks_count}
                            </span>
                          )}
                        </div>
                      </motion.a>
                    ))}
                  </div>
                ) : (
                  /* Fallback to verified repository link only — never invent repos */
                  <div className="p-5 rounded-xl bg-bg-primary/70 border border-border-subtle space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-semibold text-accent-blue">HireCraft</span>
                      <span className="font-mono text-[10px] text-text-secondary">Verified repository</span>
                    </div>
                    <p className="text-xs text-text-secondary">
                      AI-powered resume analysis application built with Python, Flask, and SQLAlchemy.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <a
                        href="https://github.com/DeepGhosh46/HireCraft"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-blue hover:underline"
                      >
                        View Repository <ExternalLink size={11} />
                      </a>
                      <a
                        href={githubConfig.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-text-primary"
                      >
                        Explore all repos on GitHub <ExternalLink size={11} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: LeetCode Dashboard */}
          <div className="min-w-0 lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-border-subtle bg-bg-panel/50 overflow-hidden">
              <div className="px-6 py-4 border-b border-border-subtle bg-bg-panel flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Code2 size={19} className="text-accent-blue" />
                  <span className="font-heading font-bold text-text-primary">LeetCode</span>
                  <span className="font-mono text-xs text-text-secondary">@{leetcodeStats.username}</span>
                </div>
                <a
                  href={leetcodeStats.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-accent-blue hover:underline"
                >
                  PROFILE <ExternalLink size={12} />
                </a>
              </div>

              <div className="p-6 space-y-6">
                {/* Total solved */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-bg-primary border border-border-subtle">
                  <div>
                    <p className="font-mono text-[11px] text-text-secondary">TOTAL PROBLEMS SOLVED</p>
                    <p className="text-3xl font-heading font-bold text-text-primary mt-1">{totalSolved}</p>
                  </div>
                  <div className="text-right font-mono text-[10px] text-text-secondary space-y-1">
                    <span className="block px-2 py-0.5 rounded bg-accent-blue/10 text-accent-blue">DSA + SQL</span>
                    <span className="block text-text-secondary/70">Self-reported snapshot</span>
                  </div>
                </div>

                {/* Language breakdown bars (solved counts, not proficiency %) */}
                <div className="space-y-4">
                  {leetcodeStats.byLanguage.map((item, idx) => {
                    const widthPct = (item.solved / maxLangSolved) * 100;
                    return (
                      <div key={item.language}>
                        <div className="flex justify-between items-center mb-1.5 font-mono text-xs">
                          <span className="text-text-primary flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                            {item.language}
                          </span>
                          <span className="font-bold text-text-primary">{item.solved} solved</span>
                        </div>
                        <div className="h-2.5 bg-bg-primary rounded-full overflow-hidden border border-border-subtle/50">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${widthPct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Badges */}
                <div>
                  <p className="font-mono text-[11px] text-text-secondary mb-3 flex items-center gap-2">
                    <Award size={13} className="text-accent-purple" /> CONSISTENCY BADGES
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {leetcodeStats.badges.map((badge) => (
                      <div
                        key={badge.name}
                        className="p-3.5 rounded-xl bg-gradient-to-br from-accent-purple/10 to-bg-primary border border-accent-purple/25 text-center"
                      >
                        <div className="w-10 h-10 mx-auto rounded-full bg-accent-purple/15 border border-accent-purple/40 flex items-center justify-center mb-2">
                          <Award size={20} className="text-accent-purple" />
                        </div>
                        <p className="font-heading font-semibold text-xs text-text-primary">{badge.name}</p>
                        <p className="font-mono text-[10px] text-accent-purple mt-0.5">{badge.year}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* DSA Topic Highlights */}
                <div>
                  <p className="font-mono text-[11px] text-text-secondary mb-3">DSA PRACTICE TOPICS</p>
                  <div className="flex flex-wrap gap-1.5">
                    {leetcodeStats.topicFocus.map((topic) => (
                      <span
                        key={topic}
                        className="px-2 py-1 rounded bg-bg-primary border border-border-subtle text-[11px] font-mono text-text-secondary hover:text-accent-blue hover:border-accent-blue/40 transition-colors"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={leetcodeStats.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-bg-primary border border-border-subtle hover:border-accent-blue text-xs font-mono text-text-primary hover:text-accent-blue transition-all"
                >
                  <BookOpen size={14} /> VIEW LIVE LEETCODE PROFILE
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
