import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("loggedUser"));

  const score = parseInt(localStorage.getItem("quizScore")) || 0;

  let level = "";
  let courses = [];

  if(score <= 4){
    level = "Beginner";

    courses = [
      "Python Programming Basics",
      "Introduction to Programming",
      "Basic Data Structures"
    ];
  }
  else if(score <= 8){
    level = "Intermediate";

    courses = [
      "Data Structures & Algorithms",
      "Machine Learning Basics",
      "Data Analysis with Pandas"
    ];
  }
  else{
    level = "Advanced";

    courses = [
      "Deep Learning",
      "AI Model Development",
      "Computer Vision Projects"
    ];
  }

  const progress = Math.round((score / 12) * 100);

  return (

    <div className="container text-center mt-5">

      {/* Hero Card */}
      <div className="glass-card hero-card">

        <h1 className="display-4 fw-bold hero-title">
          Welcome {user?.name || "Learner"}
        </h1>

        <p className="lead mt-3 hero-subtitle">
          Personalized AI Learning Dashboard
        </p>

        {/* Stats Section */}

        <div className="row justify-content-center mt-4">

          <div className="col-md-4">
            <div className="glass-card p-3">
              <h5>Skill Level</h5>
              <p>{level}</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="glass-card p-3">
              <h5>Quiz Score</h5>
              <p>{score} / 12</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="glass-card p-3">
              <h5>Learning Progress</h5>
              <p>{progress}%</p>
            </div>
          </div>

        </div>

        {/* Progress Bar */}

        <div className="progress mt-4" style={{height:"10px"}}>
          <div
            className="progress-bar bg-info"
            style={{width: progress + "%"}}
          ></div>
        </div>

        {/* Navigation Buttons */}

        <div className="mt-4 d-flex justify-content-center flex-wrap gap-3">

          <button
            className="btn hero-btn"
            onClick={()=>navigate("/quiz")}
          >
            Take Quiz
          </button>

          <button
            className="btn hero-btn"
            onClick={()=>navigate("/learningpath")}
          >
            Learning Path
          </button>

          <button
            className="btn hero-btn"
            onClick={()=>navigate("/progress")}
          >
            Progress
          </button>

          <button
            className="btn hero-btn"
            onClick={()=>navigate("/profile")}
          >
            Profile
          </button>

        </div>

        {/* AI Recommended Courses */}

        <div className="glass-card p-4 mt-5">

          <h3 className="hero-title">AI Recommended Courses</h3>

          <ul className="mt-3 text-start">

            {courses.map((course,index)=>(
              <li key={index}>{course}</li>
            ))}

          </ul>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;