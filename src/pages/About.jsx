import React from "react";
import "./About.css";
import { FaBookReader, FaUsers, FaLightbulb, FaGlobe } from "react-icons/fa";
import Building from "../assets/building.jpeg"
import Facilities from "../assets/facilities.jpeg"
import Class from "../assets/class.jpeg"
import Teacher from "../assets/Teacher.jpeg"
import Principal from "../assets/principal2.jpeg"
import vicePrincipal from "../assets/Principal.jpeg"

function About() {
  return (
    <div className="about-page">
      {/* Header Section */}
      <header className="about-header">
        <h1>About Us</h1>
        <p>Learn more about Bright Future College and what makes us unique.</p>
      </header>

      {/* School Overview */}
      <section className="about-section">
        <h2>School Overview</h2>
        <p>
          Bright Future College is a leading secondary school dedicated to
          nurturing young minds through quality education, discipline, and
          innovation. We provide an enabling environment where students can
          thrive academically, socially, and morally.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="about-section">
        <h2>Our Mission & Vision</h2>
        <p>
          Our mission is to equip students with knowledge, skills, and values
          that prepare them for future challenges. We envision a world where our
          students excel in academics, leadership, and character.
        </p>
      </section>

      {/* Core Values Section */}
      <section className="about-section core-values">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <FaBookReader className="value-icon" />
            <h3>Excellence</h3>
            <p>We strive for the highest standards in academics and character.</p>
          </div>
          <div className="value-card">
            <FaUsers className="value-icon" />
            <h3>Discipline</h3>
            <p>We instill self-control, respect, and responsibility in students.</p>
          </div>
          <div className="value-card">
            <FaLightbulb className="value-icon" />
            <h3>Innovation</h3>
            <p>We encourage creativity and critical thinking for modern challenges.</p>
          </div>
          <div className="value-card">
            <FaGlobe className="value-icon" />
            <h3>Leadership</h3>
            <p>We nurture future leaders with strong values and vision.</p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="about-section">
        <h2>Our History</h2>
        <p>
          Founded in 1995, Bright Future College started with just 50 students
          and 5 teachers in a small community. Over the years, it has grown into
          one of the most respected institutions in the region, with
          state-of-the-art facilities and a dedicated team of educators.
        </p>
        <p>
          Today, our alumni are excelling in various fields globally, standing
          as a testament to our culture of excellence and resilience.
        </p>

        {/* Timeline Images */}
        <div className="history-gallery">
          <img src={Building} alt="School building" />
          <img src={Class} alt="Students in class" />
          <img src={Facilities} alt="Modern school facility" />
        </div>
      </section>

      {/* Meet Our Staff */}
      <section className="about-section staff-section">
        <h2>Meet Our Staff</h2>
        <div className="staff-gallery">
          <div className="staff-card">
            <img src={Principal} alt="Principal" />
            <h3>Dr. Johnson Ade</h3>
            <p>Principal</p>
          </div>
          <div className="staff-card">
            <img src={vicePrincipal} alt="Vice Principal" />
            <h3>Mrs. Grace Bello</h3>
            <p>Vice Principal</p>
          </div>
          <div className="staff-card">
            <img src={Teacher} alt="Teacher" />
            <h3>Mr. Daniel Okoro</h3>
            <p>Senior Teacher</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
