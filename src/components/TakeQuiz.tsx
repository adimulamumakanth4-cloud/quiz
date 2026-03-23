import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, CheckCircle2, XCircle, ChevronRight } from "lucide-react";
import { Quiz } from "../types";

export default function TakeQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [userName, setUserName] = useState("");
  const [showNameInput, setShowNameInput] = useState(true);

  useEffect(() => {
    fetch(`/api/quizzes/${id}`)
      .then((res) => res.json())
      .then((data) => setQuiz(data));
  }, [id]);

  const handleNext = () => {
    if (selectedOpt === null) return;

    const newAnswers = [...answers, selectedOpt];
    setAnswers(newAnswers);
    setSelectedOpt(null);

    if (currentIdx < (quiz?.questions.length || 0) - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      finishQuiz(newAnswers);
    }
  };

  const finishQuiz = async (finalAnswers: number[]) => {
    if (!quiz) return;
    
    const score = finalAnswers.reduce((acc, curr, idx) => {
      return curr === quiz.questions[idx].correctAnswer ? acc + 1 : acc;
    }, 0);

    await fetch("/api/results", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        quizId: quiz.id,
        score,
        total: quiz.questions.length,
        userName,
      }),
    });

    setIsFinished(true);
  };

  if (!quiz) return <div className="p-12 text-center">Loading...</div>;

  if (showNameInput) {
    return (
      <div className="max-w-md mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 rounded-3xl text-center space-y-6"
        >
          <h2 className="text-2xl font-bold">Ready to start?</h2>
          <p className="text-zinc-500">Enter your name to begin the quiz.</p>
          <input
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="input-field text-center"
            placeholder="Your Name"
            autoFocus
          />
          <button
            disabled={!userName.trim()}
            onClick={() => setShowNameInput(false)}
            className="btn-primary w-full"
          >
            Start Quiz
          </button>
        </motion.div>
      </div>
    );
  }

  if (isFinished) {
    const score = answers.reduce((acc, curr, idx) => {
      return curr === quiz.questions[idx].correctAnswer ? acc + 1 : acc;
    }, 0);
    const percentage = Math.round((score / quiz.questions.length) * 100);

    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-12 rounded-[3rem] text-center space-y-8"
        >
          <div className="relative inline-block">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-zinc-100"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={552.92}
                strokeDashoffset={552.92 - (552.92 * percentage) / 100}
                className="text-indigo-600 transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-zinc-900">{percentage}%</span>
              <span className="text-sm font-medium text-zinc-500 uppercase tracking-widest">Score</span>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-2">Great job, {userName}!</h2>
            <p className="text-zinc-500">
              You got {score} out of {quiz.questions.length} questions correct.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate("/")} className="btn-secondary">
              Back to Home
            </button>
            <button onClick={() => navigate(`/results/${quiz.id}`)} className="btn-primary">
              View Leaderboard
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentIdx];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-8 flex items-center justify-between">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft size={20} />
          Exit
        </button>
        <div className="text-sm font-bold text-zinc-400 uppercase tracking-widest">
          Question {currentIdx + 1} / {quiz.questions.length}
        </div>
      </div>

      <div className="w-full bg-zinc-200 h-2 rounded-full mb-12 overflow-hidden">
        <motion.div
          className="bg-indigo-600 h-full"
          initial={{ width: 0 }}
          animate={{ width: `${((currentIdx + 1) / quiz.questions.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-8"
        >
          <h2 className="text-3xl font-bold text-zinc-900 leading-tight">
            {currentQuestion.text}
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {currentQuestion.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedOpt(idx)}
                className={`group flex items-center justify-between p-6 rounded-2xl border-2 transition-all text-left ${
                  selectedOpt === idx
                    ? "border-indigo-600 bg-indigo-50"
                    : "border-zinc-100 bg-white hover:border-zinc-300"
                }`}
              >
                <span className={`text-lg font-medium ${selectedOpt === idx ? "text-indigo-900" : "text-zinc-700"}`}>
                  {opt}
                </span>
                {selectedOpt === idx && (
                  <CheckCircle2 className="text-indigo-600" size={24} />
                )}
              </button>
            ))}
          </div>

          <div className="flex justify-end pt-4">
            <button
              disabled={selectedOpt === null}
              onClick={handleNext}
              className="btn-primary flex items-center gap-2"
            >
              {currentIdx === quiz.questions.length - 1 ? "Finish" : "Next Question"}
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
