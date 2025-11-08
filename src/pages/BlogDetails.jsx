import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'

const BlogDetails = () => {

     const {id} = useParams();

    //  console.log("ID:", id) 

    const [blog , setBlog] =useState(null);

        useEffect(()=>{
            fetch(`https://jsonplaceholder.typicode.com/posts/${id}`).then(response => response.json()).then(data => {
                // console.log(data)
                setBlog(data)
            })
        }, [])

console.log(blog)

if(!blog)return <p className='container mx-auto p-5'>Loding...</p>

  return (
    <div className='container mx-auto p-5'>

       <h1 className='text-3xl font-bold my-8 border-b border-blue-500 inline-block'> Blog Details Page </h1> 

       <div className='bg-white shadow-md max-w-sm rounded-md p-6 '>
        <h2 className='text-2xl font-bold mb-4'>{blog?.title}</h2>
        <p className='text-gray-700'>{blog?.body}</p>

        <Link to="/" className='inline-block p-1 rounded text-blue-600 mt-4 hover:text-black'>  ← Go Back </Link>

        {/* <button className='inline-block p-1 rounded text-blue-600 mt-4 hover:text-black'> ← Go Back </button> */}

       </div>
        
    </div>
  )
}

export default BlogDetails 