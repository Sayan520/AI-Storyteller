import { useState, useEffect } from "react";

const NavBar = ({ sections }: { sections: string[] }) => {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      sections.forEach((section) => {
        const element = document.getElementById(section.toLowerCase());
        if (element) {
          const offsetTop = element.offsetTop - 100; // Adjust for nav height
          const offsetBottom = offsetTop + element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section.toLowerCase());
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 50,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-green-900 text-yellow-300 py-4 shadow-lg z-50">
      <ul className="flex justify-center space-x-8 text-lg font-semibold uppercase">
        {sections.map((section) => (
          <li
            key={section}
            onClick={() => scrollToSection(section)}
            className={`cursor-pointer transition-all duration-300 hover:text-yellow-500 hover:scale-110 ${
              activeSection === section
                ? "text-yellow-500 scale-110 underline"
                : ""
            }`}
          >
            {section}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavBar;
