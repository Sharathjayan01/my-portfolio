import React from "react";
import profilePic from "../assets/profile.jpg"; // <-- replace with your picture

const Header = () => {
  return (
    <header className="header">
      <img 
        src={profilePic} 
        alt="Profile" 
        className="profile-img"
      />
      <h1>G M Sharathjayan</h1>
      <p>Software Developer | Problem Solver | Tech Enthusiast</p>
      <a 
        href="https://www.linkedin.com/in/g-m-sharathjayan-9886b52b8" 
        target="_blank" 
        rel="noopener noreferrer"
        className="linkedin-btn"
      >
        View LinkedIn Profile
      </a>
    </header>
  );
};

export default Header;
