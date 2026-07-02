import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import HomePage from "./Homepage";   // your homepage file
import JobList from "./JobList";     // job listings file
import JobForm from "./JobForm";     // job posting form file

function App() {
  return (
    <Router>
      <div>
        {/* Navigation Menu */}
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
          <Link to="/jobs" style={{ marginRight: "10px" }}>Jobs</Link>
          <Link to="/post-job">Post Job</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs" element={<JobList />} />
          <Route path="/post-job" element={<JobForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

