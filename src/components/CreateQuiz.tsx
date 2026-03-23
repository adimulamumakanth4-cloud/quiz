import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Trash2, Save, ArrowLeft } from "lucide-react";
import { Question } from "../types";
import { v4 as uuidv4 } from "uuid";

export default function CreateQuiz() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<Question[]>([
    { id: uuidv4(), text: "", options: ["", "", "", ""], correctAnswer: 0 },
  ]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { id: uuidv4(), text: "", options: ["", "", "", ""], correctAnswer: 0 },
    ]);
  };

  const removeQuestion = (id: string) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((q) => q.id !== id));
    }
  };

  const updateQuestion = (id: string, field: keyof Question, value: any) => {
    setQuestions(
      questions.map((q) => (q.id === id ? { ...q, [field]: value } : q))
    );
  };

  const updateOption = (qId: string, optIdx: number, value: string) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === qId) {
          const newOptions = [...q.options];
          newOptions[optIdx] = value;
          return { ...q, options: newOptions };
        }
        return q;
      })
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const quiz = { title, description, questions };
    const res = await fetch("/api/quizzes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(quiz),
    });
    if (res.ok) {
      navigate("/");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 mb-8 transition-colors"
      >
        <ArrowLeft size={20} />
        Back to Home
      </button>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="glass p-8 rounded-3xl space-y-6">
          <h2 className="text-2xl font-bold">Quiz Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">
                Title
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input-field"
                placeholder="e.g. Modern Web Development"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">
                Description
              </label>
              <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="input-field min-h-[100px]"
                placeholder="What is this quiz about?"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Questions</h2>
            <button
              type="button"
              onClick={addQuestion}
              className="btn-secondary py-2 px-4 flex items-center gap-2"
            >
              <Plus size={18} />
              Add Question
            </button>
          </div>

          <AnimatePresence mode="popLayout">
            {questions.map((q, qIdx) => (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass p-8 rounded-3xl relative"
              >
                <button
                  type="button"
                  onClick={() => removeQuestion(q.id)}
                  className="absolute top-6 right-6 text-zinc-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={20} />
                </button>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">
                      Question {qIdx + 1}
                    </label>
                    <input
                      required
                      value={q.text}
                      onChange={(e) => updateQuestion(q.id, "text", e.target.value)}
                      className="input-field"
                      placeholder="Enter your question"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {q.options.map((opt, optIdx) => (
                      <div key={optIdx} className="flex items-center gap-3">
                        <input
                          type="radio"
                          name={`correct-${q.id}`}
                          checked={q.correctAnswer === optIdx}
                          onChange={() => updateQuestion(q.id, "correctAnswer", optIdx)}
                          className="w-5 h-5 text-indigo-600 focus:ring-indigo-500"
                        />
                        <input
                          required
                          value={opt}
                          onChange={(e) => updateOption(q.id, optIdx, e.target.value)}
                          className="input-field py-2"
                          placeholder={`Option ${optIdx + 1}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex justify-end pt-8">
          <button type="submit" className="btn-primary flex items-center gap-2">
            <Save size={20} />
            Save Quiz
          </button>
        </div>
      </form>
    </div>
  );
}
