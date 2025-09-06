import React from "react";

// Import images (example, add your own as needed)
import VIT1 from "../assets/competitions/VIT1.jpeg";
import VIT2 from "../assets/competitions/VIT2.jpeg";
import VIT3 from "../assets/competitions/VIT3.jpeg";
import VIT4 from "../assets/competitions/VIT4.jpeg";
import ICON1 from "../assets/competitions/ICON1.jpeg";
import ICON2 from "../assets/competitions/ICON2.jpeg";
import ICON3 from "../assets/competitions/ICON3.jpeg";
import SCIMIT1 from "../assets/competitions/SCIMIT1.jpeg";
import SCIMIT2 from "../assets/competitions/SCIMIT2.jpeg";
import SCIMIT3 from "../assets/competitions/SCIMIT3.jpeg";
import SCIMIT4 from "../assets/competitions/SCIMIT4.jpeg";

import TECHOASIS1 from "../assets/competitions/TECHOASIS1.jpeg";
import TECHOASIS2 from "../assets/competitions/TECHOASIS2.jpeg";
import TECHOASIS3 from "../assets/competitions/TECHOASIS3.jpeg";
import TECHOASIS4 from "../assets/competitions/TECHOASIS4.jpeg";
import PES1 from "../assets/competitions/PES1.jpeg";
import PES2 from "../assets/competitions/PES2.jpeg";
import PES3 from "../assets/competitions/PES3.jpeg";
import PES4 from "../assets/competitions/PES4.jpeg";

import UNISYS from "../assets/competitions/UNISYS.png";
import TCS from "../assets/competitions/TCS.jpg";



const Competitions = () => {
  const competitions = [
    { 
      title: "Not-a-thon, VIT Chennai", 
      details: ["First Prize", "₹30,000 Cash Prize"],
      images: [VIT1, VIT2, VIT3, VIT4]   // you can add more images here
    },
    { 
      title: "ICON 2K23 Mobile Development, PTU Puducherry", 
      details: ["First Prize", "₹10,000 Cash Prize"],
      images: [ICON1, ICON2,ICON3]
    },
    { 
      title: "SCIMIT Project Expo, MVIT", 
      details: ["2nd Place", "₹25,000 Cash Prize"],
      images: [SCIMIT1, SCIMIT2, SCIMIT3, SCIMIT4]
    },
    { 
      title: "Technical Quiz at Techoasis, SMVEC", 
      details: ["2nd Prize"],
      images: [TECHOASIS1, TECHOASIS2, TECHOASIS3, TECHOASIS4]
    },
    { 
      title: "Graviton 2.0 Hackathon, PES University Bangalore", 
      details: ["3rd Place", "₹10,000 Cash Prize"],
      images: [PES1, PES2, PES3, PES4]
    },
    { 
      title: "Unisys Innovation Program (UIP)", 
      details: ["Pre-Finalist Certificate"],
      images: [UNISYS]
    },
    { 
      title: "TCS CodeVita (Season 11)", 
      details: [
        "Rank 3890 among 4.4+ Lakh participants",
        "Global Coding Competition by TCS"
      ],
      images: [TCS]
    }
  ];

  return (
    <section className="competitions">
      <h2>Competitions & Achievements</h2>
      <ul>
        {competitions.map((comp, index) => (
          <li key={index} style={{ marginBottom: "30px" }}>
             <strong>{comp.title}</strong>
             <ul>
              {comp.details.map((point, i) => (
                <li key={i}>◆ {point}</li>
              ))}
            </ul>
            {/* Render all images */}
            <div className="comp-images">
              {comp.images.map((img, i) => (
                <img 
                  key={i} 
                  src={img} 
                  alt={`${comp.title} ${i+1}`} 
                  className="comp-img"
                />
              ))}
            </div>
            
            
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Competitions;
