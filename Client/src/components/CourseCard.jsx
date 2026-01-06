import React from 'react'

import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'


const CourseCard = ({ course }) => {
  const navigate = useNavigate()
  const {user} = useSelector(store=>store.auth)
  return (
    <Card className="rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      <img
        src={course.courseThumbnail}
        alt={course.courseTitle}
        className="w-full h-50 object-contain"
      />

      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          {course.courseTitle}
        </h3>

        <p className="text-gray-600 text-sm mb-4">
          {course.subTitle}
        </p>

        <Button onClick={()=>navigate(user ? `/courses/${course._id}`:"/login")} className="w-full">
          View Course
        </Button>
      </CardContent>
    </Card>
  )
}

export default CourseCard
