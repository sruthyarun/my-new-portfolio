import React, { useState } from "react";
import axios from "axios";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value

    });
    console.log(form);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://my-portfolio-backend-7p3t.onrender.com/api/portfolio/contacts",
        form
      );

      alert(res.data.message);

    } catch (error) {
      alert(error.response?.data?.message || "Contact failed");
    }
  };

  return (
    < section className="section" id="contact" >

      <h2>Contact <span>Me</span></h2>

      <form className="contact-form" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Your Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          required
        />

        <textarea
          placeholder="Your Message"
          name="message"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn primary-btn">
          Send Message
        </button>

      </form>
    </section >

  );
}

export default Contact;
