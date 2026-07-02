import React, { useState } from "react";

function JobForm() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newJob = { title, company };

    await fetch("http://localhost:5000/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newJob),
    });

    setTitle("");
    setCompany("");
    alert("Job posted successfully!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Post a Job</h2>
      <input
        type="text"
        placeholder="Job Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <br />
      <input
        type="text"
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        required
      />
      <br />
      <button type="submit">Post Job</button>
    </form>
  );
}

export default JobForm;
