// src/pages/Home.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import ParentTestimonials from "./ParentTestimonials";
import Gradutions from "../assets/graduations.jpeg"
import Students from "../assets/students.jpeg"
import classRoom from "../assets/class room.webp"
import Sport from "../assets/sports.jpeg"
import Library from "../assets/library.jpeg"
import Events from "../assets/events.jpeg"
import Principal from "../assets/principal2.jpeg"

function Home() {

  const navigate = useNavigate();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="overlay">
          <div className="hero-text">
            <h1>Welcome to Bright Future College</h1>
            <p>Where knowledge meets character.</p>
          </div>
        </div>
      </section>

      {/* Principal Welcome Message */}
      <section className="principal">
        <img
          src={Principal}
          alt="Principal"
        />
        <div className="principal-text">
          <h2>A Welcome Address From The Principal</h2>
          <p>
            On behalf of the management, staff and students of Brigth Future College, I welcome you to our official website. At Brigth future college, excellence is our watch word, we believe that whatever is worth doing at all is worth doing well, we seek to establish this standard in our every operations and instill this value in our Wards. Every student committed in our care is guaranteed quality education under skilled instructors. We aim to establish a solid foundation for all our Children through their academic and professional journey in life. We are also interested in the physical, social and psychological development of our Students, edging them to become responsible and impact driven  members of society. Our facilities are up-to-date making us infra-structurally positioned to deliver quality education to your children. Connect with us via info@brightfuturecollege.sch.ng. We look forward to having a rewarding relationship with you. Welcome to our Website! <br /> <br />
             <div>
              Principal.
             </div>
          </p>
        </div>
      </section>

      <section className="abut-section">
         {/* Button that redirects to About page */}
        <button 
          className="about-btn"
          onClick={() => navigate("/About")}
        >
          Learn More About Us
        </button>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <h2>Why You Choose Us</h2>
        <div className="why-cards">
          <div className="card">
            <h3>Experienced Teachers</h3>
            <p>Our dedicated staff ensures personalized learning for every child.</p>
          </div>
          <div className="card">
            <h3>Modern Facilities</h3>
            <p>State-of-the-art classrooms, labs, and libraries for practical learning.</p>
          </div>
          <div className="card">
            <h3>Holistic Education</h3>
            <p>We focus on academics, morals, sports, and creativity equally.</p>
          </div>
          <div className="card">
            <h3>Proven Success</h3>
            <p>Consistent track record of excellence in external examinations.</p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery">
        <h2>School Gallery</h2>
        <div className="gallery">
          <img src={Students} alt="Students" />
          <img src={classRoom} alt="Classroom" />
          <img src={Library} alt="Library" />
          <img src={Events} alt="School Event" />
          <img src={Sport} alt="Sports" />
          <img src={Gradutions} alt="Gradutions" />
        </div>
      </section>
      <section>
              <ParentTestimonials />
      </section>
    </div>
  );
}

export default Home;
