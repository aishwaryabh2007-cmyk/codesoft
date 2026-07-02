import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "./HomePage";
import QuizList from "./QuizList";
import QuizForm from "./QuizForm";
import TakeQuiz from "./TakeQuiz";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/create">Create Quiz</Link> | 
        <Link to="/quizzes">Quizzes</Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<QuizForm />} />
        <Route path="/quizzes" element={<QuizList />} />
        <Route path="/take/:id" element={<TakeQuiz />} />
      </Routes>
    </Router>
  );
}

export default App;
