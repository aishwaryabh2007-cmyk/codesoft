import React, { useState } from "react";

function QuizForm() {
  const [title, setTitle] = useState("");
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const quiz = { title, question, options, answer };

    await fetch("http://localhost:5000/api/quizzes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(quiz),
    });

    alert("Quiz created!");
    setTitle(""); setQuestion(""); setOptions(["","","",""]); setAnswer("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Quiz</h2>
      <input placeholder="Quiz Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Question" value={question} onChange={e => setQuestion(e.target.value)} />
      {options.map((opt, i) => (
        <input key={i} placeholder={`Option ${i+1}`} value={opt}
          onChange={e => {
            const newOpts = [...options];
            newOpts[i] = e.target.value;
            setOptions(newOpts);
          }} />
      ))}
      <input placeholder="Correct Answer" value={answer} onChange={e => setAnswer(e.target.value)} />
      <button type="submit">Save Quiz</button>
    </form>
  );
}
export default QuizForm;
