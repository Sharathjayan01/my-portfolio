import React from "react";
import INTERN from '../assets/competitions/INTERN.jpg'; // Ensure you have an image at this path
const Internships = () => {
  const internships = [
    {
      company: "TheNotaryApp",
      period: "Nov 2024 – Jan 2025",
      role: "Flutter Developer Intern",
      details: [
        "Developed responsive UI screens",
        "Implemented functional buttons",
        "Integrated REST APIs to display dynamic data",
        "Ensured smooth user interaction"
      ]
    }
  ];

  return (
    <section className="internships">
      <h2>Internships</h2>
      <ul>
        {internships.map((intern, index) => (
            
          <li key={index}>
            <strong>{intern.company}</strong> <br />
            <em>{intern.role}</em> ({intern.period})
            <ul>
              {intern.details.map((point, i) => (
                <li key={i}>◆ {point}</li>
                
              ))}
              <img src={INTERN} alt="Internship at TheNotaryApp" />
            </ul>
          </li>
          
        ))}
      </ul>
    </section>
  );
};

export default Internships;
