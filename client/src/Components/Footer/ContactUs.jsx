import React, { useState } from 'react';
import './ContactForm.css'
import Footer from './Footer';
import Navbar from '../Navbar/Navbar';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    issueType: 'Feedback',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Your email address where you want to receive messages
    const recipientEmail = 'asglobalsofttech23@gmail.com'; // Replace with your email
    
    // Subject line for the email
    const subject = `Contact Form: ${formData.issueType} - ${formData.name}`;
    
    // Body of the email with formatted content
    const body = `
Name: ${formData.name}
Email: ${formData.email}
Issue Type: ${formData.issueType}

Message:
${formData.message}

---
This message was sent from the contact form on your website.
    `.trim();

    // Create mailto link
    const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open user's default email client
    window.location.href = mailtoLink;
    
    // Optional: Reset form after submission
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        issueType: 'Feedback',
        message: ''
      });
    }, 1000);
  };

  return (
    <>
      <Navbar/>
      <div className="contact-form-wrapper">
        <div className="contact-form-container">
          <div className="contact-form-header">
            <h2 className="contact-form-title">How can we help?</h2>
            <p className="contact-form-help-text">
              Fill out the form below, and we'll get back to you soon.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="contact-form-group">
                <label className="contact-form-label">Name</label>
                <input
                  className="contact-form-input"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="contact-form-group">
                <label className="contact-form-label">Email</label>
                <input
                  className="contact-form-input"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  required
                />
              </div>
            </div>

            <div className="contact-form-group">
              <label className="contact-form-label">Issue Type</label>
              <select
                className="contact-form-select"
                name="issueType"
                value={formData.issueType}
                onChange={handleChange}
              >
                <option value="Feedback">Feedback</option>
                <option value="Categories">Categories</option>
                <option value="Payment">Payment</option>
                <option value="My Account">My Account</option>
                <option value="Technical">Technical</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="contact-form-group">
              <label className="contact-form-label">What can we help you with?</label>
              <textarea
                className="contact-form-textarea"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your issue or feedback"
                required
              />
            </div>

            <button className="contact-form-submit" type="submit">Send Message</button>
          </form>
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default ContactForm;