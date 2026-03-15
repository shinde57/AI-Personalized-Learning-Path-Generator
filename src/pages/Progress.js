import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Progress() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("loggedUser"));

  const score = parseInt(localStorage.getItem("quizScore")) || 0;

  const totalQuestions = 12;

  const progress = Math.round((score / totalQuestions) * 100);

  let level = "";
  let badge = "";

  if(score <= 4){
    level = "Beginner";
    badge = "🏅 Beginner Explorer";
  }
  else if(score <= 8){
    level = "Intermediate";
    badge = "🥈 Intermediate Learner";
  }
  else{
    level = "Advanced";
    badge = "🥇 AI Master";
  }

  const resetProgress = () => {

    localStorage.removeItem("quizScore");

    alert("Progress Reset Successfully");

    navigate("/dashboard");

  };

  return (

    <div className="container text-center mt-5">

      <div className="glass-card hero-card">

        <h2 className="hero-title">Learning Progress</h2>

        <p className="hero-subtitle mt-2">
          Track your learning achievements
        </p>

        {/* User Information */}

        <div className="mt-4">

          <h5>User: {user?.name}</h5>

          <h5>Skill Level: {level}</h5>

          <h5>Quiz Score: {score} / {totalQuestions}</h5>

        </div>

        {/* Progress Bar */}

        <div className="progress mt-4" style={{height:"12px"}}>

          <div
            className="progress-bar bg-info"
            style={{width: progress + "%"}}
          ></div>

        </div>

        <p className="mt-2">
          Progress: {progress}%
        </p>

        {/* Achievement Badge */}

        <div className="glass-card p-3 mt-4">

          <h4>Achievement Badge</h4>

          <h3>{badge}</h3>

        </div>

        {/* Buttons */}

        <div className="mt-4 d-flex justify-content-center flex-wrap gap-3">

          <button
            className="btn hero-btn"
            onClick={()=>navigate("/learningpath")}
          >
            Continue Learning
          </button>

          <button
            className="btn hero-btn"
            onClick={()=>navigate("/quiz")}
          >
            Retake Quiz
          </button>

          <button
            className="btn hero-btn"
            onClick={resetProgress}
          >
            Reset Progress
          </button>

          <button
            className="btn hero-btn"
            onClick={()=>navigate("/dashboard")}
          >
            Back to Dashboard
          </button>

        </div>

      </div>

    </div>

  );

}

export default Progress;