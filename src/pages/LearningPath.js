import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function LearningPath() {

  const navigate = useNavigate();

  const score = parseInt(localStorage.getItem("quizScore")) || 0;

  const [interest,setInterest] = useState("");

  let level = "";

  if(score <= 1){
    level = "Beginner";
  }
  else if(score <= 3){
    level = "Intermediate";
  }
  else{
    level = "Advanced";
  }

  const learningPaths = {

    AI: [
      "Python for AI",
      "Machine Learning Basics",
      "Deep Learning Fundamentals",
      "Computer Vision",
      "AI Project Development"
    ],

    Web: [
      "HTML & CSS",
      "JavaScript Fundamentals",
      "React Development",
      "Node.js Backend",
      "Full Stack Projects"
    ],

    Data: [
      "Python for Data Analysis",
      "Pandas & NumPy",
      "Data Visualization",
      "Machine Learning for Data",
      "Data Science Projects"
    ],

    Cyber: [
      "Networking Basics",
      "Cybersecurity Fundamentals",
      "Ethical Hacking",
      "Penetration Testing",
      "Security Projects"
    ],

    Mobile: [
      "Java / Kotlin Basics",
      "Android Studio Development",
      "React Native Apps",
      "Mobile UI Design",
      "Mobile App Projects"
    ],

    Cloud: [
      "Cloud Computing Basics",
      "AWS Fundamentals",
      "Google Cloud Platform",
      "Cloud Security",
      "Deploying Applications on Cloud"
    ],

    UIUX: [
      "Design Fundamentals",
      "Wireframing",
      "Figma & Prototyping",
      "User Experience Research",
      "UI/UX Portfolio Projects"
    ],

    DevOps: [
      "Linux Fundamentals",
      "Docker Containers",
      "CI/CD Pipelines",
      "Kubernetes Basics",
      "DevOps Automation Projects"
    ]

  };

  return (

    <div className="container text-center mt-5">

      <div className="glass-card hero-card">

        <h2 className="hero-title">Your Learning Path</h2>

        <p className="hero-subtitle mt-2">
          Skill Level: <b>{level}</b>
        </p>

        <h5 className="mt-4">Select Your Interest</h5>

        <button className="btn hero-btn m-2" onClick={()=>setInterest("AI")}>
          AI / Machine Learning
        </button>

        <button className="btn hero-btn m-2" onClick={()=>setInterest("Web")}>
          Web Development
        </button>

        <button className="btn hero-btn m-2" onClick={()=>setInterest("Data")}>
          Data Science
        </button>

        <button className="btn hero-btn m-2" onClick={()=>setInterest("Cyber")}>
          Cybersecurity
        </button>

        <button className="btn hero-btn m-2" onClick={()=>setInterest("Mobile")}>
          Mobile Development
        </button>

        <button className="btn hero-btn m-2" onClick={()=>setInterest("Cloud")}>
          Cloud Computing
        </button>

        <button className="btn hero-btn m-2" onClick={()=>setInterest("UIUX")}>
          UI / UX Design
        </button>

        <button className="btn hero-btn m-2" onClick={()=>setInterest("DevOps")}>
          DevOps
        </button>

        {interest && (

          <ul className="mt-4 text-start">

            {learningPaths[interest].map((course,index)=>(
              <li key={index}>{course}</li>
            ))}

          </ul>

        )}

        <button
          className="btn hero-btn mt-4"
          onClick={()=>navigate("/progress")}
        >
          Track Progress
        </button>

      </div>

    </div>

  );
}

export default LearningPath;