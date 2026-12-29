'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Briefcase,
  Award,
  Code2,
  Trophy,
  Calendar,
  BookOpen,
  Pencil,
  Check,
  RotateCcw,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { education as defaultEducation, type EducationItem } from '@/data/education';

interface ExtendedTimelineData {
  education: EducationItem;
  internships: string[];
  technicalExperience: string[];
  certifications: string[];
  hackathons: string[];
  achievements: string[];
}

const STORAGE_KEY = 'dg_education_timeline_v1';

const initialData: ExtendedTimelineData = {
  education: defaultEducation[0],
  internships: [],
  technicalExperience: [],
  certifications: [],
  hackathons: [],
  achievements: [],
};

export default function Education() {
  const [data, setData] = useState<ExtendedTimelineData>(initialData);
  const [editMode, setEditMode] = useState(false);
  const [draft, setDraft] = useState<ExtendedTimelineData>(initialData);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setData(JSON.parse(saved));
        setDraft(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSave = () => {
    setData(draft);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage errors
    }
    setEditMode(false);
  };

  const handleReset = () => {
    setData(initialData);
    setDraft(initialData);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setEditMode(false);
  };

  const activeEdu = editMode ? draft.education : data.education;

  const listSections = [
    {
      key: 'technicalExperience' as const,
      title: 'Technical Experience',
      icon: Code2,
      color: '#6C9EFF',
      items: editMode ? draft.technicalExperience : data.technicalExperience,
      placeholder: 'Add projects, freelance work, or engineering roles',
    },
    {
      key: 'internships' as const,
      title: 'Internships',
      icon: Briefcase,
      color: '#A78BFA',
      items: editMode ? draft.internships : data.internships,
      placeholder: 'Add verified internships here',
    },
    {
      key: 'certifications' as const,
      title: 'Certifications',
      icon: Award,
      color: '#7EE787',
      items: editMode ? draft.certifications : data.certifications,
      placeholder: 'Add completed certifications here',
    },
    {
      key: 'hackathons' as const,
      title: 'Hackathons',
      icon: Trophy,
      color: '#67E8F9',
      items: editMode ? draft.hackathons : data.hackathons,
      placeholder: 'Add hackathon participations here',
    },
    {
      key: 'achievements' as const,
      title: 'Achievements',
      icon: Award,
      color: '#F59E0B',
      items: editMode ? draft.achievements : data.achievements,
      placeholder: 'Add verified achievements here',
    },
  ];

  return (
    <section id="education" className="relative py-28 px-5 sm:px-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <SectionHeading
          command="git log --reverse ~/life"
          title="THE ROAD SO FAR"
          description="Academic foundation and engineering milestones — only verified details are published."
          className="!mb-0"
        />
        <div className="flex items-center gap-2 shrink-0">
          {editMode ? (
            <>
              <button
                onClick={() => {
                  setEditMode(false);
                  setDraft(data);
                }}
                className="px-3 py-2 rounded-lg font-mono text-xs border border-border-subtle text-text-secondary hover:text-text-primary"
              >
                CANCEL
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-lg font-mono text-xs bg-accent-green text-bg-primary font-bold flex items-center gap-1.5"
              >
                <Check size={13} /> SAVE
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  setDraft(data);
                  setEditMode(true);
                }}
                className="px-3.5 py-2 rounded-lg font-mono text-xs border border-border-subtle bg-bg-panel text-text-secondary hover:text-accent-blue hover:border-accent-blue/40 transition-all flex items-center gap-2"
              >
                <Pencil size={12} /> EDIT DETAILS
              </button>
              <button
                onClick={handleReset}
                title="Reset to published data"
                aria-label="Reset timeline details"
                className="p-2 rounded-lg border border-border-subtle text-text-secondary hover:text-text-primary transition-colors"
              >
                <RotateCcw size={14} />
              </button>
            </>
          )}
        </div>
      </div>

      {editMode && (
        <div className="mb-8 p-4 rounded-xl bg-accent-blue/5 border border-accent-blue/20 font-mono text-xs text-accent-blue flex flex-wrap items-center justify-between gap-2">
          <span>DEVELOPER EDIT MODE — Separate multiple items with commas. Saved locally in this browser.</span>
        </div>
      )}

      {/* Vertical timeline */}
      <div className="relative pl-8 sm:pl-12 space-y-10">
        {/* Vertical line */}
        <div className="absolute left-[13px] sm:left-[25px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-blue via-border-subtle to-accent-purple/40" />

        {/* Education milestone */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -left-8 sm:-left-12 top-6 w-7 h-7 sm:w-12 sm:h-12 rounded-xl bg-bg-panel border border-accent-blue flex items-center justify-center shadow-lg shadow-accent-blue/10">
            <GraduationCap size={20} className="text-accent-blue hidden sm:block" />
            <div className="w-2.5 h-2.5 rounded-full bg-accent-blue sm:hidden" />
          </div>

          <div className="rounded-2xl border border-accent-blue/25 bg-bg-panel/60 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span className="font-mono text-[11px] text-accent-blue px-2.5 py-1 rounded bg-accent-blue/10 border border-accent-blue/20">
                EDUCATION
              </span>
              {editMode ? (
                <input
                  type="text"
                  value={activeEdu.duration || ''}
                  placeholder="Duration (e.g. 2022 – 2026)"
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      education: { ...prev.education, duration: e.target.value },
                    }))
                  }
                  className="px-3 py-1.5 rounded bg-bg-primary border border-border-subtle font-mono text-xs text-text-primary focus:outline-none focus:border-accent-blue w-52"
                />
              ) : (
                <span className="font-mono text-xs text-text-secondary flex items-center gap-1.5">
                  <Calendar size={12} /> {data.education.duration || 'Duration: To be updated'}
                </span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary">
              {data.education.institution}
            </h3>
            <p className="mt-1.5 text-base text-text-primary/85">{data.education.degree}</p>
            <p className="mt-1 text-sm font-mono text-accent-purple">
              Specialization: {data.education.specialization}
            </p>

            {/* Relevant Coursework */}
            <div className="mt-5 pt-5 border-t border-border-subtle">
              <div className="flex items-center gap-2 font-mono text-xs text-text-secondary mb-3">
                <BookOpen size={13} className="text-accent-blue" /> Relevant Coursework
              </div>
              {editMode ? (
                <input
                  type="text"
                  value={draft.education.coursework.join(', ')}
                  placeholder="e.g. Data Structures, DBMS, Operating Systems"
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      education: {
                        ...prev.education,
                        coursework: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg bg-bg-primary border border-border-subtle font-mono text-xs text-text-primary focus:outline-none focus:border-accent-blue"
                />
              ) : data.education.coursework.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {data.education.coursework.map((c) => (
                    <span
                      key={c}
                      className="px-2.5 py-1 rounded bg-bg-primary border border-border-subtle font-mono text-xs text-text-secondary"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-mono text-text-secondary/60 italic">
                  Not listed — click &quot;EDIT DETAILS&quot; to add verified coursework.
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Other timeline tracks */}
        {listSections.map((section, idx) => (
          <motion.div
            key={section.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="relative"
          >
            <div className="absolute -left-8 sm:-left-12 top-5 w-7 h-7 sm:w-11 sm:h-11 rounded-xl bg-bg-panel border border-border-subtle flex items-center justify-center">
              <section.icon size={18} style={{ color: section.color }} className="hidden sm:block" />
              <div
                className="w-2 h-2 rounded-full sm:hidden"
                style={{ backgroundColor: section.color }}
              />
            </div>

            <div
              className={`rounded-2xl p-5 sm:p-6 border ${
                section.items.length > 0
                  ? 'bg-bg-panel/50 border-border-subtle'
                  : 'bg-bg-primary/40 border-dashed border-border-subtle/80'
              }`}
            >
              <h4 className="font-heading font-semibold text-lg text-text-primary flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: section.color }} />
                {section.title}
              </h4>

              {editMode ? (
                <textarea
                  rows={2}
                  value={(editMode ? draft[section.key] : []).join(', ')}
                  placeholder={section.placeholder}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      [section.key]: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                    }))
                  }
                  className="mt-3 w-full px-3 py-2 rounded-lg bg-bg-primary border border-border-subtle font-mono text-xs text-text-primary focus:outline-none focus:border-accent-blue"
                />
              ) : section.items.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="text-sm text-text-secondary flex items-start gap-2">
                      <span style={{ color: section.color }}>▸</span> {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1.5 text-xs font-mono text-text-secondary/55">
                  Open milestone — no unverified details added.
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
