import { useState, useEffect } from "react";

interface TypewriterProps {
  text: string;
}

const TypewriterEffect: React.FC<TypewriterProps> = ({ text }) => {
  const [displayedText, setDisplayedText] = useState("");
  const words = text.split(" ");
  const typingSpeed = 100; // Adjust speed

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < words.length) {
        setDisplayedText((prev) => prev + words[index] + " ");
        index++;
      } else {
        clearInterval(interval);
      }
    }, typingSpeed);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <p
      className="
        text-base
        sm:text-lg
        md:text-xl
        lg:text-2xl
        font-medium
        leading-relaxed
        text-green-900
        px-4
        sm:px-6
        md:px-8
        text-center
      "
    >
      {displayedText}
      <span className="animate-blink">|</span>
    </p>
  );
};

export default TypewriterEffect;
