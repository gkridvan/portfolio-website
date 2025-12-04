'use client';

import ParticlesBackground from '@/components/backgrounds/ParticlesBackground';
import AnimatedButton from '@/components/ui/AnimatedButton';

const projects = [
  {
    title: 'Immo-Eliza-Regression',
    description: 'Real estate price prediction using machine learning regression models. Analyzed Belgian property market data.',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Jupyter Notebook', 'Regression'],
    category: 'Data Science & ML',
    github: 'https://github.com/gkridvan/Immo-Eliza-Regression',
  },
  {
    title: 'Restaurant Reservation & Automation System',
    description: 'Custom-built web platform integrating booking, menu management and automated customer notifications.',
    technologies: ['React', 'Node.js', 'Database Integration', 'API Development'],
    category: 'Full Stack Web Development',
  },
  {
    title: 'MSF Operational Dashboards',
    description: 'Interactive Power BI dashboards visualizing operational KPIs and resource allocation for Médecins Sans Frontières.',
    technologies: ['Power BI', 'DAX', 'Power Query', 'ETL', 'Data Validation'],
    category: 'Data Analytics',
  },
  {
    title: 'Challenge: OpenSpace Classifier',
    description: 'Object-oriented Python project to organize training room seating arrangements efficiently.',
    technologies: ['Python', 'OOP', 'Algorithm Design'],
    category: 'Software Development',
    github: 'https://github.com/gkridvan/challenge-openspace-classifier',
  },
  {
    title: 'Hangman Game',
    description: 'Classic Hangman word-guessing game implementation in Python with CLI interface.',
    technologies: ['Python', 'Game Logic', 'CLI'],
    category: 'Game Development',
    github: 'https://github.com/gkridvan/Hangman',
  },
  {
    title: 'IMMO-APP',
    description: 'Property management application for real estate data processing and analysis.',
    technologies: ['Python', 'Data Processing', 'Real Estate'],
    category: 'Data Applications',
    github: 'https://github.com/gkridvan/IMMO-APP',
  },
  {
    title: 'Wiwino Project',
    description: 'Wine-related data analysis and recommendation system.',
    technologies: ['Python', 'Data Analysis', 'Recommendations'],
    category: 'Data Science',
    github: 'https://github.com/gkridvan/Wiwino_project',
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen py-12 px-4">
      <ParticlesBackground />
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Back Button */}
        <div className="mb-6">
          <AnimatedButton onClick={() => window.location.href = '/'}>
            ← Back to Home
          </AnimatedButton>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
          Projects
        </h1>
        <p className="text-base text-gray-400 mb-8">
          A collection of my work in web development, data analytics, and AI
        </p>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur rounded-xl p-4 border border-gray-700/30 hover:border-blue-500/50 transition-all hover:scale-105"
            >
              {/* Category Badge */}
              <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-semibold px-2 py-1 rounded-full mb-3">
                {project.category}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-2">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-300 mb-3 leading-relaxed">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="bg-gray-700/60 text-gray-200 text-xs px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* GitHub Link */}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  View on GitHub
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Professional Experience Section */}
        <div className="mt-8 bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur rounded-2xl p-6 border border-gray-700/30">
          <h2 className="text-2xl font-bold text-white mb-6">Professional Experience</h2>

          <div className="space-y-6">
            {/* MSF */}
            <div className="border-l-4 border-blue-500 pl-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-bold text-white">Data Analytics Intern</h3>
                <span className="text-xs text-gray-400">Dec 2024 – Feb 2025</span>
              </div>
              <p className="text-sm text-blue-400 mb-2">Médecins Sans Frontières (MSF) • Brussels, Belgium</p>
              <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
                <li>Built interactive Power BI dashboards visualizing operational KPIs and resource allocation</li>
                <li>Automated ETL processes using Power Query and DAX</li>
                <li>Collaborated with Microsoft Digital Desk to ensure smooth integration and reporting workflows</li>
                <li>Conducted data validation to support high-stakes reporting</li>
              </ul>
            </div>

            {/* Freelance */}
            <div className="border-l-4 border-green-500 pl-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-bold text-white">Freelance Web/App Developer</h3>
                <span className="text-xs text-gray-400">2024 – Present</span>
              </div>
              <p className="text-sm text-green-400 mb-2">Remote</p>
              <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
                <li>Designed and built websites and reservation/automation systems for restaurants and small businesses</li>
                <li>Developed frontend interfaces using React, HTML, CSS, focusing on clean UI/UX</li>
                <li>Integrated database-backed backend systems; built lightweight full-stack solutions</li>
                <li>Applied AI tools for code generation, optimization, and component architecture</li>
                <li>Built Android applications using Java, enabling smartphones to act as robotics controllers</li>
              </ul>
            </div>

            {/* BeCode */}
            <div className="border-l-4 border-purple-500 pl-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-bold text-white">Data Analysis & Engineering Trainee</h3>
                <span className="text-xs text-gray-400">Jun 2024 – Dec 2024</span>
              </div>
              <p className="text-sm text-purple-400 mb-2">BeCode • Liège, Belgium</p>
              <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
                <li>Completed intensive AI/Data Analytics bootcamp focused on Python, data processing, and ML</li>
                <li>Collected, cleaned, and analyzed data via APIs and web scraping</li>
                <li>Built dashboards and reports in Power BI and Excel for stakeholder insights</li>
                <li>Applied ML algorithms (regression, classification) using scikit-learn</li>
                <li>Developed lightweight pipelines and Streamlit applications</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="mt-8 flex gap-4 justify-center">
          <AnimatedButton onClick={() => window.location.href = '/about'}>
            ← About Me
          </AnimatedButton>
          <AnimatedButton onClick={() => window.location.href = '/contact'}>
            Contact Me →
          </AnimatedButton>
        </div>
      </div>
    </main>
  );
}
