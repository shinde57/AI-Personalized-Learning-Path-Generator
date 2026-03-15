import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Register() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = () => {

    if(!name || !email || !password){
      alert("Please fill all fields");
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    const userExists = users.find((user)=> user.email === email);

    if(userExists){
      alert("User already registered");
      return;
    }

    // Create new user
    const newUser = {
      name,
      email,
      password
    };

    // Save user
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful");

    navigate("/login");   // ✅ Redirect to Login

  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="glass-card col-md-4"
      >

        <h2 className="text-center text-info mb-4">Register</h2>

        <input
          type="text"
          placeholder="Full Name"
          className="form-control mb-3"
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-4"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          className="btn btn-info w-100"
          onClick={handleRegister}
        >
          Create Account
        </button>

      </motion.div>

    </div>
  );
}

export default Register;