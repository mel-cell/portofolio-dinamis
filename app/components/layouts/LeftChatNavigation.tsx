import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Home, User, Briefcase, FileText } from "lucide-react";
import ClickSpark from "~/components/ClickSpark";
import AnimatedContent from "~/components/AnimatedContent";
import AnimatedName from "~/components/animated/AnimatedName";
import SearchBarNav from "~/components/SearchBarNav";
import { Badge } from "~/components/ui/badge";

const LeftChatNavigation: React.FC = () => {
  const location = useLocation();
  const [showBadges, setShowBadges] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const navigationItems = [
    { id: "home", text: "Home", icon: Home, route: "/" },
    { id: "about", text: "About Me", icon: User, route: "/about" },
    { id: "projects", text: "Projects", icon: Briefcase, route: "/projects" },
    { id: "cv", text: "CV", icon: FileText, route: "/cv" },
  ];

  // Show badges after 11 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBadges(true);
    }, 11599);

    return () => clearTimeout(timer);
  }, []);

  // Handle Ctrl + / to toggle search
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === "/") {
        event.preventDefault();
        setShowSearch((prev) => !prev);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="h-full bg-white p-6 flex flex-col">
      <div className="flex-1 flex items-center justify-center mb-6">
        <div className="text-start max-w-full space-y-3">
          {/* Top Badges */}
          <div className="flex justify-start gap-2 overflow-hidden">
            <div
              className={`transform transition-all duration-700 ease-out ${
                showBadges
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-full opacity-0"
              }`}
              style={{ transitionDelay: "0ms" }}
            >
              <Badge variant="secondary" className="text-xs">
                Full-Stack Developer
              </Badge>
            </div>
            <div
              className={`transform transition-all duration-700 ease-out ${
                showBadges
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-full opacity-0"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              <Badge variant="secondary" className="text-xs">
                Ai
              </Badge>
            </div>
          </div>

          {/* Animated Name */}
          <AnimatedContent distance={30} direction="horizontal" duration={0.8}>
            <AnimatedName className="w-full" cursorClassName="text-gray-600" />
          </AnimatedContent>

          {/* Bottom Badges */}
          <div className="flex justify-between space-x-2">
            <div className="overflow-hidden">
              <div
                className={`transform transition-all duration-700 ease-out ${
                  showBadges
                    ? "translate-y-0 opacity-100"
                    : "translate-y-full opacity-0"
                }`}
                style={{ transitionDelay: "200ms" }}
              >
                <Badge
                  variant="outline"
                  className="text-xs bg-red-500 border-none text-white"
                >
                  Crtl + /
                </Badge>
                <span className="opacity-25 font-light">
                  {" "}
                  - click key this to open navigation
                </span>
              </div>
            </div>
            <div className="flex space-x-2 overflow-hidden">
              <div
                className={`transform transition-all duration-700 ease-out ${
                  showBadges
                    ? "translate-y-0 opacity-100"
                    : "translate-y-full opacity-0"
                }`}
                style={{ transitionDelay: "300ms" }}
              >
                <Badge variant="outline" className="text-xs">
                  DevOps
                </Badge>
              </div>
              <div
                className={`transform transition-all duration-700 ease-out ${
                  showBadges
                    ? "translate-y-0 opacity-100"
                    : "translate-y-full opacity-0"
                }`}
                style={{ transitionDelay: "400ms" }}
              >
                <Badge variant="outline" className="text-xs">
                  UI/UX Design
                </Badge>
              </div>
            </div>
          </div>

          {/* SearchBarNav */}
          {showSearch && (
            <AnimatedContent distance={20} direction="vertical" duration={0.5}>
              <SearchBarNav onEnter={(query) => {
                if ((window as any).handleSearchEnter) {
                  (window as any).handleSearchEnter(query);
                }
              }} />
            </AnimatedContent>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeftChatNavigation;
