import React from 'react';
import Header from './Header';
import LeftChatNavigation from './LeftChatNavigation';

interface PortfolioLayoutProps {
  children: React.ReactNode;
}

const PortfolioLayout: React.FC<PortfolioLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-white text-black">
      <Header />
      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Chat Navigation */}
        <div className="w-1/2  border-gray-200">
          <LeftChatNavigation />
        </div>

        {/* Right Content Area */}
        <div className="w-1/2 overflow-hidden">
          <div className="h-full overflow-y-auto p-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioLayout;
