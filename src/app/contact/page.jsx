"use client";
import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";

const page = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Connect with email sending service (EmailJS / backend API)
    console.log(formData);
    alert("Thank you for your message!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="max-w-3xl mx-auto px-6 py-24 text-center">
      <h1 className="text-4xl font-semibold mb-8 text-blue-500">Contact With Me</h1>
      <p className="text-black mb-12">
        <Typewriter
              words={["Send me a message directly through this form. I’ll get back to you as soon as possible."]}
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
          className="w-full px-4 py-3 rounded border border-primary text-gray-100 focus:outline-none focus:border-blue-500"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded border border-primary text-gray-100 focus:outline-none focus:border-blue-500"
          required
        />
        <textarea
          name="message"
          rows="6"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded  border border-primary text-gray-100 focus:outline-none focus:border-blue-500"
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

export default page;
