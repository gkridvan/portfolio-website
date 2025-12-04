import AnimatedButton from '@/components/ui/AnimatedButton';
import DocumentsButton from '@/components/ui/DocumentsButton';
import SpinButton from '@/components/ui/SpinButton';
import ProjectCard from '@/components/ui/ProjectCard';
import SocialIcons from '@/components/ui/SocialIcons';

export default function ComponentsDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-white text-center mb-16">
          Component Showcase
        </h1>

        {/* Buttons Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8">Button Variants</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 place-items-center">
            <div className="bg-white/10 backdrop-blur rounded-xl p-8 w-full">
              <h3 className="text-xl font-semibold text-white mb-4 text-center">Animated Button</h3>
              <div className="flex justify-center">
                <AnimatedButton>Click Me</AnimatedButton>
              </div>
              <p className="text-gray-400 text-sm mt-4 text-center">
                Arrow animation with circle expansion effect
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-8 w-full">
              <h3 className="text-xl font-semibold text-white mb-4 text-center">Documents Button</h3>
              <div className="flex justify-center">
                <DocumentsButton>Documents</DocumentsButton>
              </div>
              <p className="text-gray-400 text-sm mt-4 text-center">
                Folder/file 3D animation effect
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-8 w-full">
              <h3 className="text-xl font-semibold text-white mb-4 text-center">Spin Button</h3>
              <div className="flex justify-center">
                <SpinButton>Explore</SpinButton>
              </div>
              <p className="text-gray-400 text-sm mt-4 text-center">
                Icon spin animation, minimalist design
              </p>
            </div>
          </div>
        </section>

        {/* Project Cards Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8">Project Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 place-items-center">
            <ProjectCard
              title="Web Application"
              description="A modern web app with React and Next.js"
              icon={
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="30" fill="#5D41DE" opacity="0.2"/>
                  <circle cx="32" cy="32" r="20" fill="#5D41DE"/>
                </svg>
              }
            />
            <ProjectCard
              title="Mobile App"
              description="Cross-platform mobile solution"
              icon={
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <rect x="16" y="16" width="32" height="32" rx="8" fill="#1f387e" opacity="0.2"/>
                  <rect x="22" y="22" width="20" height="20" rx="4" fill="#1f387e"/>
                </svg>
              }
            />
            <ProjectCard
              title="API Service"
              description="RESTful API with Node.js"
              icon={
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <polygon points="32,10 54,46 10,46" fill="#E4405F" opacity="0.2"/>
                  <polygon points="32,20 44,42 20,42" fill="#E4405F"/>
                </svg>
              }
            />
          </div>
          <p className="text-gray-400 text-center mt-8">
            Click the toggle switch to turn on the light effect
          </p>
        </section>

        {/* Social Icons Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Social Icons</h2>
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-12 flex justify-center">
            <SocialIcons />
          </div>
          <p className="text-gray-400 text-center mt-4">
            Hover over icons to see tooltips and color transitions
          </p>
        </section>

        {/* Info Section */}
        <section className="bg-white/5 backdrop-blur rounded-xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4">About This Demo</h2>
          <p className="text-gray-300 mb-4">
            This page showcases all the components created from the templates you selected:
          </p>
          <ul className="list-disc list-inside text-gray-400 space-y-2">
            <li>3 different button styles with unique animations</li>
            <li>Project cards with 3D lighting effects and toggle switches</li>
            <li>Social media icons with hover effects and tooltips</li>
          </ul>
          <p className="text-gray-300 mt-6">
            All components are fully responsive and ready to use in your portfolio!
          </p>
        </section>
      </div>
    </div>
  );
}
