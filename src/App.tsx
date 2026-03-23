import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { motion } from "motion/react";
import { BrainCircuit } from "lucide-react";
import Home from "./components/Home";
import CreateQuiz from "./components/CreateQuiz";
import TakeQuiz from "./components/TakeQuiz";
import Results from "./components/Results";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-zinc-50">
        <nav className="glass sticky top-0 z-50 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-indigo-600 rounded-lg text-white group-hover:rotate-12 transition-transform">
                <BrainCircuit size={24} />
              </div>
              <span className="text-xl font-black tracking-tight text-zinc-900">
                QuizMaster
              </span>
            </Link>
            <div className="flex items-center gap-6">
              <Link to="/" className="text-sm font-medium text-zinc-600 hover:text-indigo-600 transition-colors">
                Browse
              </Link>
              <Link to="/create" className="btn-primary py-2 px-4 text-sm">
                Create
              </Link>
            </div>
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreateQuiz />} />
            <Route path="/quiz/:id" element={<TakeQuiz />} />
            <Route path="/results/:id" element={<Results />} />
          </Routes>
        </main>

        <footer className="py-12 border-t border-zinc-200 mt-24">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <BrainCircuit size={20} className="text-zinc-400" />
              <span className="font-bold text-zinc-400">QuizMaster</span>
            </div>
            <p className="text-zinc-400 text-sm">
              &copy; {new Date().getFullYear()} QuizMaster Online. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
