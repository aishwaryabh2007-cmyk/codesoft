const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Temporary quiz storage (array)
let quizzes = [];

// Get all quizzes
app.get("/api/quizzes", (req, res) => {
  res.json(quizzes);
});

// Create a quiz
app.post("/api/quizzes", (req, res) => {
  const newQuiz = { id: quizzes.length + 1, ...req.body };
  quizzes.push(newQuiz);
  res.json(newQuiz);
});

// Get single quiz
app.get("/api/quizzes/:id", (req, res) => {
  const quiz = quizzes.find(q => q.id == req.params.id);
  res.json(quiz);
});

app.listen(5000, () => console.log("Quiz server running on port 5000"));
