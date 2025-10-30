'use client'
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import axios from 'axios';

const Galleries = () => {
  const [image,setImage]=useState([])
  useEffect(()=>{
    axios.get('https://my-portfolio-backend-virid.vercel.app/api/images')
    .then(res=>setImage(res.data))
    .catch(err=>console.log(err))
  },[])

  return (
    <section>
      <h2 className="text-3xl mb-10 font-semibold border-b border-gray-700 pb-2 lg:mt-12 text-center md:text-left">
        Gallery
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {image.length>0?
        [...image].reverse().map((p) => (
          <Link
            href={`/projects/${p._id}`}
            key={p._id}
            className="block overflow-hidden rounded-lg relative transition-transform duration-500 hover:scale-[1.02]"
          >
            <div className="relative w-full h-64 bg-gray-900">
              <Image
                src={p.image}
                alt={`Project ${p.id}`}
                fill
                style={{ objectFit: "cover" }}
                className="rounded-lg"
              />
            </div>
          </Link>
        ))
        :
        <h1 className="">loading images...</h1>
        }
      </div>
    </section>
  );
};

export default Galleries;
