import { useState } from "react";
import TopicSelector from "./components/TopicSelector";
import Question from "./components/Question";
import Result from "./components/Result";
import "./index.css";

function App() {
  let [step, setStep] = useState("select"); // select, question, result
  let [topic, setTopic] = useState("");
  let [difficulty, setDifficulty] = useState("");
  let [score, setScore] = useState(0);
  let [questionNumber, setQuestionNumber] = useState(1);

  function startInterview(selectedTopic, selectedDifficulty) {
    setTopic(selectedTopic);
    setDifficulty(selectedDifficulty);
    setStep("question");
  }

  function handleNext(gained) {
    setScore(score + gained);
    if (questionNumber >= 5) {
      setStep("result");
    } else {
      setQuestionNumber(questionNumber + 1);
    }
  }

  function restart() {
    setStep("select");
    setScore(0);
    setQuestionNumber(1);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {step === "select" && <TopicSelector onStart={startInterview} />}
      {step === "question" && (
        <Question
          topic={topic}
          difficulty={difficulty}
          questionNumber={questionNumber}
          totalQuestions={5}
          onNext={handleNext}
        />
      )}
      {step === "result" && (
        <Result score={score} total={50} onRestart={restart} />
      )}
    </div>
  );
}

export default App;
