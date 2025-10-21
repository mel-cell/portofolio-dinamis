import React, { useState, useEffect } from "react";
import { Input } from "~/components/ui/input";
import AnimatedList from "~/components/AnimatedList";
import { ScrollArea } from "~/components/ui/scroll-area";

interface SearchBarNavProps {
  onEnter?: (query: string) => void;
}

const SearchBarNav: React.FC<SearchBarNavProps> = ({ onEnter }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredItems, setFilteredItems] = useState<string[]>([]);
  const [showScrollArea, setShowScrollArea] = useState(false);

  const allItems = [
    "Home",
    "About Me",
    "Projects",
    "CV",
    "Full-Stack Developer",
    "AI",
    "DevOps",
    "UI/UX Design",
  ];

  // Show scroll area after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowScrollArea(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredItems(allItems);
    } else {
      const filtered = allItems.filter((item) =>
        item.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredItems(filtered);
    }
  }, [searchQuery]);

  const handleItemSelect = (item: string, index: number) => {
    console.log("Selected:", item);
    // Handle navigation or action here
  };

  return (
    <div className="w-full">
      <Input
        placeholder="Search Navigation Keyworld.."
        className="w-xl h-10 rounded-2xl"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onFocus={() => setShowScrollArea(true)}
        onBlur={() => setShowScrollArea(false)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && onEnter) {
            onEnter(searchQuery);
          }
        }}
      />

      {/* Scroll Area with fade-in animation */}
      <div
        className={`mt-2 transition-all duration-700 ease-out ${
          showScrollArea
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <ScrollArea className="h-38 w-xl rounded-md p-2">
          <AnimatedList
            items={filteredItems}
            onItemSelect={handleItemSelect}
            showGradients={false}
            enableArrowNavigation={true}
            className="w-full text-gray-900"
            itemClassName="bg-white"
            displayScrollbar={true}
            enableItemOpacityGradient={true}
          />
        </ScrollArea>
      </div>
    </div>
  );
};

export default SearchBarNav;
