// src/pages/Academics.js
import React, { useState } from "react";
import "./Academics.css";
import { FaFlask, FaBook, FaCalculator, FaFutbol, FaMusic, FaUsers } from "react-icons/fa";
import Science from "../assets/science class.webp"
import Lab from "../assets/Image-library.jpeg"
import Learning from "../assets/learning.png"


function Academics() {
  const [showCurriculum, setShowCurriculum] = useState(false);
  const [showDepartments, setShowDepartments] = useState(false);
  const [showActivities, setShowActivities] = useState(false);

  return (
    <div className="academics-page">
      {/* Header */}
      <header className="academics-header">
        <h1>Academics</h1>
        <p>
          At Bright Future College, we are committed to academic excellence and holistic development.
        </p>
      </header>

      {/* Curriculum Section */}
      <section className="academics-section">
        <h2>Our Curriculum</h2>
        <p>
          We follow the Nigerian National Curriculum, enriched with global best practices. 
          Our students are well-prepared for WAEC, NECO, and international examinations.
        </p>
        {showCurriculum && (
          <p className="more-text">
            We also integrate modern teaching methods, practical learning, and digital skills training 
            to ensure our students excel academically and socially in today’s world.
          </p>
        )}
        <button className="read-more" onClick={() => setShowCurriculum(!showCurriculum)}>
          {showCurriculum ? "Read Less" : "Read More"}
        </button>
      </section>

      {/* Departments */}
      <section className="academics-section">
        <h2>Departments</h2>
        <div className="departments">
          <div className="department-card">
            <FaFlask className="dept-icon" />
            <h3>Science</h3>
            <p>Biology, Chemistry, Physics, Mathematics, Computer Science</p>
          </div>
          <div className="department-card">
            <FaBook className="dept-icon" />
            <h3>Arts</h3>
            <p>Literature, Government, History, Religious Studies, Fine Arts</p>
          </div>
          <div className="department-card">
            <FaCalculator className="dept-icon" />
            <h3>Commercial</h3>
            <p>Economics, Accounting, Commerce, Business Studies</p>
          </div>
        </div>
        {showDepartments && (
          <p className="more-text">
            Each department is managed by highly qualified teachers who ensure students receive 
            quality education and mentorship, preparing them for future careers and higher learning.
          </p>
        )}
        <button className="read-more" onClick={() => setShowDepartments(!showDepartments)}>
          {showDepartments ? "Read Less" : "Read More"}
        </button>
      </section>

      {/* Extra Curricular */}
      <section className="academics-section">
        <h2>Extra-Curricular Activities</h2>
        <div className="activities">
          <div className="activity-card">
            <FaFutbol className="activity-icon" />
            <h3>Sports</h3>
            <p>Football, Basketball, Athletics, and more.</p>
          </div>
          <div className="activity-card">
            <FaMusic className="activity-icon" />
            <h3>Music & Drama</h3>
            <p>Developing creativity through arts and performance.</p>
          </div>
          <div className="activity-card">
            <FaUsers className="activity-icon" />
            <h3>Clubs & Societies</h3>
            <p>Debate, Science Club, Press Club, Jet Club, and more.</p>
          </div>
        </div>
        {showActivities && (
          <p className="more-text">
            Participation in extra-curricular activities builds leadership, confidence, teamwork, 
            and critical thinking skills, which are essential for success in and outside school.
          </p>
        )}
        <button className="read-more" onClick={() => setShowActivities(!showActivities)}>
          {showActivities ? "Read Less" : "Read More"}
        </button>
      </section>

      {/* Gallery */}
      <section className="academics-section gallery-section">
        <h2>Learning in Action</h2>
        <div className="gallery">
          <img src={Science} alt="Students in lab" />
          <img src={Lab} alt="Library session" />
          <img src={Learning} alt="Classroom discussion" />
        </div>
      </section>
    </div>
  );
}

export default Academics;
