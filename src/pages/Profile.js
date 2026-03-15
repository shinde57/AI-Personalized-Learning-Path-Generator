import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Profile() {

  const navigate = useNavigate();

  const handleSave = () => {

    alert("Details Saved");

    navigate("/quiz");

  };

  return (

    <div className="container text-center mt-5">

      <div className="glass-card hero-card">

        <h2 className="hero-title">Student Profile</h2>

        <input className="form-control mt-3" placeholder="Enter Skills" />

        <input className="form-control mt-3" placeholder="Enter Marks" />

        <input className="form-control mt-3" placeholder="Enter Interests" />

        <button className="btn hero-btn mt-4" onClick={handleSave}>
          Save & Continue
        </button>

      </div>

    </div>

  );
}

export default Profile;