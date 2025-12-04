'use client';

import ParticlesBackground from '@/components/backgrounds/ParticlesBackground';
import HexagonMenu from '@/components/ui/HexagonMenu';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <ParticlesBackground />
      <div className="text-center px-4 relative z-10">
        <h1 className="text-7xl md:text-9xl font-bold text-white mb-8 tracking-tight relative z-10">
          RIDVAN GOK
        </h1>
        <p className="text-2xl md:text-3xl text-gray-300 mb-16 relative z-10">
          Data Analyst | Frontend Developer | AI Enthusiast
        </p>
        <HexagonMenu />
      </div>
    </main>
  );
}
