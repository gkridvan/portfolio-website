import ProjectCard from '../ui/ProjectCard';

interface Project {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

interface ProjectsProps {
  projects?: Project[];
}

const defaultProjects: Project[] = [
  {
    title: "Portfolio Website",
    description: "Modern, interactive portfolio built with Next.js featuring hexagonal navigation, particle animations, and responsive design",
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="30" fill="#5D41DE" opacity="0.2"/>
        <circle cx="32" cy="32" r="20" fill="#5D41DE"/>
      </svg>
    )
  },
  {
    title: "Project Two",
    description: "Another innovative solution",
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <rect x="16" y="16" width="32" height="32" rx="8" fill="#1f387e" opacity="0.2"/>
        <rect x="22" y="22" width="20" height="20" rx="4" fill="#1f387e"/>
      </svg>
    )
  },
  {
    title: "Project Three",
    description: "Cutting-edge technology implementation",
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <polygon points="32,10 54,46 10,46" fill="#E4405F" opacity="0.2"/>
        <polygon points="32,20 44,42 20,42" fill="#E4405F"/>
      </svg>
    )
  }
];

export default function Projects({ projects = defaultProjects }: ProjectsProps) {
  return (
    <section id="projects" className="min-h-screen w-full bg-gradient-to-b from-gray-900 to-black py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-white text-center mb-16">
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              icon={project.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
