'use client'
import axios from 'axios';
import React from 'react';

const Post_Skill = () => {
    const handleSubmit=async(e)=>{
        e.preventDefault();
        const formData=new FormData(e.target)
        const imagefile=formData.get('image')
        //    const DATA={title,desc,image}
        //    const imgbbRec = await axios.post('https://api.imgbb.com/1/upload?key=9680b301d85d640ef2127f120a152180',imagefile)
       const data=new FormData()
       data.append('image',imagefile)
       axios.post('https://api.imgbb.com/1/upload?key=9680b301d85d640ef2127f120a152180',data)
       .then(res=>{
         const images=res.data.data.url
         if(images){
    
          axios.post('https://my-portfolio-backend-virid.vercel.app/api/skills',{skill:images})
         .then(res=>alert('data is successfully uploaded!'))
         .catch(err=>console.log(err))
          alert('data is store successfull!')
         }
         else{console.log('something was wrong')}
         
       })
       .catch(err=>console.log(err))
     }
    return (
        <section className="max-w-3xl mx-auto mt-20 px-6 py-10 bg-white rounded-2xl shadow-md border">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Upload Your Skill
        </h2>
  
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Big Input Field */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Choose Image
            </label>
            <input
              type="file"
              name="image"
              accept="image/*"
              className="w-full h-40 border-dashed border-4 border-gray-300 rounded-lg px-4 py-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
            />
            
          </div>
  
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
          >
            Upload Image
          </button>
        </form>
      </section>
    );
};

export default Post_Skill;