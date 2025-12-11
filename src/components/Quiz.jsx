import { useState } from "react";

export default function Quiz({ onClose, onComplete }) {
  const questions = [
    {
      q: "What does HCI stand for?",
      opts: ["Human-Computer Interaction", "High-Computer Integration", "Human-Content Interaction"],
      a: 0,
    },
    {
      q: "Which is a usability heuristic?",
      opts: ["Visibility of system status", "Infinite scrolling", "Random layout"],
      a: 0,
    },
    {
      q: "Which approach reduces cognitive load?",
      opts: ["Recognition over recall", "Forcing recall always", "Adding more menus"],
      a: 0,
    },
  ];

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function submit() {
    if (selected === null) return alert("Pilih jawaban dulu.");
    if (selected === questions[index].a) setScore((s) => s + 1);
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setSelected(null);
    } else {
      setFinished(true);
      const percent = Math.round(((score + (selected === questions[index].a ? 1 : 0)) / questions.length) * 100);
      onComplete(percent);
    }
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8">
        <div className="flex justify-between items-start mb-6">
          <h3 className="text-2xl font-bold text-gray-800">Quiz Time ✍️</h3>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 text-xl font-bold transition-colors"
          >
            ✕
          </button>
        </div>

        {!finished ? (
          <div>
            {/* Progress Indicator */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>Question {index + 1} of {questions.length}</span>
                <span>{Math.round(((index) / questions.length) * 100)}% Complete</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  style={{ width: `${((index) / questions.length) * 100}%` }}
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                />
              </div>
            </div>

            {/* Question */}
            <div className="mb-6">
              <div className="text-lg font-bold text-gray-800 leading-relaxed">
                {questions[index].q}
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {questions[index].opts.map((opt, i) => (
                <label
                  key={i}
                  className={`block p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                    selected === i 
                      ? "border-indigo-600 bg-indigo-50 shadow-md" 
                      : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center">
                    <input
                      type="radio"
                      name="opt"
                      className="mr-3 w-4 h-4 text-indigo-600"
                      checked={selected === i}
                      onChange={() => setSelected(i)}
                    />
                    <span className="text-base text-gray-800">{opt}</span>
                  </div>
                </label>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button 
                onClick={() => { setIndex(Math.max(0, index-1)); setSelected(null); }} 
                disabled={index === 0}
                className="px-6 py-3 border-2 border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                ← Previous
              </button>
              <button 
                onClick={submit} 
                className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg hover:shadow-xl transition-all"
              >
                {index + 1 === questions.length ? "Finish" : "Next →"}
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="text-6xl mb-4">🎉</div>
            <div className="text-3xl font-bold text-gray-800 mb-2">
              Score: {score}/{questions.length}
            </div>
            <div className="text-lg text-gray-600 mb-8">
              {score === questions.length ? "Perfect! Well done!" : "Good effort! Keep practicing."}
            </div>
            <div className="text-sm text-gray-500 mb-6">Progress has been updated.</div>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => { restart(); }} 
                className="px-6 py-3 border-2 border-indigo-600 text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-all"
              >
                Retake Quiz
              </button>
              <button 
                onClick={onClose} 
                className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg hover:shadow-xl transition-all"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}