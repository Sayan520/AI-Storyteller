import { useState, useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import StoryChatWindow from "./StoryChatWindow";

const StoryScreen = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const [brighten, setBrighten] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [showChat, setShowChat] = useState(false);

  const { scrollYProgress } = useScroll();
  const parallax = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  const bgParallax = useTransform(parallax, (value) => value * -250);
  const textParallax = useTransform(parallax, (value) => value * -60);

  useEffect(() => {
    const timeouts = [
      setTimeout(() => setFadeIn(true), 500),
      setTimeout(() => setBrighten(true), 1500),
    ];
    return () => timeouts.forEach(clearTimeout);
  }, []);

  const heading = "UNLEASH YOUR IMAGINATION".split("");

  const handleGenerate = () => {
    if (prompt.trim()) setShowChat(true);
  };

  const handleReset = () => {
    setPrompt("");
    setShowChat(false);
  };

  return (
    <motion.div
      style={{ backgroundPositionY: bgParallax.get() }}
      className={`flex flex-col items-center justify-center min-h-screen transition-all duration-1000 ease-in-out dynamic-bg ${
        fadeIn ? "opacity-100 scale-100" : "opacity-0 scale-95"
      } ${brighten ? "bg-yellow-400" : "bg-yellow-300"} ${
        isFocused ? "bg-yellow-500" : ""
      }`}
    >
      <motion.h1
        style={{ y: textParallax.get() }}
        className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-wide mb-8 text-green-900 flex flex-wrap justify-center"
      >
        {heading.map((letter, index) => (
          <motion.span
            key={index}
            className={`transition-all duration-700 ease-in-out transform ${
              brighten ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            } delay-${index * 50} ${letter === " " ? "mx-2" : ""} hover:text-yellow-500 hover:scale-110 hover:shadow-xl`}
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            {letter}
          </motion.span>
        ))}
      </motion.h1>

      <motion.p
        style={{ y: textParallax.get() }}
        className={`text-sm sm:text-lg md:text-xl lg:text-xl uppercase tracking-[0.3em] text-green-700 mb-4 transition-all duration-1000 ease-in-out ${
          fadeIn ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
        }`}
      >
        S T O R I E S &nbsp; A S &nbsp; U N I Q U E &nbsp; A S &nbsp; Y O U &nbsp; A R E !
      </motion.p>

      <motion.div
        style={{ y: textParallax.get() }}
        className="relative w-full max-w-lg"
      >
        <div className="relative w-full max-w-lg mx-auto">
          <input
            type="text"
            placeholder="Write your story prompt in up to 200 words"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className={`w-full pr-14 px-6 py-4 pr-20 md:pr-16 sm:pr-14 rounded-full bg-gray-200 text-green-900 placeholder-green-700 text-center shadow-lg transition-all duration-500 ease-in-out 
              focus:outline-none focus:ring-4 focus:ring-yellow-600 
              ${isFocused ? "bg-yellow-300 scale-110 shadow-2xl" : "scale-100"} mt-4`}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          <button
            onClick={handleGenerate}
            className={`absolute right-4 top-1/2 transform -translate-y-1/3 text-green-700 text-4xl transition-all duration-500 ease-in-out ${
              isFocused ? "right-2 scale-125 text-yellow-500" : "right-4 scale-100"
            } hover:scale-105 hover:text-yellow-400 hover:shadow-xl`}
            style={{ textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5)" }}
          >
            ➔
          </button>
        </div>
      </motion.div>

      {showChat && <StoryChatWindow prompt={prompt} onReset={handleReset} />}
    </motion.div>
  );
};

export default StoryScreen;
