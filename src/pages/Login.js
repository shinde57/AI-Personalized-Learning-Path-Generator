import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (validUser) {

      localStorage.setItem("loggedUser", JSON.stringify(validUser));

      alert("Login Successful");

      navigate("/dashboard");

    } else {

      alert("Invalid Email or Password");

    }

  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="glass-card col-md-4"
      >

        <h2 className="text-center text-info mb-4">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-4"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="button"
          className="btn btn-info w-100"
          onClick={handleLogin}
        >
          Login
        </button>

      </motion.div>

    </div>
  );
}

export default Login;