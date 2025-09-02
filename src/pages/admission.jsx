import React, { useState } from "react";
import "./Admissions.css";

const classDescriptions = {
  JSS1: "Junior Secondary School 1 – The entry level into junior secondary education.",
  JSS2: "Junior Secondary School 2 – The second stage of junior secondary education.",
  SS1: "Senior Secondary School 1 – The entry level into senior secondary education.",
  SS2: "Senior Secondary School 2 – Preparation stage for WAEC & NECO exams.",
  WAEC: "West African Examination Council (WAEC) registration and preparation.",
  NECO: "National Examination Council (NECO) registration and preparation.",
};

function Admissions() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    classApplying: "",
    reason: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
     e.preventDefault();

    // Get existing applications from localStorage
    const existingData = JSON.parse(localStorage.getItem("admissions")) || [];

    // Add new application
    const updatedData = [...existingData, formData];

    // Save back to localStorage
    localStorage.setItem("admissions", JSON.stringify(updatedData));

    // Reset form
    setFormData({
      fullName: "",
      email: "",
      classApplying: "",
      reason: "",
    });

    // Close modal
    setShowForm(false);

    alert("Application submitted successfully!");
  };

  return (
    <div className="admissions-page">
      {/* Hero Section */}
      <section className="admissions-hero">
        <h1>Admissions</h1>
        <p>Join our community of excellence and prepare for a bright future.</p>
      </section>

      {/* Admission Process */}
      <section className="admission-process container">
        <h2>Our Admission Process</h2>
        <div className="process-steps">
          <div className="step">
            <h3>1. Application</h3>
            <p>Pick up or download the application form and submit with required documents.</p>
          </div>
          <div className="step">
            <h3>2. Entrance Exam</h3>
            <p>Applicants sit for an entrance test to evaluate academic ability.</p>
          </div>
          <div className="step">
            <h3>3. Interview</h3>
            <p>Successful candidates are invited for an interview with parents/guardians.</p>
          </div>
          <div className="step">
            <h3>4. Admission Offer</h3>
            <p>Admission letters are issued to students who meet all requirements.</p>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="requirements container">
        <h2>Admission Requirements</h2>
        <ul>
          <li>Completed Application Form</li>
          <li>Birth Certificate</li>
          <li>Recent Passport Photographs</li>
          <li>Previous School Results</li>
        </ul>
      </section>

      {/* Call To Action */}
      <section className="apply-now">
        <h2>Ready to Apply?</h2>
        <p>Take the first step towards an excellent education for your child.</p>
        <button className="apply-btn" onClick={() => setShowForm(true)}>Apply Now</button>
      </section>

      {/* Modal Form */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Admission Form</h2>
            <form onSubmit={handleSubmit}  action="https://formspree.io/f/xyzdjjzr" method="POST">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
              {/* <input
                type="text"
                name="classApplying"
                placeholder="Class Applying For"
                value={formData.classApplying}
                onChange={handleChange}
                required
              /> */}

                        {/* Dropdown for Class Applied */}
        <select
          className="classApplied"
          value={formData.classApplied}
          onChange={handleChange}
          required
        >
          <option value="">-- Select --</option>
          <option value="JSS1">JSS1</option>
          <option value="JSS2">JSS2</option>
          <option value="SS1">SS1</option>
          <option value="SS2">SS2</option>
          <option value="WAEC">WAEC</option>
          <option value="NECO">NECO</option>
        </select>

        {/* Show class description dynamically */}
        {formData.classApplied && (
          <p className="class-description">
            {classDescriptions[formData.classApplied]}
          </p>
        )}

             <textarea
                name="reason"
                placeholder="Why do you want to join?"
                rows="4"
                value={formData.reason}
                onChange={handleChange}
              ></textarea>
              <div className="form-actions">
                <button type="submit" className="submit-btn">Submit</button>
                <button type="button" className="close-btn" onClick={() => setShowForm(false)}>Close</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admissions;
