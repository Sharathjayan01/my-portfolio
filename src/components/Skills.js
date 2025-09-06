import React from "react";

const Skills = () => {
  const skills = [
    "Java",
    "C++",
    "Spring Core and Maven",
    "Flutter & Dart",
    "Spring Data JPA with Spring Boot",
    "Spring REST",
    "React.js",
    "JavaScript (ES6+)",
    "HTML5 & CSS3",
    "Node.js",  
    "Problem Solving",
    "Data Structures & Algorithms",
    
  ];

  return (
    <section className="skills">
      <h2>Skills</h2>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
