import { useState } from "react";
import LogoAnimation from "./components/LogoAnimation";
import StoryScreen from "./components/StoryScreen";

const App = () => {
  const [showStoryScreen, setShowStoryScreen] = useState(false);

  return (
    <div className="relative w-full h-screen">
      {!showStoryScreen ? (
        <LogoAnimation onAnimationEnd={() => setShowStoryScreen(true)} />
      ) : (
        <StoryScreen />
      )}
    </div>
  );
};

export default App;
