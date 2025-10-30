'use client'
import axios from 'axios';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';

const page = () => {
    const params =useParams()
    const id=params.id
    const [data,setData]=useState([])
    console.log(data)
    useEffect(()=>{
        axios.get('https://my-portfolio-backend-virid.vercel.app/api/datas')
        .then(res=>{
            const oneData=res.data.find(item=>item._id===id)
            setData(oneData)
        })
        .catch(error=>console.log(error))
    },[id])
    const handleUpdate=async(e)=>{
        e.preventDefault();
        const form = new FormData(e.target)
        const Title=form.get('title')
        const Desc=form.get('description')
        const Image=form.get('image')
        // const datas={title:Title,desc:Desc,image:Image}

        const data=new FormData()
      data.append('image',Image)
      axios.post('https://api.imgbb.com/1/upload?key=9680b301d85d640ef2127f120a152180',data)
      .then(res=>{
        const image=res.data.data.url
        const DATA = {title:Title,desc:Desc,image:image}
        // console.log(DATA)
        axios.patch('https://my-portfolio-backend-virid.vercel.app/api/datas',DATA)
        .then(res=>console.log('data is updated successfull',res.data))
        .catch(err=>console.log(err))
      })
      .catch(err=>console.log(err))
    }


    return (
        <section className="max-w-2xl mx-auto mt-20 px-6 py-10 bg-white rounded-2xl shadow-md border">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                Update Project Data
            </h2>

            <form onSubmit={handleUpdate} className="space-y-5">
               

                {/* Project Title */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">
                        Project Title
                    </label>
                    <input
                        type="text"
                        name="title"
                        value={data.title || ''}
                        onChange={(e)=>setData({...data,title:e.target.value})}
                        placeholder="Enter project title"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>

                {/* Project Description */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">
                        Project Description
                    </label>
                    <textarea
                        name="description"
                        rows="4"
                        value={data.desc || ''}
                        onChange={(e)=>{setData({...data,desc:e.target.value})}}
                        placeholder="Write project description..."
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                        required
                    ></textarea>
                </div>
                  {/* Image Upload */}
                  <div>
                    <label className="block text-gray-700 font-medium mb-1">
                        Project Image
                    </label>
                    <input
                        type="file"
                        name="image"
                        onChange={(e) => setData({ ...data, image: e.target.file })}
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
                >
                    Update Project
                </button>
            </form>
        </section>
    );
};

export default page;