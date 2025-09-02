import React from "react";
import { FaWhatsapp, FaEnvelope, FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3 className="footer-logo">Bright Future College</h3>
        <p className="footer-text">Building the leaders of tomorrow with quality education.</p>
        
        <div className="footer-socials">
          {/* WhatsApp */}
          <a
            href="https://wa.me/2348141613604"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link whatsapp"
          >
            <FaWhatsapp /> WhatsApp
          </a>

          {/* Email */}
          <a
            href="mailto:ridwanademuyiwa26@gmail.com"
            className="social-link email"
          >
            <FaEnvelope /> Email
          </a>

          {/* Facebook */}
          <a
            href="https://facebook.com/yourpage"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link facebook"
          >
            <FaFacebook /> Facebook
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/yourpage"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link instagram"
          >
            <FaInstagram /> Instagram
          </a>

          {/* X (Twitter) */}
          <a
            href="https://twitter.com/yourpage"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link twitter"
          >
            <FaXTwitter /> 
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Bright Future College. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

