import React, { useState, useEffect } from "react";
// import AnimatedContent from "~/components/AnimatedContent";
import GlareHover from "../GlareHover";
import TiltedCard from "~/components/TiltedCard";
import { Code, Palette, Coffee, Heart, X, Maximize2 } from "lucide-react";
import AnimatedContent from "../AnimatedContent";

const AboutMe: React.FC = () => {
  const [currentCard, setCurrentCard] = useState(0);
  const [showCard1, setShowCard1] = useState(false);
  const [showCard2, setShowCard2] = useState(false); // KITA AKAN GUNAKAN INI UNTUK ANIMASI SLIDE IN
  const [showCard3, setShowCard3] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [cardsHidden, setCardsHidden] = useState(false);

  const contentAboutMe = {
    name: "Malvin",
    major: "Computer Science",
    job: "None",
    description:
      "Passionate full-stack developer with expertise in modern web technologies. I love creating beautiful, functional, and user-friendly applications.",
    skills: ["React", "TypeScript", "Node.js", "TailwindCSS", "Laravel", "Docker", "Python", "Linux", "Leader Ship", "Postgresql", "Manggodb", "SQL"],
    hobbies: ["Coding", "Gaming", "Music", "Reading", "Fotografer"],
    location: "Malang, East Java, ID",
  };

  const cards = [
    // ... (definitions kartu)
    {
      imageSrc:
        "https://i.pinimg.com/736x/3b/15/2e/3b152e2e380312f2a17d8460ef0f93c3.jpg",
      altText: "Main card",
      captionText: "WHO",
      containerHeight: "550px",
      containerWidth: "350px",
      imageHeight: "550px",
      imageWidth: "350px",
      rotateAmplitude: 12,
      scaleOnHover: 1.05,
      showMobileWarning: false,
      showTooltip: true,
      displayOverlayContent: true,
    },
    {
      imageSrc:
        "https://i.pinimg.com/736x/e8/f8/5e/e8f85edf067f466a70e56d846b8a83e6.jpg",
      altText: "Secondary card 1",
      captionText: "PASSION",
      containerHeight: "100px",
      containerWidth: "200px",
      imageHeight: "100px",
      imageWidth: "200px",
      rotateAmplitude: 8,
      scaleOnHover: 1.1,
      showMobileWarning: false,
      showTooltip: true,
      displayOverlayContent: false,
    },
    {
      imageSrc:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=600&fit=crop",
      altText: "Secondary card 2",
      captionText: "CODE",
      containerHeight: "300px",
      containerWidth: "200px",
      imageHeight: "300px",
      imageWidth: "200px",
      rotateAmplitude: 8,
      scaleOnHover: 1.1,
      showMobileWarning: false,
      showTooltip: true,
      displayOverlayContent: false,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCard((prev) => (prev + 1) % cards.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [cards.length]);

  useEffect(() => {
    // Timer 2 (0ms) akan langsung memicu showCard2=true saat mount
    const timer1 = setTimeout(() => setShowCard1(true), 200);
    const timer2 = setTimeout(() => setShowCard2(true), 0);
    const timer3 = setTimeout(() => setShowCard3(true), 300);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleExpand = () => {
    setIsExpanded(true);
    setTimeout(() => setCardsHidden(true), 300);
  };

  const handleClose = () => {
    setCardsHidden(false);
    setTimeout(() => setIsExpanded(false), 200);
  };

  return (
    <div className="space-y-8 relative">
      <style>{`
        @keyframes wave1 {
          0%, 100% { transform: translate(0, 0) rotate(-16deg); }
          25% { transform: translate(3px, -2px) rotate(-16deg); }
          50% { transform: translate(0, -4px) rotate(-16deg); }
          75% { transform: translate(-3px, -2px) rotate(-16deg); }
        }
        @keyframes wave2 {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-2px, -3px); }
          50% { transform: translate(0, -5px); }
          75% { transform: translate(2px, -3px); }
        }
        @keyframes wave3 {
          0%, 100% { transform: translate(0, 0) rotate(19deg); }
          25% { transform: translate(-3px, 2px) rotate(19deg); }
          50% { transform: translate(0, 4px) rotate(19deg); }
          75% { transform: translate(3px, 2px) rotate(19deg); }
        }
        .wave-animation-1 {
          animation: wave1 6s ease-in-out infinite;
        }
        .wave-animation-2 {
          animation: wave2 5s ease-in-out infinite;
        }
        .wave-animation-3 {
          animation: wave3 7s ease-in-out infinite;
        }


        @keyframes paper-float {
          0%, 100% {
            transform: rotate(-5deg); /* Rotasi ke kiri */
          }
          50% {
            transform: rotate(5deg);  /* Rotasi ke kanan */
          }
        }

        .animate-paper-float {
          animation: paper-float 5s ease-in-out infinite; /* 5s durasi, berulang tak terbatas */
        }
      `}</style>

      {/* About Me Card - slides from left to center of content area */}
      <div className="relative">
        <div
          className={`bg-black p-6 rounded-2xl transition-all duration-1000 ease-out ${
            isExpanded
              ? "relative left-1/2 -translate-x-90 rotate-0 w-[700px] z-30"
              : `absolute top-34 left-0 -rotate-7 w-auto z-10 
                 ${showCard2 ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`
          }`}
        >
          <div className="mb-2 space-x-1 flex items-center">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
              className="z-10 bg-red-500 hover:bg-red-600 text-white px-2.5 py-1 rounded-full transition-colors flex items-center justify-center"
              title="Close"
            >
              {isExpanded ? (
                <span className="text-xs text-red-600">.</span>
              ) : (
                <span className="text-xs text-red-600">.</span>
              )}
            </button>
            <span className="bg-yellow-300 text-yellow-300 px-2.5 py-1 rounded-full text-xs">
              ·
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleExpand();
              }}
              className="z-20 bg-green-400 hover:bg-green-500 text-white px-2.5 py-1 rounded-full transition-colors flex items-center justify-center"
              title="Expand"
            >
              {isExpanded ? (
                <span className="text-xs text-green-500">·</span>
              ) : (
                <span className="text-xs text-green-500">·</span>
              )}
            </button>
          </div>

          <div
            className="cursor-pointer"
            onClick={!isExpanded ? handleExpand : undefined}
          >
            <h2
              className={`font-bold text-white mb-2 transition-all duration-100 ${
                isExpanded ? "text-4xl" : "text-3xl"
              }`}
            >
              About Me
            </h2>

            <div className={`text-white transition-all duration-1000`}>
              {!isExpanded ? (
                <p>
                  Name : {contentAboutMe.name} <br />
                  Major : {contentAboutMe.major} <br />
                  Job : {contentAboutMe.job} <br />. . . . . .
                </p>
              ) : (
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                  <div className="space-y-2">
                    <p>
                      <strong>Name:</strong> {contentAboutMe.name}
                    </p>
                    <p>
                      <strong>Major:</strong> {contentAboutMe.major}
                    </p>
                    <p>
                      <strong>Job:</strong> {contentAboutMe.job}
                    </p>
                    <p>
                      <strong>Location:</strong> {contentAboutMe.location}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">About</h3>
                    <p className="text-gray-300">
                      {contentAboutMe.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {contentAboutMe.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="bg-purple-600 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">Hobbies</h3>
                    <div className="flex flex-wrap gap-2">
                      {contentAboutMe.hobbies.map((hobby, i) => (
                        <span
                          key={i}
                          className="bg-blue-600 px-3 py-1 rounded-full text-sm"
                        >
                          {hobby}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cards - hide when expanded */}
      <div
        className={`relative flex items-center justify-center ml-[5%] transition-all duration-300 ${
          cardsHidden ? "opacity-0" : "opacity-100 scale-100"
        } ${isExpanded ? "hidden" : ""}`}
      >
        <div
          className={`absolute -top-9 left-[22%] z-10 transform transition-all duration-700 ease-out ${showCard1 ? "opacity-100 translate-y-0 scale-100 wave-animation-1" : "opacity-0 -translate-y-8 scale-90"}`}
        >
          <TiltedCard {...cards[1]} />
        </div>
        <div
          className={`z-20 transition-all duration-700 ease-out ${showCard2 ? "opacity-100 translate-y-0 scale-100 wave-animation-2" : "opacity-0 translate-y-8 scale-95"}`}
        >
          <TiltedCard {...cards[0]} />
        </div>
        <div
          className={`absolute -bottom-20 right-[19%] z-10 transform transition-all duration-700 ease-out ${showCard3 ? "opacity-100 translate-y-0 scale-100 wave-animation-3" : "opacity-0 translate-y-8 scale-90"}`}
        >
          <TiltedCard {...cards[2]} />
        </div>
      </div>

      <div>

      </div>
      
      {/* arrow  */}
      <div className="absolute bottom-12 left-26 -rotate-6">
        <AnimatedContent
          distance={150}
          direction="vertical"
          reverse={true}
          duration={1}
          initialOpacity={0}
          animateOpacity
          scale={1.1}
          threshold={0.4}
          delay={1.5}
        >
          <img src="/public/arrow.webp" alt="arrow" className="w-40"></img>
        </AnimatedContent>
      </div>
    </div>
  );
};

export default AboutMe;
