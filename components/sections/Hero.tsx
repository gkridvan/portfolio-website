'use client';

import AnimatedButton from '../ui/AnimatedButton';

interface HeroProps {
  name?: string;
  title?: string;
}

export default function Hero({
  name = "Your Name",
  title = "Your Title"
}: HeroProps) {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="h-screen w-full flex items-center justify-center">
      <div className="flex flex-col items-center gap-8 text-center px-4">
        <h1 className="text-6xl md:text-8xl font-bold text-white">{name}</h1>
        <p className="text-2xl md:text-3xl text-gray-200">{title}</p>
        <div className="mt-8">
          <AnimatedButton onClick={scrollToProjects}>
            View Projects
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
}
