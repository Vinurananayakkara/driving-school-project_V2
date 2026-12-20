import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import roadBackground from "../../assets/drive-safe-road.jpeg";
import "./Landing.css";

const navItems = [
  { label: "PLATFORM", to: "/home" },
  { label: "HOW IT WORKS", to: "/about1" },
  { label: "ROAD SIGNS", to: "/information" },
  { label: "CONTACT", to: "/contactus" },
];

const RoadMark = () => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className="drive-safe-mark">
    <path d="M7 31c8-2 12-7 13-15 1-6 4-9 10-10M7 31l8 1M7 31l3-7M30 6l-1 8m1-8 7 5M20 17c4 2 8 2 12 0" />
    <circle cx="20" cy="17" r="2.2" />
  </svg>
);

const Landing = () => {
  return (
    <main className="drive-safe-landing">
      <div className="drive-safe-background" aria-hidden="true">
        <img src={roadBackground} alt="" />
      </div>
      <div className="drive-safe-shade" aria-hidden="true" />

      <header className="drive-safe-header">
        <Link to="/" className="drive-safe-brand" aria-label="Drive Safe home">
          <RoadMark />
          <span>Drive Safe</span>
        </Link>

        <nav className="drive-safe-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.label} to={item.to}>{item.label}</Link>
          ))}
        </nav>

        <Link to="/login" className="drive-safe-account" aria-label="Sign in">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8" r="3.3" />
            <path d="M5.5 20c.4-3.6 2.8-5.5 6.5-5.5s6.1 1.9 6.5 5.5" />
          </svg>
        </Link>
      </header>

      <motion.section
        className="drive-safe-hero-copy"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="drive-safe-eyebrow">INTELLIGENT ROAD AWARENESS</span>
        <h1>Drive Safe</h1>
        <p className="drive-safe-tagline">
          See the signs. Understand the road. Drive with confidence.
        </p>
        <p className="drive-safe-description">
          A smarter way to learn the road — using AI-powered road sign detection
          to help learners recognize traffic signs and build safer driving habits.
        </p>

        <div className="drive-safe-actions">
          <Link to="/home" className="drive-safe-button drive-safe-button-primary">
            EXPLORE THE PLATFORM <span aria-hidden="true">→</span>
          </Link>
          <Link to="/information" className="drive-safe-button drive-safe-button-secondary">
            START LEARNING
          </Link>
        </div>
      </motion.section>

      <div className="drive-safe-bottom-note">
        <span className="drive-safe-status-dot" />
        AI-POWERED ROAD SIGN RECOGNITION
        <span className="drive-safe-bottom-line" />
        BUILT FOR SAFER LEARNING
      </div>
    </main>
  );
};

export default Landing;
