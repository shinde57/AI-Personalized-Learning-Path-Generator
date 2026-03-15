import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Quiz from "./pages/Quiz";
import LearningPath from "./pages/LearningPath";
import Progress from "./pages/Progress";

function App() {
  return (
    <Router>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/quiz" element={<Quiz />} />

        <Route path="/learningpath" element={<LearningPath />} />

        <Route path="/progress" element={<Progress />} />

      </Routes>

    </Router>
  );
}

export default App;