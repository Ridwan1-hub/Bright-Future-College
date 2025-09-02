// Contacts.js
import React, { useState } from "react";
import "./Contacts.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Message Sent:", formData);
    alert("Your message has been sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contacts-page">
      {/* Hero Section */}
      <div className="contacts-hero">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you! Reach out to us through any of the following ways.</p>
      </div>

      {/* Contact Info */}
      <div className="contact-info">
        <div className="info-card">
          <FaMapMarkerAlt className="info-icon" />
          <h3>Our Address</h3>
          <p>7 Alhaji sule Street, Makoko, Nigeria.</p>
        </div>
        <div className="info-card">
          <FaPhoneAlt className="info-icon" />
          <h3>Phone</h3>
          <p>+234 814 161 3604</p>
        </div>
        <div className="info-card">
          <FaEnvelope className="info-icon" />
          <h3>Email</h3>
          <p>info@brightfuturecollege.sch.ng</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="contact-form">
        <h2>Send Us a Message</h2>
        <form onSubmit={handleSubmit}  action="https://formspree.io/f/xyzdjjzr" method="POST">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <button type="submit">Send Message</button>
        </form>
      </div>

      {/* Map (Optional) */}
      <div className="contact-map">
        <iframe
          title="school-location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509355!2d144.95373631531595!3d-37.81627927975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577e7f8d0a3c7a!2sSchool!5e0!3m2!1sen!2sng!4v1614105973402!5m2!1sen!2sng"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default Contacts;
