import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function TakeQuiz() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/quizzes/${id}`)
      .then(res => res.json())
      .then(data => setQuiz(data));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selected === quiz.answer) {
      setScore("Correct!");
    } else {
      setScore(`Wrong! Correct answer: ${quiz.answer}`);
    }
  };

  if (!quiz) return <p>Loading...</p>;

  return (
    <div>
      <h2>{quiz.title}</h2>
      <p>{quiz.question}</p>
      <form onSubmit={handleSubmit}>
        {quiz.options.map((opt, i) => (
          <div key={i}>
            <input
              type="radio"
              name="option"
              value={opt}
              onChange={(e) => setSelected(e.target.value)}
            />
            {opt}
          </div>
        ))}
        <button type="submit">Submit</button>
      </form>
      {score && <p>{score}</p>}
    </div>
  );
}

export default TakeQuiz;
