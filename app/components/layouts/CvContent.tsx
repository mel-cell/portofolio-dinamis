import React from 'react';
import AnimatedContent from '~/components/AnimatedContent';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { Badge } from '~/components/ui/badge';
import { MapPin, Calendar, Mail, Phone, Globe } from 'lucide-react';

const CvContent: React.FC = () => {
  const experience = [
    {
      title: 'Senior Full-Stack Developer',
      company: 'Tech Company Inc.',
      period: '2022 - Present',
      description: 'Led development of scalable web applications, mentored junior developers, and implemented CI/CD pipelines.',
      technologies: ['React', 'Node.js', 'AWS', 'Docker']
    },
    {
      title: 'Full-Stack Developer',
      company: 'StartupXYZ',
      period: '2020 - 2022',
      description: 'Developed and maintained multiple client projects, focusing on performance optimization and user experience.',
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Redis']
    },
    {
      title: 'Frontend Developer',
      company: 'Digital Agency',
      period: '2019 - 2020',
      description: 'Created responsive web interfaces and collaborated with designers to implement pixel-perfect designs.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Sass']
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Computer Science',
      school: 'University of Technology',
      period: '2015 - 2019',
      description: 'Graduated with honors, specialized in software engineering and web development.'
    }
  ];

  const skills = [
    'JavaScript/TypeScript', 'React/Vue.js', 'Node.js', 'Python', 'SQL', 'MongoDB',
    'AWS', 'Docker', 'Git', 'CI/CD', 'REST APIs', 'GraphQL'
  ];

  return (
    <div className="space-y-8">
      {/* Personal Information */}
      <AnimatedContent distance={30} direction="vertical" duration={0.6}>
        <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white text-2xl">Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 text-slate-300">
                <Mail size={18} className="text-purple-400" />
                <span>your.email@example.com</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <Phone size={18} className="text-purple-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <MapPin size={18} className="text-purple-400" />
                <span>San Francisco, CA</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <Globe size={18} className="text-purple-400" />
                <span>yourwebsite.com</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </AnimatedContent>

      {/* Experience */}
      <AnimatedContent distance={30} direction="vertical" delay={0.2} duration={0.6}>
        <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white text-2xl">Professional Experience</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {experience.map((exp, index) => (
              <AnimatedContent
                key={exp.title}
                distance={20}
                direction="vertical"
                delay={0.3 + index * 0.1}
              >
                <div className="border-l-2 border-purple-500/50 pl-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Calendar size={16} />
                      <span className="text-sm">{exp.period}</span>
                    </div>
                  </div>
                  <p className="text-purple-400 font-medium">{exp.company}</p>
                  <p className="text-slate-300 leading-relaxed">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-purple-600/20 text-purple-300">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </AnimatedContent>
            ))}
          </CardContent>
        </Card>
      </AnimatedContent>

      {/* Education */}
      <AnimatedContent distance={30} direction="vertical" delay={0.4} duration={0.6}>
        <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white text-2xl">Education</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {education.map((edu, index) => (
              <AnimatedContent
                key={edu.degree}
                distance={20}
                direction="vertical"
                delay={0.5 + index * 0.1}
              >
                <div className="border-l-2 border-purple-500/50 pl-6 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Calendar size={16} />
                      <span className="text-sm">{edu.period}</span>
                    </div>
                  </div>
                  <p className="text-purple-400 font-medium">{edu.school}</p>
                  <p className="text-slate-300">{edu.description}</p>
                </div>
              </AnimatedContent>
            ))}
          </CardContent>
        </Card>
      </AnimatedContent>

      {/* Skills */}
      <AnimatedContent distance={30} direction="vertical" delay={0.6} duration={0.6}>
        <Card className="bg-slate-800/50 backdrop-blur-sm border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white text-2xl">Technical Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <AnimatedContent
                  key={skill}
                  distance={10}
                  direction="vertical"
                  delay={0.7 + index * 0.05}
                >
                  <Badge
                    variant="outline"
                    className="bg-slate-700/50 text-slate-300 border-slate-600 hover:bg-purple-600/20 hover:text-purple-300 hover:border-purple-500/50 transition-all duration-300"
                  >
                    {skill}
                  </Badge>
                </AnimatedContent>
              ))}
            </div>
          </CardContent>
        </Card>
      </AnimatedContent>
    </div>
  );
};

export default CvContent;
