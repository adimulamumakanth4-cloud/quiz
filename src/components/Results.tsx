import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { Trophy, ArrowLeft, User, Calendar } from "lucide-react";
import { QuizResult, Quiz } from "../types";

export default function Results() {
  const { id } = useParams();
  const [results, setResults] = useState<QuizResult[]>([]);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`/api/quizzes/${id}`).then((res) => res.json()),
      fetch(`/api/results/${id}`).then((res) => res.json()),
    ]).then(([quizData, resultsData]) => {
      setQuiz(quizData);
      setResults(resultsData.sort((a: QuizResult, b: QuizResult) => b.score - a.score));
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="p-12 text-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link
        to="/"
        className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 mb-8 transition-colors"
      >
        <ArrowLeft size={20} />
        Back to Home
      </Link>

      <div className="text-center mb-12">
        <div className="inline-flex p-4 bg-amber-100 text-amber-600 rounded-full mb-4">
          <Trophy size={40} />
        </div>
        <h1 className="text-4xl font-bold mb-2">{quiz?.title}</h1>
        <p className="text-zinc-500">Leaderboard & Recent Activity</p>
      </div>

      <div className="glass rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-zinc-100 bg-zinc-50/50 flex items-center justify-between">
          <span className="font-bold text-zinc-900">Rankings</span>
          <span className="text-sm text-zinc-500">{results.length} attempts</span>
        </div>

        {results.length === 0 ? (
          <div className="p-12 text-center text-zinc-400">
            No results yet. Be the first to take this quiz!
          </div>
        ) : (
          <div className="divide-y divide-zinc-100">
            {results.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-6 flex items-center justify-between hover:bg-zinc-50/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    index === 0 ? "bg-amber-100 text-amber-600" :
                    index === 1 ? "bg-zinc-200 text-zinc-600" :
                    index === 2 ? "bg-orange-100 text-orange-600" :
                    "bg-zinc-50 text-zinc-400"
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 font-bold text-zinc-900">
                      <User size={14} className="text-zinc-400" />
                      {result.userName}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <Calendar size={12} />
                      {new Date(result.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-indigo-600">
                    {result.score}<span className="text-sm text-zinc-400 font-medium">/{result.total}</span>
                  </div>
                  <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                    {Math.round((result.score / result.total) * 100)}%
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
