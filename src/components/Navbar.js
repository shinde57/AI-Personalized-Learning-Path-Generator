import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // Floating navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`navbar navbar-expand-lg px-4 py-3 premium-navbar ${
        scrolled ? "navbar-scrolled" : ""
      }`}
    >
      {/* Glowing Logo */}
      <Link className="navbar-brand fs-4" to="/">
        <span className="logo-glow">TruthLens AI</span>
      </Link>

      {/* Animated Hamburger */}
      <button
        className="navbar-toggler"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className={`hamburger ${isOpen ? "active" : ""}`}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </button>

      <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
        <ul className="navbar-nav ms-auto align-items-center">
          {!token ? (
            <>
              <li className="nav-item mx-2">
                <Link className="nav-link glow-hover" to="/login">
                  Login
                </Link>
              </li>

              <li className="nav-item mx-2">
                <Link className="nav-link glow-hover" to="/register">
                  Register
                </Link>
              </li>
            </>
          ) : (
            <li className="nav-item mx-2">
              <button
                className="btn btn-outline-info glow-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </motion.nav>
  );
}

export default Navbar;