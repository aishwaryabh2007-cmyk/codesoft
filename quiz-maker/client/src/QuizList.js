import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function QuizList() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/quizzes")
      .then(res => res.json())
      .then(data => setQuizzes(data));
  }, []);

  return (
    <div>
      <h2>Available Quizzes</h2>
      <ul>
        {quizzes.map(q => (
          <li key={q.id}>
            {q.title} - <Link to={`/take/${q.id}`}>Take Quiz</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuizList;
