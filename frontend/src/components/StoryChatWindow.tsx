import { useState, useEffect, JSX } from "react";
import { motion } from "framer-motion";
import TypewriterEffect from "./TypewriterEffect";

const API_URL = import.meta.env.VITE_API_URL;

interface StoryChatWindowProps {
  prompt: string;
  onReset: () => void;
}

const genrePrefixes = [
  "Haunted",
  "Romantic",
  "Cosmic",
  "Mystic",
  "Cyber",
  "Forbidden",
  "Twisted",
  "Epic",
  "Lost",
  "Ancient",
  "Futuristic",
  "Shadowy",
  "Magical",
  "Post-Apocalyptic",
  "Dreamy",
  "Bloody",
  "Forgotten",
  "Parallel",
];

const randomSuffixes = [
  "Chronicles",
  "Saga",
  "Tale",
  "Legend",
  "Adventure",
  "Journey",
  "Whispers",
  "Dream",
  "Files",
  "Quest",
];

const StoryChatWindow = ({ prompt, onReset }: StoryChatWindowProps) => {
  const [loading, setLoading] = useState(true);
  const [story, setStory] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [storyTitle, setStoryTitle] = useState<JSX.Element | null>(null);

  useEffect(() => {
    fetchStory();
  }, []);

  const fetchStory = async () => {
    setLoading(true);
    setError(null);
    setStory(null);

    try {
      const response = await fetch(`${API_URL}/generate-story`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch story: ${response.statusText}`);
      }

      const generateStoryTitle = () => {
        const prefix =
          genrePrefixes[Math.floor(Math.random() * genrePrefixes.length)];
        const suffix =
          randomSuffixes[Math.floor(Math.random() * randomSuffixes.length)];
        return (
          <span className="flex items-center justify-center gap-2 flex-wrap">
            <img src="/assets/open-book.gif" alt="book" className="w-6 h-6 inline-block" />
            <span className="text-green-800 font-semibold text-lg">{`The ${prefix} ${suffix}`}</span>
            <img src="/assets/open-book.gif" alt="book" className="w-6 h-6 inline-block" />
          </span>
        );
      };

      setStoryTitle(generateStoryTitle());

      const data = await response.json();
      setStory(data.story);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center mt-6 w-full">
      {loading && (
        <div className="flex flex-col items-center mt-4">
          <div className="flex space-x-2">
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="w-4 h-4 bg-violet-500 border-2 border-white rounded-full shadow-lg"
                animate={{ y: [0, -14, 0], scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                  delay: index * 0.2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          <div className="w-64 max-w-md h-4 bg-gray-300 mt-2 overflow-hidden rounded-full shadow-md">
            <motion.div
              className="h-full bg-gradient-to-r from-violet-500 to-violet-700 shadow-lg"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </div>
        </div>
      )}

      {error && <div className="mt-4 text-red-600">⚠️ {error}</div>}

      {story && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "500px", opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", bounce: 0.3 }}
          className="mt-6 p-6 max-w-2xl bg-white/60 backdrop-blur-lg border border-white/30 rounded-lg shadow-2xl text-green-900 whitespace-pre-line overflow-y-auto"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="text-2xl font-extrabold text-green-800 tracking-wide mb-3"
          >
            {storyTitle}
          </motion.h2>

          <TypewriterEffect text={story} />
        </motion.div>
      )}
    </div>
  );
};

export default StoryChatWindow;
