import Hero from '../components/Hero'
import React from 'react'
import { coursesJson } from './Courses'
import CourseCard from '@/components/CourseCard'
import { useSelector } from 'react-redux'
const Home = () => {
  const {course} = useSelector(store => store.course)
  return (
    <div>
      <Hero />
      <div className='py-10'>
      <h1
  className="
    text-4xl md:text-5xl font-extrabold text-center mb-4
    tracking-wide leading-tight
    bg-gradient-to-r from-blue-500 to-indigo-400
    bg-clip-text text-transparent"
    style={{
      fontFamily:
        "Georgia, 'Times New Roman', Times, serif",
    }}
>
  Our Courses
</h1>


  <p className='text-center text-gray-600 font-bold text-lg'>Explore our curated courses to boost your skills and career. Whether you're a beginner or an expert, we have something for everyone.</p>
<div className='max-w-7xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
{
  course?.slice(0,6).map((course,index)=>{
    return <CourseCard key={index} course={course}/>
  })
}
</div>
          </div>
      
    </div>
  )
}

export default Home
