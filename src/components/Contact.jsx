import React, { useState } from "react";

function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks! We received your message:\nEmail: ${email}\nMessage: ${message}`);
    setEmail("");
    setMessage("");
  };

  return (
    <div className="contact" id="contact">
      <h1>CONTACT ME</h1>
      <div className="contact-container">
        <div className="social-links">
          <a href="https://www.linkedin.com/in/bareera-mahmood-55a043362" target="_blank" rel="noreferrer">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="https://github.com/Bareera20-collab" target="_blank" rel="noreferrer">
            <i className="fab fa-github"></i>
          </a>
        </div>
        <div className="divider">
          <span>OR</span>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Your Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea
            placeholder="Message..."
            rows="5"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
