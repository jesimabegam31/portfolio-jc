import React from "react";
import "./Home.css";
import profile from "../assets/profile.jpg";
import cv from "../assets/Jesima_Begam_CV.pdf";

function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
      
        <div className="text">
          <h1>Hi, I'm Jesima Begam</h1>
          <p>Front-End Developer | React Learner</p>

          <div className="buttons">
            <a href="#contact" className="btn primary">Contact Me</a>
            <a href="/Jesima_Begam_CV.pdf"
            Download 
            target="_blank"
            rel="noopener noreferrer"
            className="btn secondary">
            Download CV</a>
          </div>
        </div>
        
        <img 
          src={profile} 
          alt="Jesima" 
          className="profile-img" 
        />
      </div>
    </section>
  );
}

export default Home;