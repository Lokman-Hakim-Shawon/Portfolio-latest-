'use client';
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ProjectGrid() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const apiUrl = "https://my-portfolio-backend-virid.vercel.app/api/datas"; // replace with your live API link

    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error("Error fetching projects:", err));
  }, []);

  return (
    <section>
      <h2 className="text-3xl mb-10 font-semibold border-b border-gray-700 pb-2">
        My All Projects
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.length > 0 ? (
          projects.map((p) => (
            <Link
              href={`${p.link}`}
              key={p._id}
              className="group block overflow-hidden rounded-lg relative transition-transform duration-500 hover:scale-[1.02]"
            >
              <div className="relative w-full h-64 bg-gray-900">
                {/* <Image
                  src={p.image} // API should provide a full image URL
                  alt={p.title}
                  fill
                  style={{ objectFit: "cover" }}
                /> */}
                <img src={p.image} alt={p.title} className="w-full h-64 object-cover" />
                <div className="absolute group-hover:opacity-100 duration-500"></div>
                <div className="absolute bottom-1 text-white w-full text-center ">
                  {/* <div className="text-sm  text-black">{p.desc}</div> */}
                  <div className="text-lg font-semibold text-white bg-black bg-opacity-50 w-full">{p.title}</div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-500">Loading projects...</p>
        )}
      </div>
    </section>
  );
}
