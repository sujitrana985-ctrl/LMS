import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import axios from 'axios'
import { Loader2 } from 'lucide-react'

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

const CreateCourse = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [courseTitle,setCourseTitle] = useState("")
  const [category,setCategory] = useState("")
  const getSelectedCategory = (value) => {
    setCategory(value)
  }
  const createCourseHandler = async () =>{
    try {
      setLoading(true)
      const res = await axios.post('http://localhost:3000/api/v1/course/', {courseTitle,category},{
        headers: {
          "Content-Type":"application/json"
        },
        withCredentials:true
      })
      if(res.data.success){
        navigate('/admin/course')
        toast.success(res.data.message)

      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="min-h-screen p-6 md:p-10 md:pr-20 bg-gray-50">
      
      {/* Heading */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold">
          Let's Add <span className="text-blue-500">Courses</span>
        </h1>
        <p className="text-base md:text-lg italic text-indigo-600 leading-relaxed">
  Here you can add and manage your courses easily.
</p>
      </div>

      {/* Form */}
      <div className="mt-10 max-w-lg space-y-6">

        {/* Title */}
        <div className="space-y-2">
          <Label>Title</Label>
          <Input
            type="text"
            value={courseTitle}
            onChange={(e)=>setCourseTitle(e.target.value)}
            placeholder="Your Course Name"
            className="bg-white"
          />
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label>Category</Label>
          <Select onValueChange={getSelectedCategory}>
            <SelectTrigger className="w-full bg-white">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>

            <SelectContent>
              <SelectGroup>
                <SelectLabel>Category</SelectLabel>
                <SelectItem value="Next js">Next js</SelectItem>
                <SelectItem value="Data Science">Data Science</SelectItem>
                <SelectItem value="Frontend Development">Frontend Development </SelectItem>
                <SelectItem value="Backend Development">Backend Development</SelectItem>
                <SelectItem value="Mern Stack Development">Mern Stack Development</SelectItem>
                <SelectItem value="Javascript">Javascript</SelectItem>
                <SelectItem value="Python">Python</SelectItem>
                <SelectItem value="Docker">Web Development</SelectItem>
                <SelectItem value="MongoDB">MongoDB</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className='flex gap-2'>
          <Button onClick={()=>navigate('/admin/course')} variant="outline">Cancel</Button>
          <Button  className="bg-blue-500 hover:bg-blue-600" disabled={loading} onClick={createCourseHandler}>
            {
              loading ? <><Loader2 className='animate-spin mr-1 h-4 w-4'/>Please Wait</>  : "Create"
            }
            </Button>
        </div>

      </div>
    </div>
  )
}

export default CreateCourse
