'use client';
import axios from 'axios';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [projectLength,setprojectLength]=useState(0)
  const [totalProject,setTotalProject]=useState([])
  const [totalImage,setTotalImage]=useState(0)
  const [totalSkill,setTotalSkill]=useState(0)
  
  useEffect(()=>{
    axios.get('https://my-portfolio-backend-virid.vercel.app/api/datas')
    .then(res=>{
      setprojectLength(res.data.length)
      setTotalProject(res.data)
      // console.log(res)
    })
    .catch(err=>console.log(err))

    axios.get('https://my-portfolio-backend-virid.vercel.app/api/images')
    .then(res=>setTotalImage(res.data.length))
    .catch(err=>console.log(err))

    axios.get('https://my-portfolio-backend-virid.vercel.app/api/skills')
    .then(res=>setTotalSkill(res.data.length))
    .catch(err=>console.log(err))
  },[])

  const handleDelete=async(id)=>{
    try {
      await axios.delete(`https://my-portfolio-backend-virid.vercel.app/api/datas/${id}`)
      alert('project deleted successfully !')
      setTotalProject(totalProject.filter(p=>p._id!==id))
      setprojectLength(prev=>prev-1)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <section className="p-6 mt-20 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
          <h2 className=" font-medium mb-2 text-blue-500">Total Projects</h2>
          <p className="text-3xl font-bold text-blue-600">{projectLength}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
          <h2 className="text-green-500 font-medium mb-2">Total Images</h2>
          <p className="text-3xl font-bold text-green-600">{totalImage}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
          <h2 className="text-purple-600 font-medium mb-2">Total Skills</h2>
          <p className="text-3xl font-bold text-purple-600">{totalSkill}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
          <h2 className="text-red-500 font-medium mb-2">Total Users</h2>
          <p className="text-3xl font-bold text-red-600">1</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href='/admin/post_project' className="bg-blue-500 text-white py-3 px-4 rounded-lg shadow hover:bg-blue-600 transition">
            Add New Project
          </Link>
          <Link href='/admin/post_image' className="bg-green-500 text-white py-3 px-4 rounded-lg shadow hover:bg-green-600 transition">
            Upload Image
          </Link>
          <Link href='/admin/post_skill' className="bg-purple-500 text-white py-3 px-4 rounded-lg shadow hover:bg-purple-600 transition">
            Add Skill
          </Link>
          <button className="bg-red-500 text-white py-3 px-4 rounded-lg shadow hover:bg-red-600 transition">
            Add User
          </button>
        </div>
      </div>

      {/* Recent Projects Table */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Recent Projects</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white rounded-lg shadow-md">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border-b text-primary">ID</th>
                <th className="py-2 px-4 border-b text-red-500">Project Name</th>
                <th className="py-2 px-4 border-b text-blue-500">Project description</th>
                <th className="py-2 px-4 border-b text-green-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {/* Example rows */}
             {
              totalProject.map((p,index)=> <tr key={p._id} className="hover:bg-gray-50 text-center">
              <td className={`py-2 px-4 border-b text-primary`}>{index+1}</td>
              <td className="py-2 px-4 border-b text-red-500">{p.title}</td>
              <td className="py-2 px-4 border-b text-blue-500">{p.desc.slice(0,22)}...</td>
              <td className="py-2 px-4 border-b text-green-600 font-semibold space-x-4">
                <Link href={`/admin/${p._id}`} ><button  className='border border-green-600 px-4 py-2 rounded-lg text-xs'>Update</button></Link>
                <button onClick={()=>handleDelete(p._id)} className='border border-green-600 px-4 py-2 rounded-lg text-xs'>Delete</button>
              </td>
            </tr>)
             }
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
