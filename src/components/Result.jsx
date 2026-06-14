function Result({ score, total, onRestart }) {
  let percentage = Math.round((score / total) * 100);

  function getMessage() {
    if (percentage >= 80)
      return { text: "Outstanding! 🏆", color: "text-green-400" };
    if (percentage >= 60)
      return { text: "Good Job! 😊", color: "text-blue-400" };
    if (percentage >= 40)
      return { text: "Keep Practicing! 💪", color: "text-yellow-400" };
    return { text: "Don't Give Up! 🔥", color: "text-red-400" };
  }

  let message = getMessage();

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-2xl max-w-md w-full text-center">
        <h1 className="text-4xl font-bold text-white mb-2">
          Interview Complete! 🎉
        </h1>
        <p className={`text-2xl font-bold mb-6 ${message.color}`}>
          {message.text}
        </p>

        {/* Score Circle */}
        <div className="bg-gray-700 rounded-full w-40 h-40 flex items-center justify-center mx-auto mb-6">
          <div>
            <p className="text-4xl font-bold text-white">{percentage}%</p>
            <p className="text-gray-400 text-sm">
              {score}/{total}
            </p>
          </div>
        </div>

        {/* Score breakdown */}
        <div className="bg-gray-700 rounded-xl p-4 mb-6">
          {percentage >= 80 && (
            <p className="text-green-400">✅ Ready for interviews!</p>
          )}
          {percentage >= 60 && percentage < 80 && (
            <p className="text-blue-400">📚 Almost there — keep practicing!</p>
          )}
          {percentage < 60 && (
            <p className="text-yellow-400">
              💪 Practice more and you'll get there!
            </p>
          )}
        </div>

        <button
          onClick={onRestart}
          className="bg-blue-500 text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-blue-600 w-full transition"
        >
          Try Again! 🔄
        </button>
      </div>
    </div>
  );
}

export default Result;
