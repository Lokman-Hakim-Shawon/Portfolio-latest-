'use client'
import axios from 'axios';
import React from 'react';

const Post_Project = () => {
    // console.log(id)
    const handleSubmit=async(e)=>{
       e.preventDefault();
       const formData=new FormData(e.target)
       const title=formData.get('title');
       const desc=formData.get('description')
       const link=formData.get('link')
       const imagefile=formData.get('image')

      const data=new FormData()
      data.append('image',imagefile)
      axios.post('https://api.imgbb.com/1/upload?key=9680b301d85d640ef2127f120a152180',data)
      .then(res=>{
        const image=res.data.data.url
        const DATA = {title,link,desc,image}
        console.log(DATA)
        axios.post('https://my-portfolio-backend-virid.vercel.app/api/datas',DATA)
        .then(res=>alert('data is posted successfull',res))
        .catch(err=>console.log(err))
      })
      .catch(err=>console.log(err))
    }

    return (
        <section className="max-w-2xl mx-auto mt-20 px-6 py-10 bg-white rounded-2xl shadow-md border">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                Post a New Project
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
               

                {/* Project Title */}
                <div>
                    <label className="block text-gray-700 font-medium mb-1">
                        Project Title
                    </label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Enter project title"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>

                 {/* link upload */}
                 <div>
                    <label className="block text-gray-700 font-medium mb-1">
                        Live Link
                    </label>
                    <input
                        type="text"
                        name="link"
                        placeholder="Enter Live Link"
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
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition"
                >
                    Submit Project
                </button>
            </form>
        </section>
    );
};

export default Post_Project;
