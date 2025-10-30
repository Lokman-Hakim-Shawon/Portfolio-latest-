import axios from 'axios';
import React, { useEffect, useState } from 'react';

const Skills = () => {
  const [skills,setSkills]=useState([])
  useEffect(()=>{
    axios.get('https://my-portfolio-backend-virid.vercel.app/api/skills')
    .then(res=>setSkills(res.data))
    .catch(err=>console.log(err))
  },[])
  return (
    <section className="py-12 lg:px-6 md:px-12">
      <h2 className="text-3xl mb-10 font-semibold border-b border-gray-700 pb-2 text-center md:text-left">
        My Skills
      </h2>

      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6 gap-x-4">
        {skills.map((skill) => (
          <li key={skill._id} className="flex flex-col items-center w-full">
            {/* Image Div */}
            <div
              className="lg:w-full w-32 h-36 sm:h-40 rounded-lg border-2  overflow-hidden hover:scale-105 transition-transform duration-300"
              style={{
                backgroundImage: `url(${skill.skill})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            ></div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
