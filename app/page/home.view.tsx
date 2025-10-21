import React, { useState } from "react";
import AboutMe from "~/components/layouts/AboutMe";
import ProjectList from "~/components/layouts/ProjectList";
import CvContent from "~/components/layouts/CvContent";

const HomeView: React.FC = () => {
  const [activeComponent, setActiveComponent] = useState<'home' | 'about' | 'projects' | 'cv'>('home');

  const handleSearchEnter = (query: string) => {
    const lowerQuery = query.toLowerCase().trim();
    if (lowerQuery.startsWith('abo') || lowerQuery.includes('about') || lowerQuery.includes('melvin') || lowerQuery.includes('?')) {
      setActiveComponent('about');
    } else if (lowerQuery.startsWith('pro') || lowerQuery.includes('project')) {
      setActiveComponent('projects');
    } else if (lowerQuery.startsWith('cv') || lowerQuery.includes('resume')) {
      setActiveComponent('cv');
    } else {
      setActiveComponent('home');
    }
  };

  // Expose handleSearchEnter to parent via window or context
  React.useEffect(() => {
    (window as any).handleSearchEnter = handleSearchEnter;
  }, []);

  const renderComponent = () => {
    switch (activeComponent) {
      case 'about':
        return <AboutMe />;
      case 'projects':
        return <ProjectList />;
      case 'cv':
        return <CvContent />;
      default:
        return (
          <div className="text-center">
            <p className="text-gray-600 opacity-25">
              Press Crt + / to look some interesting things
            </p>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="w-full">
        {renderComponent()}
      </div>
    </div>
  );
};

export default HomeView;
