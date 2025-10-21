import React from "react";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import ClickSpark from "~/components/ClickSpark";

const Header: React.FC = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/mel-cell", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/maulidani-brian-m-brina-melvino-38067133b/",
      label: "LinkedIn",
    },
    { icon: Instagram, href: "https://twitter.com", label: "Twitter" },
    { icon: Mail, href: "mailto:maulidanibrian@gmail.com", label: "Email" },
  ];

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-center">
      <div className="flex space-x-6">
        {socialLinks.map(({ icon: Icon, href, label }) => (
          <ClickSpark key={label} sparkColor="#8b5cf6" sparkCount={6}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-red-600 transition-colors duration-300 rounded-lg"
              aria-label={label}
            >
              <Icon size={24} />
            </a>
          </ClickSpark>
        ))}
      </div>
    </header>
  );
};

export default Header;
