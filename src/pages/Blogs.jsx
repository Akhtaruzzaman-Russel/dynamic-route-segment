import React, { useEffect, useState } from 'react'
import BlogCard from '../components/BlogCard'

const Blogs = () => {

    const [blogs, setBlogs]=useState([])

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts").then(response => response.json()).then(data => {
            // console.log(data)
            setBlogs(data)
        })
    }, [])

    // console.log(blogs)
  return (
    <div className='container mx-auto p-5'>
        <h1 className='text-3xl font-bold my-8 border-l-4 border-blue-800 pl-4'>All Blog Post</h1>

        <div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
            {
                blogs.map((blog) =>(
                    <BlogCard key={blog.id} blog={blog}/>
                ))
            }
        </div>
    </div>
  )
}

export default Blogs 