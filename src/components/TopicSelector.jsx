import { useState } from "react";

function TopicSelector({ onStart }) {
  let [topic, setTopic] = useState("JavaScript");
  let [difficulty, setDifficulty] = useState("Easy");

  let topics = ["JavaScript", "React", "CSS", "HTML", "Node JS"];
  let difficulties = ["Easy", "Medium", "Hard"];

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-2xl max-w-md w-full text-center">
        <h1 className="text-4xl font-bold text-blue-400 mb-2">
           AI Interview Prep
        </h1>
        <p className="text-gray-400 mb-8">
          Practice real interview questions with AI feedback!
        </p>

        {/* Topic Selection */}
        <p className="text-left text-gray-300 mb-2 font-semibold">
          Select Topic:
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {topics.map((t) => (
            <button
              key={t}
              onClick={() => setTopic(t)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                topic === t
                  ? "bg-blue-500 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Difficulty Selection */}
        <p className="text-left text-gray-300 mb-2 font-semibold">
          Select Difficulty:
        </p>
        <div className="flex gap-2 mb-8">
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`px-4 py-2 rounded-lg font-semibold transition flex-1 ${
                difficulty === d
                  ? d === "Easy"
                    ? "bg-green-500 text-white"
                    : d === "Medium"
                      ? "bg-yellow-500 text-white"
                      : "bg-red-500 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Start Button */}
        <button
          onClick={() => onStart(topic, difficulty)}
          className="bg-blue-500 text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-blue-600 w-full transition"
        >
          Start Interview! 
        </button>
      </div>
    </div>
  );
}

export default TopicSelector;
