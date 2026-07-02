const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Temporary job list (no database yet)
let jobs = [
  { id: 1, title: "Frontend Developer", company: "ABC Corp" },
  { id: 2, title: "Backend Developer", company: "XYZ Ltd" }
];

// Get all jobs
app.get("/api/jobs", (req, res) => {
  res.json(jobs);
});

// Add a new job
app.post("/api/jobs", (req, res) => {
  const newJob = { id: jobs.length + 1, ...req.body };
  jobs.push(newJob);
  res.json(newJob);
});

app.listen(5000, () => console.log("Server running on port 5000"));

