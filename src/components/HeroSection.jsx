import React from 'react';
import { Typewriter } from "react-simple-typewriter";

const HeroSection = () => {
  return (
    <section className="min-h-[90vh] flex flex-col-reverse md:flex-row items-center justify-between text-center md:text-left px-6 md:px-12 py-10 gap-10 border-b-8">
      
      {/* Left Section */}
      <div className="flex-1">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
          I'm a
          <span className="text-blue-500"> MERN Stack </span>
          Developer
        </h1>

        <p className="mt-6 text-gray-400 text-base sm:text-lg max-w-2xl mx-auto md:mx-0">
          <Typewriter
            words={[
              "I build scalable and interactive web applications using the power of MongoDB, Express, React, and Node.js.",
            ]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={100}
            deleteSpeed={60}
            delaySpeed={1500}
          />
        </p>

        <a
          href="https://drive.google.com/file/d/1gaAfcxmr3nb2or6_X2tk1mHW0GRHCXrC/view?usp=drive_link"
          target='_blank'
          className="inline-block mt-10 bg-gradient-to-r from-primary to-secondary px-8 py-3 rounded hover:from-purple-500 hover:to-red-500 transition-all duration-300 text-white"
        >
          View My Resume
        </a>
      </div>

      {/* Right Section (Profile Image) */}
      <div className="flex-1 flex justify-center relative">
        {/* Spinning Gradient Border */}
        <div className="absolute w-[200px] h-[200px] sm:w-[220px] sm:h-[220px] md:w-[240px] md:h-[240px] spin-border"></div>

        {/* Profile Image */}
        <img
          src="/images/LokmanProfile.png"
          alt="Lokman photo"
          className="rounded-full w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] md:w-[220px] md:h-[220px] object-cover relative z-10 mt-2"
        />
      </div>
    </section>
  );
};

export default HeroSection;
