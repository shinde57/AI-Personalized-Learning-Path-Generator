import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Quiz() {

  const navigate = useNavigate();

  const questions = [

    {
      question: "What is Python mainly used for?",
      options: ["Web Development", "Data Science", "Automation", "All of the above"],
      answer: "All of the above"
    },

    {
      question: "Which library is used for Machine Learning in Python?",
      options: ["NumPy", "Scikit-learn", "Matplotlib", "Bootstrap"],
      answer: "Scikit-learn"
    },

    {
      question: "What does AI stand for?",
      options: ["Artificial Intelligence", "Advanced Internet", "Automatic Input", "None"],
      answer: "Artificial Intelligence"
    },

    {
      question: "Which framework is used for building user interfaces?",
      options: ["React", "Django", "Flask", "TensorFlow"],
      answer: "React"
    },

    {
      question: "Which language is mainly used for Android development?",
      options: ["Java", "Python", "C#", "PHP"],
      answer: "Java"
    },

    {
      question: "Which HTML tag is used to create a hyperlink?",
      options: ["<a>", "<link>", "<href>", "<url>"],
      answer: "<a>"
    },

    {
      question: "Which database language is used to manage data?",
      options: ["SQL", "HTML", "CSS", "Python"],
      answer: "SQL"
    },

    {
      question: "Which Python library is used for data analysis?",
      options: ["Pandas", "Bootstrap", "TensorFlow", "Spring"],
      answer: "Pandas"
    },

    {
      question: "Which technology is used for styling web pages?",
      options: ["CSS", "SQL", "Python", "Java"],
      answer: "CSS"
    },

    {
      question: "Which tool is commonly used for version control?",
      options: ["Git", "Docker", "Node", "AWS"],
      answer: "Git"
    },

    {
      question: "Which company developed React?",
      options: ["Facebook", "Google", "Microsoft", "Amazon"],
      answer: "Facebook"
    },

    {
      question: "Which field focuses on protecting computer systems?",
      options: ["Cybersecurity", "Web Design", "Data Entry", "Graphic Design"],
      answer: "Cybersecurity"
    }

  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleAnswer = (option) => {

    let newScore = score;

    if(option === questions[currentQuestion].answer){
      newScore = score + 1;
      setScore(newScore);
    }

    const next = currentQuestion + 1;

    if(next < questions.length){
      setCurrentQuestion(next);
    }
    else{

      localStorage.setItem("quizScore", newScore);
      setScore(newScore);
      setQuizFinished(true);

    }

  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  let level = "";

  if(score <= 4){
    level = "Beginner";
  }
  else if(score <= 8){
    level = "Intermediate";
  }
  else{
    level = "Advanced";
  }

  return (

    <div className="container text-center mt-5">

      <div className="glass-card hero-card">

        {!quizFinished ? (

          <>

            <h2 className="hero-title">Skill Assessment</h2>

            <p className="hero-subtitle mt-3">
              Question {currentQuestion + 1} / {questions.length}
            </p>

            <div className="progress mt-3" style={{height:"10px"}}>
              <div
                className="progress-bar bg-info"
                style={{width: progress + "%"}}
              ></div>
            </div>

            <h4 className="mt-4">
              {questions[currentQuestion].question}
            </h4>

            <div className="mt-3">

              {questions[currentQuestion].options.map((option,index)=>(
                <button
                  key={index}
                  className="btn hero-btn m-2"
                  onClick={()=>handleAnswer(option)}
                >
                  {option}
                </button>
              ))}

            </div>

          </>

        ) : (

          <>

            <h2 className="hero-title">Quiz Completed 🎉</h2>

            <h4 className="mt-3">
              Your Score: {score} / {questions.length}
            </h4>

            <h5 className="mt-3">
              Skill Level: {level}
            </h5>

            <button
              className="btn hero-btn mt-4"
              onClick={()=>navigate("/learningpath")}
            >
              View Learning Path
            </button>

          </>

        )}

      </div>

    </div>

  );

}

export default Quiz;