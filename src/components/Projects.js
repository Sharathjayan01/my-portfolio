import React from "react";

const Projects = () => {
  const projects = [
  { 
    title: "Digital Twin Builder",
    desc: [
      "Created 2D-to-3D and direct 3D building tools with Blender assets.",
      "Enabled virtual control and monitoring of smart devices like lights and fans.",
      "Technology Used: Flutter, Firebase, Dart, REST API."
    ]
  },
  { 
    title: "SANVI TRUST APP",
    desc: [
      "Designed and developed a mobile/web app for Sanvi Trust to support residents of Pooranankuppam village.",
      "Enabled real-time reporting of emergencies, accidents, and essential needs (food, clothing, etc.).",
      "Technology Used: Flutter, Firebase, Dart, REST API."
    ]
  },
  { 
    title: "Generative Text App",
    desc: [
      "Developed a web-based AI chatbot using React.js for the frontend and Spring Boot for backend services.",
      "Integrated Spring JPA with MySQL to handle data storage and retrieval efficiently.",
      "Built a smart chat interface in React.js that interacts with backend APIs for real-time responses.",
      "Technology Used: React js, Spring Boot, Spring JPA, MySQL."
    ]
  }
];


  return (
  <section className="projects">
    <h2>Projects</h2>
    <ul>
      {projects.map((proj, index) => (
        <li key={index}>
          <strong>{proj.title}</strong>
          <ul>
            {proj.desc.map((point, i) => (
              <li key={i}>◆ {point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </section>
);

};

export default Projects;



