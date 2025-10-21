import React from 'react';
import AnimatedContent from '~/components/AnimatedContent';
import TextType from '~/components/TextType';
import ClickSpark from '~/components/ClickSpark';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Github, ExternalLink, Eye } from 'lucide-react';

const ProjectView: React.FC = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce application with payment integration and admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/yourusername/ecommerce',
      live: 'https://ecommerce.example.com',
      image: 'https://via.placeholder.com/400x250/8b5cf6/ffffff?text=E-Commerce'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management tool with real-time updates and drag-and-drop interface.',
      technologies: ['Vue.js', 'Firebase', 'TypeScript'],
      github: 'https://github.com/yourusername/task-manager',
      live: 'https://taskmanager.example.com',
      image: 'https://via.placeholder.com/400x250/10b981/ffffff?text=Task+Manager'
    },
    {
      title: 'Weather Dashboard',
      description: 'A responsive weather application with animated forecasts and location-based data.',
      technologies: ['Next.js', 'OpenWeather API', 'Tailwind CSS'],
      github: 'https://github.com/yourusername/weather-dashboard',
      live: 'https://weather.example.com',
      image: 'https://via.placeholder.com/400x250/f59e0b/ffffff?text=Weather+Dashboard'
    }
  ];

  return (
    <div className="space-y-8">
      <AnimatedContent distance={50} direction="vertical" duration={0.8}>
        <div className="text-center space-y-4">
          <TextType
            text="My Projects"
            className="text-4xl font-bold text-white"
            typingSpeed={100}
            loop={false}
            showCursor={false}
          />
          <p className="text-slate-400 text-lg">
            Discover the projects I've built with passion and dedication
          </p>
        </div>
      </AnimatedContent>

      <AnimatedContent distance={40} direction="vertical" delay={0.5}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <AnimatedContent
              key={project.title}
              distance={30}
              direction="vertical"
              delay={0.8 + index * 0.2}
            >
              <ClickSpark sparkColor="#8b5cf6" sparkCount={6}>
                <Card className="group hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 border-slate-700/50 bg-slate-800/50 backdrop-blur-sm overflow-hidden">
                  <CardHeader className="p-0">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <CardTitle className="text-white font-bold text-xl">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-slate-300 leading-relaxed">
                      {project.description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-4 pt-4 border-t border-slate-700/50">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-slate-400 hover:text-purple-400 transition-colors"
                      >
                        <Github size={16} />
                        <span className="text-sm">Code</span>
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-slate-400 hover:text-purple-400 transition-colors"
                      >
                        <ExternalLink size={16} />
                        <span className="text-sm">Live Demo</span>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </ClickSpark>
            </AnimatedContent>
          ))}
        </div>
      </AnimatedContent>
    </div>
  );
};

export default ProjectView;
