import React from "react";
import "./ParentTestimonials.css";
import Parent1 from "../assets/Parent1.jpg"
import Parent2 from "../assets/Parent2.jpg"
import Parent3 from "../assets/parent3.jpg"

const testimonials = [
  {
    name: "Mr. Ademuyiwa",
    relation: "Parent of JSS 2 Student",
    feedback:
      "This school has truly transformed my child’s learning. The teachers are caring, and the environment is safe and nurturing.",
    image: Parent1,
  },
  {
    name: "Mrs. Junaid",
    relation: "Parent of SSS 1 Student",
    feedback:
      "I love how the school balances academics with moral upbringing. My son has grown in confidence and responsibility.",
    image: Parent2,
  },
  {
    name: "Mrs. Shodipo",
    relation: "Parent of SSS 2 Student",
    feedback:
      "The extracurricular activities are amazing. My daughter is not only excelling in her studies but also in sports and music.",
    image: Parent3,
  },
];

const ParentTestimonials = () => {
  return (
    <section className="testimonials-section" id="testimonials">
      <h2>Parents Testimonials</h2>
      <div className="testimonials-container">
        {testimonials.map((t, index) => (
          <div key={index} className="testimonial-card">
            <img src={t.image} alt={t.name} className="parent-img" />
            <p className="feedback">“{t.feedback}”</p>
            <h4>{t.name}</h4>
            <span>{t.relation}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ParentTestimonials;
