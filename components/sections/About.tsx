interface AboutProps {
  bio?: string;
  skills?: string[];
}

const defaultSkills = [
  "React", "Next.js", "TypeScript", "Node.js",
  "Python", "PostgreSQL", "AWS", "Docker"
];

export default function About({
  bio = "I'm a passionate developer who loves creating beautiful and functional web applications.",
  skills = defaultSkills
}: AboutProps) {
  return (
    <section id="about" className="min-h-screen w-full bg-gray-900 py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-white text-center mb-12">
          About Me
        </h2>

        <div className="bg-gray-800/50 backdrop-blur rounded-2xl p-8 mb-12">
          <p className="text-xl text-gray-300 leading-relaxed">
            {bio}
          </p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur rounded-2xl p-8">
          <h3 className="text-3xl font-bold text-white mb-6">Skills</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg p-4 text-center text-white font-semibold hover:scale-105 transition-transform"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
