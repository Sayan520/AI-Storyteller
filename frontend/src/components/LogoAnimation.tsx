import { useEffect, useState } from "react";
import { Parallax } from "react-scroll-parallax";

interface LogoAnimationProps {
  onAnimationEnd: () => void;
}

const LogoAnimation = ({ onAnimationEnd }: LogoAnimationProps) => {
  const [animation, setAnimation] = useState({
    showLetters: false,
    highlightLetters: false,
    showFeather: false,
    featherLands: false,
    vibrantBg: false,
    showStoryteller: false,
    showAI: false,
  });

  const [letterColors, setLetterColors] = useState<boolean[]>(Array(11).fill(false)); // 11 letters in "STORYTELLER"
  const [welcomeLetterColors, setWelcomeLetterColors] = useState<boolean[]>(Array(10).fill(false)); // 10 letters in "WELCOME TO"

  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const setStateWithDelay = (key: keyof typeof animation, delay: number) => {
      timeouts.push(setTimeout(() => setAnimation(prev => ({ ...prev, [key]: true })), delay));
    };

    setStateWithDelay("showLetters", 400);
    setStateWithDelay("highlightLetters", 1000);
    setStateWithDelay("showFeather", 800);
    setStateWithDelay("featherLands", 3000);
    setStateWithDelay("vibrantBg", 3500);
    setStateWithDelay("showStoryteller", 3000);
    setStateWithDelay("showAI", 3500);


    const lettersWelcome = "WELCOME TO".split("").map(char => (char === " " ? "\u00A0" : char));
    lettersWelcome.forEach((_, index) => {
      timeouts.push(
        setTimeout(() => {
          setWelcomeLetterColors(prev => {
            const newColors = [...prev];
            newColors[index] = true;
            return newColors;
          });
        }, index * 200) // Controls the speed of the green fill effect
      );
    });

    // End the first screen sooner — right after "STORYTELLER" finishes animating
    timeouts.push(setTimeout(onAnimationEnd, 5000));
    
    // Apply a smooth letter transition from yellow to green after AI appears
    if (animation.showAI) {
      const lettersStoryteller = "STORYTELLER".split("");
      lettersStoryteller.forEach((_, index) => {
        timeouts.push(
          setTimeout(() => {
            setLetterColors(prev => {
              const newColors = [...prev];
              newColors[index] = true;
              return newColors;
            });
          }, 2000 + index * 100)
        );
      });
    }

    return () => timeouts.forEach(clearTimeout);
  }, [onAnimationEnd, animation.showAI]); // Trigger letter transition when AI appears
  
  const lettersWelcome = "WELCOME TO".split("").map(char => (char === " " ? "\u00A0" : char));
  const lettersStoryteller = "STORYTELLER".split("");

  return (
    <div
      className={`flex items-center justify-center h-screen overflow-hidden transition-all duration-1000 ease-in-out ${
        animation.vibrantBg ? "bg-yellow-400" : "bg-yellow-300"
      }  px-4 sm:px-8 md:px-16 lg:px-24 py-8 sm:py-10 md:py-16`}
    >
      {/* Feather Animation */}
      {animation.showFeather && (
        <Parallax speed={-10} className="absolute">
          <img
            src="/assets/logo.png"
            alt="Feather Logo"
            className= {`w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 transition-transform duration-[1800ms] ease-in-out ${
              animation.featherLands
                ? "sm:translate-x-[-200px] md:translate-x-[-400px] xl:translate-x-[-540px] translate-y-0 opacity-100 scale-100"
                : "translate-x-[530px] translate-y-[-100px] opacity-0 scale-50"
            }`}
          />
        </Parallax>
      )}

      {/* AI STORYTELLER with Cinzel Font */}
      <Parallax speed={5} className="relative">
        <div className="flex justify-center items-center text-center px-4 sm:px-8 max-w-[100%] mx-auto">
          {/* AI Appears */}
          {animation.showAI && (
              <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-green-900 tracking-wide font-cinzel transition-all duration-1000 opacity-100 translate-y-0">
              AI
            </span>
          )}

          {/* Space */}
          {animation.showAI && <span className="w-2 sm:w-4 md:w-6 lg:w-8"></span>}

          {/* STORYTELLER Animation */}
          {lettersStoryteller.map((letter, index) => (
            <span
              key={index}
              className={`relative inline-flex items-center justify-center transition-all duration-1000 ease-in-out text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-wide font-cinzel ${
                animation.showLetters
                  ? "translate-y-0 opacity-100 text-green-900"
                  : "translate-y-10 opacity-0 text-yellow-500"
              } ${letterColors[index] ? "text-green-900" : "text-yellow-100"}`}
              style={{
                transitionDelay: animation.showAI ? `${index * 25}ms` : `${index * 100}ms`,
                marginRight: letter === " " ? "1rem" : "0.5rem",
                letterSpacing: letter === " " ? "normal" : "0.3rem",
              }}
            >
              {animation.showStoryteller ? (
                letter
              ) : (
                <span
                  className={`transition-colors duration-500 ${
                    welcomeLetterColors[index] ? "text-green-900" : "text-yellow-500"
                  }`}
                >
                  {lettersWelcome[index] || ""}
                </span>
              )
              }
            </span>
          ))}
        </div>
      </Parallax>
    </div>
  );
};

export default LogoAnimation;
