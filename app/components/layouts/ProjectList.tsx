import React from 'react';
import AnimatedContent from '~/components/AnimatedContent';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { Badge } from '~/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';

const ProjectList: React.FC = () => {
  const projects = [
    {
      title: 'Portfolio Website',
      description: 'A modern portfolio website built with React and TypeScript, featuring smooth animations and responsive design.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
      github: 'https://github.com/username/portfolio',
      demo: 'https://portfolio-demo.com',
      status: 'Completed'
    },
    {
      title: 'E-commerce Platform',
      description: 'Full-stack e-commerce solution with user authentication, payment integration, and admin dashboard.',
      technologies: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
      github: 'https://github.com/username/ecommerce',
      demo: 'https://ecommerce-demo.com',
      status: 'In Progress'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates and team collaboration features.',
      technologies: ['React', 'Firebase', 'Material-UI', 'Socket.io'],
      github: 'https://github.com/username/taskapp',
      demo: 'https://taskapp-demo.com',
      status: 'Completed'
    }
  ];

  return (
    <div className="space-y-8">
      <AnimatedContent distance={30} direction="vertical" duration={0.6}>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">My Projects</h2>
          <p className="text-slate-400">A showcase of my recent work and ongoing projects</p>
        </div>
      </AnimatedContent>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <AnimatedContent
            key={project.title}
            distance={30}
            direction="vertical"
            delay={0.2 + index * 0.1}
            duration={0.6}
          >
            <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700/50 hover:bg-slate-700/50 transition-all duration-300 h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white text-xl">{project.title}</CardTitle>
                  <Badge
                    variant={project.status === 'Completed' ? 'default' : 'secondary'}
                    className={project.status === 'Completed' ? 'bg-green-600/20 text-green-300' : 'bg-yellow-600/20 text-yellow-300'}
                  >
                    {project.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-300 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="bg-slate-700/50 text-slate-300 border-slate-600">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex space-x-3 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <Github size={16} />
                    <span>Code</span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
                  >
                    <ExternalLink size={16} />
                    <span>Demo</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </AnimatedContent>
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
