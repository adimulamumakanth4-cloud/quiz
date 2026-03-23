import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Plus, Play, Trophy, BookOpen } from "lucide-react";
import { Quiz } from "../types";

export default function Home() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/quizzes")
      .then((res) => res.json())
      .then((data) => {
        setQuizzes(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 mb-2">
            Welcome to QuizMaster
          </h1>
          <p className="text-zinc-500 text-lg">
            Challenge yourself or create your own quizzes.
          </p>
        </div>
        <Link to="/create" className="btn-primary flex items-center gap-2 w-fit">
          <Plus size={20} />
          Create Quiz
        </Link>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 bg-zinc-200 animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz, index) => (
            <motion.div
              key={quiz.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-indigo-600 mb-4">
                  <BookOpen size={18} />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    {quiz.questions.length} Questions
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{quiz.title}</h3>
                <p className="text-zinc-600 text-sm mb-6 line-clamp-2">
                  {quiz.description}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  to={`/quiz/${quiz.id}`}
                  className="flex-1 btn-primary py-2 text-sm flex items-center justify-center gap-2"
                >
                  <Play size={16} />
                  Start
                </Link>
                <Link
                  to={`/results/${quiz.id}`}
                  className="p-2 text-zinc-500 hover:text-indigo-600 transition-colors"
                  title="View Leaderboard"
                >
                  <Trophy size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
