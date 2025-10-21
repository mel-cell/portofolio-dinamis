"use client";

import React, { useState, useEffect } from "react";

interface AnimatedNameProps {
  className?: string;
  cursorClassName?: string;
}

const AnimatedName: React.FC<AnimatedNameProps> = ({
  className = "",
  cursorClassName = "text-gray-600",
}) => {
  const [hiText, setHiText] = useState("");
  const [myNameText, setMyNameText] = useState("");
  const [currentName, setCurrentName] = useState("");
  const [portfolioText, setPortfolioText] = useState("");
  const [cursorBlink, setCursorBlink] = useState(true);

  const names = ["Mel !", "Mellow ?", "Melvin !!"];

  // Cursor blink effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorBlink((prev) => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  // Main typing animation
  useEffect(() => {
    const typeText = (
      text: string,
      setter: React.Dispatch<React.SetStateAction<string>>,
    ): Promise<void> => {
      return new Promise((resolve) => {
        let i = 0;
        setter(""); // Reset text
        const typeInterval = setInterval(() => {
          if (i < text.length) {
            setter(text.substring(0, i + 1));
            i++;
          } else {
            clearInterval(typeInterval);
            resolve();
          }
        }, 100);
      });
    };

    const deleteName = (length: number): Promise<void> => {
      return new Promise((resolve) => {
        let i = length;
        const deleteInterval = setInterval(() => {
          if (i > 0) {
            setCurrentName((prev) => prev.substring(0, i - 1));
            i--;
          } else {
            clearInterval(deleteInterval);
            resolve();
          }
        }, 80);
      });
    };

    const animate = async () => {
      // Jeda 2 detik lalu ketik "Hi, "
      await new Promise((resolve) => setTimeout(resolve, 1000));
      await typeText("/Hi", setHiText);

      // Jeda 5 detik lalu ketik "My name "
      await new Promise((resolve) => setTimeout(resolve, 1000));
      await typeText(", My name ", setMyNameText);

      // Jeda 1 detik lalu ketik "Mel"
      await new Promise((resolve) => setTimeout(resolve, 600));
      await typeText(names[0], setCurrentName);

      // Jeda 3 detik lalu ganti "Mellow"
      await new Promise((resolve) => setTimeout(resolve, 500));
      await deleteName(names[0].length);
      await new Promise((resolve) => setTimeout(resolve, 200));
      await typeText(names[1], setCurrentName);

      // Jeda 3 detik lalu ganti "Melvin"
      await new Promise((resolve) => setTimeout(resolve, 500));
      await deleteName(names[1].length);
      await new Promise((resolve) => setTimeout(resolve, 100));
      await typeText(names[2], setCurrentName);

      // Jeda 2 detik lalu ketik portfolio
      await new Promise((resolve) => setTimeout(resolve, 600));
      await typeText("Welcome to My Portfolio...", setPortfolioText);
    };

    animate();
  }, []);

  return (
    <div className={`${className}`}>
      <h1 className="text-5xl md:text-5xl lg:text-6xl font-semibold text-gray-800 tracking-tight">
        <span>{hiText}</span>
        <span>{myNameText}</span>
        <span className="text-red-600 italic">{currentName}</span>
        {!portfolioText && (
          <span
            className={`ml-1 ${cursorClassName} transition-opacity duration-100 ${
              cursorBlink ? "opacity-100" : "opacity-0"
            }`}
          >
            |
          </span>
        )}
      </h1>

      {portfolioText && (
        <h1 className="text-5xl md:text-5xl lg:text-6xl font-medium text-gray-800 tracking-tight mt-4">
          <span>{portfolioText}</span>
          <span
            className={`ml-1 ${cursorClassName} transition-opacity duration-100 ${
              cursorBlink ? "opacity-100" : "opacity-0"
            }`}
          >
            |
          </span>
        </h1>
      )}
    </div>
  );
};

export default AnimatedName;
