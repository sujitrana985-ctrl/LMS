import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import axios from 'axios'
import { ArrowLeft, Lock, PlayCircle } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { Separator } from '@radix-ui/react-select'

const CourseDetails = () => {
  const navigate = useNavigate()
  const params = useParams()
  const courseId = params.courseId
  const { course } = useSelector(store => store.course)
  const selectedCourse = course.find(course => course._id === courseId)
  const [courseLecture, setCourseLecture] = useState(null)
  const [selectedLecture, setSelectedLecture] = useState(null)

  useEffect(() => {
    const getCourseLecture = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/v1/course/${courseId}/lecture`,
          { withCredentials: true }
        )
        if (res.data.success) {
          setCourseLecture(res.data.lectures)
          setSelectedLecture(res.data.lectures[0]) 
        }
      } catch (error) {
        console.log(error)
      }
    }
    getCourseLecture()
  },[courseId])

  return (
    <div className="bg-gray-100 md:p-20">
      <Card className="max-w-7xl mx-auto bg-white shadow-md rounded-md pt-5 mt-14">

        {/* Header */}
        <div className="px-6 py-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Button
                size="icon"
                variant="outline"
                className="rounded-full"
                onClick={() => navigate('/')}
              >
                <ArrowLeft size={16} />
              </Button>
              <h1 className="md:text-2xl font-bold text-gray-800">
                {selectedCourse.courseTitle}
              </h1>
            </div>
          </div>
        </div>

        {/* Course Overview */}
        <div className="p-6">
          <div className="flex flex-col lg:flex-row gap-8">
            <img
              src={selectedCourse.courseThumbnail}
              alt="Thumbnail"
              className="w-full lg:w-1/3 rounded-md"
            />

            <div className="flex-1">
              <p className="text-gray-800 mb-3 font-semibold capitalize">
                {selectedCourse.subTitle}
              </p>

              <p
                className="text-gray-700 mb-4"
                dangerouslySetInnerHTML={{
                  __html: selectedCourse.description,
                }}
              />

              <p className="font-semibold text-gray-800 mb-2">
                ⭐⭐⭐⭐⭐ (4.8) | 1,200 reviews
              </p>

              <div className="mb-4">
                <p className="text-2xl font-bold text-gray-800">
                  ₹{selectedCourse.coursePrice}
                </p>
                <p className="text-gray-500 line-through">₹599</p>
              </div>

              <ul className="space-y-2">
                <li className="text-gray-600">✔ 30+ hours of video content</li>
                <li className="text-gray-600">✔ Lifetime access</li>
                <li className="text-gray-600">✔ Certificate of completion</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Course Info */}
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3">
            What You'll Learn
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Build dynamic web apps with React & Node.js</li>
            <li>Deploy using Vercel & Netlify</li>
            <li>Work with REST APIs & databases</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-800 mt-6 mb-2">
            Requirements
          </h2>
          <p className="text-gray-700">
            Basic programming knowledge is helpful.
          </p>

          <h2 className="text-xl font-bold text-gray-800 mt-6 mb-2">
            Who This Course is For
          </h2>
          <p className="text-gray-700">
            Beginners, aspiring developers & professionals.
          </p>
        </div>

        {/* Curriculum */}
        {
          courseLecture?.length == 0 ? null :
            <div className="flex flex-col md:flex-row gap-10 p-6">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800">
                  Course Curriculum
                </h2>
                <p className="text-gray-600 italic mb-4">
                  {courseLecture?.length} Lectures
                </p>

                <div className="space-y-3">
                  {
  courseLecture?.map((lecture, index) => (
    <div
      key={index}
      onClick={() => lecture.videoUrl && setSelectedLecture(lecture)}
      className={`flex items-center gap-3 p-3 rounded-md cursor-pointer 
      ${selectedLecture?._id === lecture._id ? "bg-blue-100" : "bg-gray-100 hover:bg-gray-200"}`}
    >
      {lecture.videoUrl
        ? <PlayCircle size={20} className="text-green-600" />
        : <Lock size={20} className="text-gray-500" />
      }

      <p className="text-gray-800">
        {lecture.lectureTitle}
      </p>
    </div>
  ))
}
                </div>
              </div>

              {/* Video Card */}
              <div className="w-full lg:w-1/3">
                <Card>
                  <CardContent className="p-4">
                    <div className="aspect-video mb-3">
                      <video
  key={selectedLecture?.videoUrl} 
  src={selectedLecture?.videoUrl}
  controls
  style={{ width: "100%", height: "100%" }}
>
  Your browser does not support the video tag.
</video>


                    </div>
                    <h3 className="font-semibold text-gray-800">
                      {selectedLecture?.lectureTitle || "Lecture Title"}

                    </h3>
                    <Separator className="my-3" />
                    <p className="text-gray-600 text-sm">
                    Must watch all the lectures
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Continue Course</Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
        }

        {/* Instructor Section (Improved) */}
        <div className="p-6 border-t">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Instructor
          </h2>

          <div className="flex flex-col sm:flex-row items-center gap-5 bg-gray-50 p-5 rounded-md">
            <img
              src={selectedCourse.creator.photoUrl}
              alt="Instructor"
              className="w-20 h-20 rounded-full object-cover border"
            />

            <div className="text-center sm:text-left">
              <h3 className="text-lg font-bold text-gray-800">
                {selectedCourse.creator.name}
              </h3>
              <p className="text-gray-600 text-sm mb-2">
                Senior Full Stack Developer
              </p>
              <p className="text-gray-700 text-sm">
                {selectedCourse.creator.description}
              </p>
            </div>
          </div>
        </div>

      </Card>
    </div>
  )
}

export default CourseDetails