import { useState, useEffect } from "react";

function Question({
  topic,
  difficulty,
  questionNumber,
  totalQuestions,
  onNext,
}) {
  let [question, setQuestion] = useState("");
  let [answer, setAnswer] = useState("");
  let [feedback, setFeedback] = useState("");
  let [loading, setLoading] = useState(true);
  let [evaluating, setEvaluating] = useState(false);
  let [score, setScore] = useState(null);

  useEffect(() => {
    console.log("🔄 Question number changed to:", questionNumber);
    setQuestion("");
    setAnswer("");
    setFeedback("");
    setScore(null);
    setLoading(true);
    generateQuestion();
  }, [questionNumber]);

  async function generateQuestion() {
    try {
      // Get API key from .env
      const apiKey = import.meta.env.VITE_API_KEY;

      console.log("🔑 API Key exists?", !!apiKey);

      let response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey, // ✅ Use the variable here
          "anthropic-version": "2023-06-01", // ✅ Header is here, NOT in .env!
        },
        body: JSON.stringify({
          model: "claude-3-haiku-20240307",
          max_tokens: 200,
          messages: [
            {
              role: "user",
              content: `Generate ONE ${difficulty} level ${topic} interview question. 
                        Just write the question only — no explanation, no answer, no numbering.`,
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      let data = await response.json();
      console.log("✅ Question generated:", data.content[0].text);
      setQuestion(data.content[0].text);
      setLoading(false);
    } catch (error) {
      console.error("❌ Error:", error);
      // Different fallback questions
      const fallbackQuestions = [
        `What is your experience with ${topic}? (${difficulty} level)`,
        `Explain a ${difficulty} level concept in ${topic}.`,
        `How would you use ${topic} in a real project?`,
        `What are the best practices for ${topic}?`,
      ];
      setQuestion(
        fallbackQuestions[(questionNumber - 1) % fallbackQuestions.length],
      );
      setLoading(false);
    }
  }

  async function evaluateAnswer() {
    if (answer.trim() === "") {
      alert("Please write your answer!");
      return;
    }

    setEvaluating(true);

    try {
      const apiKey = import.meta.env.VITE_API_KEY;

      let response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey, // ✅ Use the variable here
          "anthropic-version": "2023-06-01", // ✅ Header is here!
        },
        body: JSON.stringify({
          model: "claude-3-haiku-20240307",
          max_tokens: 300,
          messages: [
            {
              role: "user",
              content: `Question: ${question}
                        
Student Answer: ${answer}

Evaluate this answer for a ${difficulty} ${topic} interview.
Respond in this exact format:
Score: [number out of 10]
Feedback: [2-3 sentences of feedback]`,
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      let data = await response.json();
      let text = data.content[0].text;
      let scoreMatch = text.match(/Score:\s*(\d+)/);
      let extractedScore = scoreMatch ? parseInt(scoreMatch[1]) : 5;
      let feedbackMatch = text.match(/Feedback:\s*(.+)/s);
      let extractedFeedback = feedbackMatch ? feedbackMatch[1].trim() : text;

      setScore(extractedScore);
      setFeedback(extractedFeedback);
      setEvaluating(false);
    } catch (error) {
      console.error("❌ Error:", error);
      setFeedback("Good attempt! Keep practicing!");
      setScore(5);
      setEvaluating(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl max-w-2xl w-full">
        <div className="flex justify-between items-center mb-6">
          <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
            {topic} • {difficulty}
          </span>
          <span className="text-gray-400">
            Question {questionNumber}/{totalQuestions}
          </span>
        </div>

        <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          ></div>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-400 text-lg">
              🤖 AI is generating question...
            </p>
          </div>
        ) : (
          <div>
            <p className="text-gray-300 text-sm mb-2">Question:</p>
            <p className="text-white text-xl font-semibold mb-6">{question}</p>

            {!feedback && (
              <div>
                <p className="text-gray-300 text-sm mb-2">Your Answer:</p>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your answer here..."
                  className="w-full bg-gray-700 text-white p-4 rounded-xl mb-4 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={evaluateAnswer}
                  disabled={evaluating}
                  className="bg-blue-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-600 w-full transition disabled:opacity-50"
                >
                  {evaluating ? "🤖 AI is evaluating..." : "Submit Answer"}
                </button>
              </div>
            )}

            {feedback && (
              <div>
                <div
                  className={`p-4 rounded-xl mb-4 ${
                    score >= 7
                      ? "bg-green-900"
                      : score >= 4
                        ? "bg-yellow-900"
                        : "bg-red-900"
                  }`}
                >
                  <p className="font-bold text-lg mb-2">
                    Score: {score}/10
                    {score >= 7 ? " 🎉" : score >= 4 ? " 😊" : " 💪"}
                  </p>
                  <p className="text-gray-300">{feedback}</p>
                </div>
                <button
                  onClick={() => onNext(score)}
                  className="bg-blue-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-600 w-full transition"
                >
                  {questionNumber >= totalQuestions
                    ? "See Results! 🏆"
                    : "Next Question ➡️"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Question;
