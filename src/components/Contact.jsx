'use client';
import React, { useState } from 'react';
import { Typewriter } from 'react-simple-typewriter';
import emailjs from 'emailjs-com';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send email using EmailJS
      await emailjs.send(
        "service_86w84eo",   // 🟢 Replace with your EmailJS service ID
        "template_k7ull52",  // 🟢 Replace with your EmailJS template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "8FMBiK8v9V0tixVl2"    // 🟢 Replace with your EmailJS public key
      );

      alert("✅ Your message has been sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("❌ Email sending failed:", error);
      alert("Failed to send message. Please try again later.");
    }
  };

  return (
    <section className="max-w-3xl mx-auto lg:py-24 text-center">
      <h1 className="text-4xl lg:text-4xl font-semibold lg:mb-8 text-blue-500">
        Contact With Me
      </h1>
      <p className="text-black mb-12">
        <Typewriter
          words={[
            "Send me a message directly through this form. I’ll get back to you as soon as possible.",
          ]}
          loop={true}
          cursor
          cursorStyle="|"
          typeSpeed={100}
          deleteSpeed={60}
          delaySpeed={1500}
        />
      </p>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded border border-primary text-black focus:outline-none focus:border-blue-500"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded border border-primary text-black focus:outline-none focus:border-blue-500"
          required
        />
        <textarea
          name="message"
          rows="6"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded border border-primary text-black focus:outline-none focus:border-blue-500"
          required
        ></textarea>

        <button
          type="submit"
          className="self-center px-8 py-3 rounded text-white font-semibold
                     bg-gradient-to-r from-primary to-secondary
                     hover:from-purple-500 hover:to-red-500
                     transition-all duration-300"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
