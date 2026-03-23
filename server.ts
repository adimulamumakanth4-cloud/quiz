import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import { Quiz, QuizResult } from "./src/types";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory storage (for demo purposes since Firebase was declined)
  let quizzes: Quiz[] = [
    {
      id: "1",
      title: "General Knowledge",
      description: "Test your basic knowledge of the world.",
      questions: [
        {
          id: "q1",
          text: "What is the capital of France?",
          options: ["London", "Berlin", "Paris", "Madrid"],
          correctAnswer: 2,
        },
        {
          id: "q2",
          text: "Which planet is known as the Red Planet?",
          options: ["Venus", "Mars", "Jupiter", "Saturn"],
          correctAnswer: 1,
        },
      ],
      createdAt: new Date().toISOString(),
    },
  ];

  let results: QuizResult[] = [];

  // API Routes
  app.get("/api/quizzes", (req, res) => {
    res.json(quizzes);
  });

  app.get("/api/quizzes/:id", (req, res) => {
    const quiz = quizzes.find((q) => q.id === req.params.id);
    if (!quiz) return res.status(404).json({ error: "Quiz not found" });
    res.json(quiz);
  });

  app.post("/api/quizzes", (req, res) => {
    const newQuiz: Quiz = {
      ...req.body,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    };
    quizzes.push(newQuiz);
    res.status(201).json(newQuiz);
  });

  app.post("/api/results", (req, res) => {
    const result: QuizResult = {
      ...req.body,
      timestamp: new Date().toISOString(),
    };
    results.push(result);
    res.status(201).json(result);
  });

  app.get("/api/results/:quizId", (req, res) => {
    const quizResults = results.filter((r) => r.quizId === req.params.quizId);
    res.json(quizResults);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
