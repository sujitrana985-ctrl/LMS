import React, { useEffect } from "react"
import CourseCard from "@/components/CourseCard"
import axios from "axios"
import { useDispatch, useSelector } from "react-redux"
import { setCourse } from "@/redux/courseSlice"

export const coursesJson = [
  {
    id: 1,
    title: "Full Stack Web Development",
    description:
      "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB to become a full stack developer.",
    image: "/images/fullstack.jpg",
  },
  {
    id: 2,
    title: "React JS Mastery",
    description:
      "Master React fundamentals, hooks, routing, and build real-world projects.",
    image: "/images/react.jpg",
  },
  {
    id: 3,
    title: "JavaScript Basics to Advanced",
    description:
      "Understand JavaScript concepts from basics to advanced with hands-on examples.",
    image: "/images/javascript.jpg",
  },
  {
    id: 4,
    title: "UI/UX Design Fundamentals",
    description:
      "Learn design principles, Figma, wireframing, and user experience best practices.",
    image: "/images/uiux.jpg",
  },
  {
    id: 5,
    title: "Python for Beginners",
    description:
      "Start your programming journey with Python and build logic through practical coding.",
    image: "/images/python.jpg",
  },
  {
    id: 6,
    title: "Data Structures & Algorithms",
    description:
      "Improve problem-solving skills with DSA concepts and coding challenges.",
    image: "/images/dsa.jpg",
  },
]

const Courses = () => {
 const dispatch = useDispatch()
 const {course} = useSelector(store => store.course)
  useEffect(()=>{
    const getAllPublishedCourse = async ()=> {
      try {
        const res = await axios.get(`http://localhost:3000/api/v1/course/published-courses`,{withCredentials:true})
        if(res.data.success){
          dispatch(setCourse(res.data.courses))
        }
      } catch (error) {
        console.log(error);
      }
    }
    getAllPublishedCourse()
  })
  return (
    <div className="pt-16 bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-14">
        
        {/* Heading Section */}
        <div className="text-center max-w-3xl mx-auto mb-14">
  <h1
    className="text-4xl md:text-5xl font-extrabold text-center mb-4
    tracking-wide leading-tight
    bg-gradient-to-r from-blue-500 to-indigo-400
    bg-clip-text text-transparent"
    style={{
      fontFamily:
        "Georgia, 'Times New Roman', Times, serif",
    }}
  >
    Explore Our Courses
  </h1>

          <p className="text-gray-600 font-bold text-lg">
            Upgrade your skills with industry-ready courses designed for beginners
            to professionals.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {course?.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default Courses
