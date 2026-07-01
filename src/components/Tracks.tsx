/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';

interface TracksProps {
  darkMode: boolean;
}

interface TrackDetail {
  id: string;
  name: string;
  description: string;
  iconName: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  sessionCount: number;
}

export default function Tracks({ darkMode }: TracksProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  const ALL_TRACKS: TrackDetail[] = [
    {
      id: 'tab-desktop',
      name: 'Tableau Desktop',
      description: 'Advanced calculations, nested Level of Detail (LOD) calculations, parameters, and interactive dashboard formatting.',
      iconName: 'LayoutGrid',
      difficulty: 'Intermediate',
      sessionCount: 6,
    },
    {
      id: 'tab-cloud',
      name: 'Tableau Cloud',
      description: 'Enterprise governance models, permission inheritance, row-level security, and server/site administration.',
      iconName: 'Cloud',
      difficulty: 'Intermediate',
      sessionCount: 4,
    },
    {
      id: 'tab-prep',
      name: 'Tableau Prep',
      description: 'Complex data cleaning structures, custom script steps, flow orchestrations, and scheduled ETL automations.',
      iconName: 'Sliders',
      difficulty: 'Beginner',
      sessionCount: 3,
    },
    {
      id: 'tab-next',
      name: 'Tableau Next',
      description: 'Discover Tableau Pulse, Einstein Copilot dashboards, metric definitions, and generative insight digests.',
      iconName: 'Zap',
      difficulty: 'All Levels',
      sessionCount: 5,
    },
    {
      id: 'agentforce',
      name: 'Agentforce',
      description: 'Salesforce autonomous AI agent blueprints to trigger active database workflows straight from insights.',
      iconName: 'Bot',
      difficulty: 'Intermediate',
      sessionCount: 3,
    },
    {
      id: 'ai-gen',
      name: 'AI & Generative AI',
      description: 'Integrating LLMs, prompt engineering, vector databases, and feeding live chat windows with Tableau metadata.',
      iconName: 'Cpu',
      difficulty: 'Advanced',
      sessionCount: 6,
    },
    {
      id: 'data-eng',
      name: 'Data Engineering',
      description: 'Modern data stack design, pipeline orchestration, indexing, and optimal schemas for hyper-fast extraction.',
      iconName: 'Database',
      difficulty: 'Advanced',
      sessionCount: 4,
    },
    {
      id: 'snowflake',
      name: 'Snowflake',
      description: 'Direct queries against multi-clustered data warehouses, zero-copy clones, and secure cloud sharing.',
      iconName: 'Layers',
      difficulty: 'Advanced',
      sessionCount: 3,
    },
    {
      id: 'databricks',
      name: 'Databricks',
      description: 'Integrating delta lakes, Databricks SQL warehouses, and utilizing Spark workflows inside analytic reports.',
      iconName: 'Terminal',
      difficulty: 'Advanced',
      sessionCount: 3,
    },
    {
      id: 'sql',
      name: 'SQL',
      description: 'Mastering analytic window functions, subqueries, CTE recursive joins, and query plan performance audits.',
      iconName: 'Code',
      difficulty: 'All Levels',
      sessionCount: 4,
    },
    {
      id: 'python',
      name: 'Python',
      description: 'Leveraging TabPy, Pandas analytics, Seaborn chart integration, and custom API-driven metric ingestion.',
      iconName: 'Terminal',
      difficulty: 'Intermediate',
      sessionCount: 4,
    },
    {
      id: 'viz-design',
      name: 'Visualization Design',
      description: 'UX/UI principles for analytical dashboards, user-centered color mapping, typography, and scrollytelling.',
      iconName: 'Palette',
      difficulty: 'All Levels',
      sessionCount: 5,
    },
    {
      id: 'analytics-leadership',
      name: 'Analytics Leadership',
      description: 'Deploying a data CoE (Center of Excellence), auditing usage, training, and driving data literacy programs.',
      iconName: 'TrendingUp',
      difficulty: 'All Levels',
      sessionCount: 3,
    },
    {
      id: 'career-dev',
      name: 'Career Development',
      description: 'Building your Tableau Public brand, resumes for analytics engineers, and consulting portfolios.',
      iconName: 'Award',
      difficulty: 'All Levels',
      sessionCount: 3,
    },
    {
      id: 'community-sess',
      name: 'Community Sessions',
      description: 'Stories and visual tips directly from the Indian Tableau DataFam leaders and global design champions.',
      iconName: 'Users',
      difficulty: 'All Levels',
      sessionCount: 5,
    },
    {
      id: 'hands-on-labs',
      name: 'Hands-on Labs',
      description: 'Live coding and dashboard-building labs. Bring your own laptop. Software trial licenses provided.',
      iconName: 'Laptop',
      difficulty: 'Beginner',
      sessionCount: 4,
    }
  ];

  const filteredTracks = selectedDifficulty === 'All'
    ? ALL_TRACKS
    : ALL_TRACKS.filter(t => t.difficulty === selectedDifficulty || t.difficulty === 'All Levels');

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Intermediate':
        return 'bg-tableau-blue/10 text-tableau-blue border-tableau-blue/20';
      case 'Advanced':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      default:
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    }
  };

  return (
    <section
      id="tracks"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-transparent' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">CONFERENCE PATHS</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            Explore 16 Specialized Tracks
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Tailored analytics paths corresponding to your skill set, database platform, or business role.
          </p>
        </div>

        {/* Difficulty Filter */}
        <div className="flex justify-center gap-2 flex-wrap mb-10">
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
            <button
              key={level}
              onClick={() => setSelectedDifficulty(level)}
              className={`px-4 py-2 rounded-xl text-xs font-mono border transition-all ${
                selectedDifficulty === level
                  ? 'bg-tableau-blue border-tableau-blue text-white font-bold shadow-md shadow-tableau-blue/20'
                  : darkMode
                  ? 'border-white/10 text-gray-300 bg-white/5 hover:border-white/25 hover:bg-white/10'
                  : 'border-gray-200 text-gray-600 bg-gray-50 hover:border-gray-300 hover:bg-gray-100'
              }`}
            >
              {level === 'All' ? 'All Tracks' : `${level} Tracks`}
            </button>
          ))}
        </div>

        {/* Tracks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTracks.map((track, idx) => {
            // Dynamically resolve icon from string
            const IconComponent = (LucideIcons as any)[track.iconName] || LucideIcons.HelpCircle;

            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${
                  darkMode
                    ? 'glass border-white/10 hover:border-tableau-blue/30 shadow-xl glow-blue'
                    : 'bg-gray-50 border-gray-150 hover:bg-white hover:border-tableau-blue/20 hover:shadow-lg'
                }`}
              >
                <div>
                  {/* Icon & Session Count */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-tableau-blue/10 text-tableau-blue flex items-center justify-center`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-mono font-bold px-2 py-1 rounded-md ${darkMode ? 'bg-white/5 text-gray-300' : 'bg-gray-200/50 text-gray-600'}`}>
                      {track.sessionCount} Sessions
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className={`text-sm sm:text-base font-sans font-bold mb-2 ${darkMode ? 'text-gray-100' : 'text-tableau-navy'}`}>
                    {track.name}
                  </h3>

                  {/* Description */}
                  <p className={`text-xs font-sans leading-relaxed mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {track.description}
                  </p>
                </div>

                {/* Difficulty Pill */}
                <div className="pt-2 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">DIFFICULTY</span>
                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border ${getDifficultyColor(track.difficulty)}`}>
                    {track.difficulty}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
