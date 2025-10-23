// src/components/Footer.js
import React from "react";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>© {currentYear} Marvel’s To-Do List App 📝</p>
      <p className="footer-links">
        <a
          href="https://github.com/Monsieur-Marvel"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        {" • "}
        <a href="mailto:marveljp55@gmail.com">Contact</a>
      </p>
    </footer>
  );
}

export default Footer;
