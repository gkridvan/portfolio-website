import SocialIcons from '../ui/SocialIcons';

interface ContactProps {
  email?: string;
}

export default function Contact({ email = "your.email@example.com" }: ContactProps) {
  return (
    <section id="contact" className="min-h-screen w-full bg-black py-20 px-4 flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-12">
          Get In Touch
        </h2>

        <p className="text-2xl text-gray-400 mb-12">
          Feel free to reach out for collaborations or just a friendly hello
        </p>

        <div className="mb-12">
          <a
            href={`mailto:${email}`}
            className="inline-block text-xl text-blue-400 hover:text-blue-300 transition-colors underline"
          >
            {email}
          </a>
        </div>

        <div className="flex justify-center">
          <SocialIcons />
        </div>

        <p className="mt-16 text-gray-600 text-sm">
          © {new Date().getFullYear()} All rights reserved
        </p>
      </div>
    </section>
  );
}
