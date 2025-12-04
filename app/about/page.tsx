'use client';

import ParticlesBackground from '@/components/backgrounds/ParticlesBackground';
import AnimatedButton from '@/components/ui/AnimatedButton';

export default function AboutPage() {
  return (
    <main className="min-h-screen py-12 px-4">
      <ParticlesBackground />
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Back Button */}
        <div className="mb-6">
          <AnimatedButton onClick={() => window.location.href = '/'}>
            ← Back to Home
          </AnimatedButton>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          About Me
        </h1>

        {/* Bio Section */}
        <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur rounded-2xl p-6 mb-6 border border-gray-700/50">
          <p className="text-base text-gray-300 leading-relaxed mb-4">
            Multilingual data analytics and frontend development professional with hands-on experience in data visualization,
            dashboard development, web/app design, and AI-assisted development.
          </p>
          <p className="text-base text-gray-300 leading-relaxed">
            Strong technical background in Python, SQL, Power BI, and modern web technologies such as React, HTML, and CSS.
            Passionate about leveraging data and AI to support decision-making and building user-centric digital products.
          </p>
        </div>

        {/* Location & Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/40 backdrop-blur rounded-xl p-4 border border-blue-700/50">
            <h3 className="text-lg font-semibold text-white mb-2">📍 Location</h3>
            <p className="text-sm text-gray-300">Liège, Belgium</p>
          </div>
          <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/40 backdrop-blur rounded-xl p-4 border border-purple-700/50">
            <h3 className="text-lg font-semibold text-white mb-2">📧 Contact</h3>
            <a href="mailto:gkridvan@icloud.com" className="text-sm text-blue-300 hover:text-blue-200 transition-colors">
              gkridvan@icloud.com
            </a>
          </div>
        </div>

        {/* Skills Section */}
        <div className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur rounded-2xl p-6 border border-gray-700/50">
          <h2 className="text-2xl font-bold text-white mb-6">Technical Skills</h2>

          {/* Data & BI */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-blue-400 mb-3">Data & BI</h3>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
              {['Power BI', 'DAX', 'Power Query', 'Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL', 'ETL'].map((skill) => (
                <div key={skill} className="bg-gradient-to-br from-blue-600/80 to-blue-700/80 rounded-lg p-2 text-center text-white text-xs font-medium hover:scale-105 transition-transform">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* Web Development */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-green-400 mb-3">Web & App Development</h3>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
              {[
                { name: 'HTML', level: 'Intermediate' },
                { name: 'CSS', level: 'Intermediate' },
                { name: 'React', level: 'Intermediate' },
                { name: 'Java', level: 'Beginner' },
                { name: 'PyQt5', level: null },
                { name: 'API Integration', level: null },
                { name: 'Web Scraping', level: null },
                { name: 'Git', level: null },
                { name: 'GitHub', level: null },
                { name: 'Docker', level: null }
              ].map((skill) => (
                <div key={skill.name} className="bg-gradient-to-br from-green-600/80 to-green-700/80 rounded-lg p-2 text-center text-white text-xs font-medium hover:scale-105 transition-transform">
                  <div>{skill.name}</div>
                  {skill.level && <div className="text-[10px] opacity-70 mt-0.5">{skill.level}</div>}
                </div>
              ))}
            </div>
          </div>

          {/* AI & ML */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-purple-400 mb-3">Machine Learning & AI</h3>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
              {['Regression', 'Classification', 'Scikit-learn', 'Generative AI', 'Prompt Engineering', 'AI Development'].map((skill) => (
                <div key={skill} className="bg-gradient-to-br from-purple-600/80 to-purple-700/80 rounded-lg p-2 text-center text-white text-xs font-medium hover:scale-105 transition-transform">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h3 className="text-lg font-semibold text-orange-400 mb-3">Languages</h3>
            <div className="grid grid-cols-3 gap-2">
              {['English', 'French', 'Turkish'].map((lang) => (
                <div key={lang} className="bg-gradient-to-br from-orange-600/80 to-orange-700/80 rounded-lg p-2 text-center text-white text-xs font-medium hover:scale-105 transition-transform">
                  {lang}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mt-6 bg-gradient-to-br from-indigo-900/30 to-indigo-800/30 backdrop-blur rounded-2xl p-6 border border-indigo-700/30">
          <h2 className="text-2xl font-bold text-white mb-4">Education</h2>
          <div className="space-y-3">
            <div>
              <h3 className="text-base font-semibold text-white">AI/Data Analytics & Engineering Bootcamp</h3>
              <p className="text-sm text-gray-300">BeCode, Liège • 2024 (7 months, full time)</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">BSc in Agricultural Engineering</h3>
              <p className="text-sm text-gray-300">Ege University, Izmir, Turkey</p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="mt-8 flex gap-4 justify-center">
          <AnimatedButton onClick={() => window.location.href = '/projects'}>
            View Projects →
          </AnimatedButton>
          <AnimatedButton onClick={() => window.location.href = '/contact'}>
            Contact Me
          </AnimatedButton>
        </div>
      </div>
    </main>
  );
}
