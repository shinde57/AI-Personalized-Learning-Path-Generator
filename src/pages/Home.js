import React from "react";
import { Link } from "react-router-dom";
import "../App.css";
import TiltCard from "../components/TiltCard";

function Home() {
  return (
    <div className="container text-center mt-5 px-3">

      {/* Hero Card */}
      <div className="glass-card hero-card p-4">
        <h1 className="display-4 fw-bold hero-title">
          AI-Driven Personalized Learning Path Generator
        </h1>

        <p className="lead mt-3 hero-subtitle">
          Smart AI platform that analyzes student skills, marks, and interests
          to generate a personalized learning roadmap for better performance.
        </p>

        <div className="mt-4 d-flex justify-content-center flex-wrap gap-3">

          <Link to="/login" className="btn hero-btn">
            Get Started
          </Link>

          <Link to="/register" className="btn hero-btn">
            Register
          </Link>

        </div>
      </div>

      {/* 3D Tilt Cards */}
      <div className="container mt-5">
        <div className="row justify-content-center text-center g-4">

          <div className="col-lg-4 col-md-6 col-12">
            <TiltCard
              icon="🎓"
              title="Student Skill Analysis"
              description="Analyzes student marks, skills, and interests to understand individual learning levels."
            />
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <TiltCard
              icon="🤖"
              title="AI Learning Recommendation"
              description="Machine Learning algorithms generate personalized learning paths and course recommendations."
            />
          </div>

          <div className="col-lg-4 col-md-6 col-12">
            <TiltCard
              icon="📈"
              title="Progress Tracking"
              description="Continuously tracks student progress and updates learning recommendations for improvement."
            />
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;