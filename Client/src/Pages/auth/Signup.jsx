import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup } from "@/components/ui/radio-group"
import axios from "axios"
import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import signup from "../../assets/signup.jpg";
import { toast } from "sonner"

const Signup = () => {
  const navigate = useNavigate()
  const [user,setUser] = useState({
    name:"",
    email:"",
    password:"",
    role:"student"

  })
  const handleChanged =(e) => {
    const{name,value} = e.target;
    setUser((prev)=>({
      ...prev,
      [name]:value
  }))
  }

  const handleSubmit =async (e) => {
    e.preventDefault(),
      console.log(user)
      try {
        const response = await axios.post('http://localhost:3000/api/v1/user/register',user,{
          headers:{
            "Content-Type": "application/json"
          },
          withCredentials:true
        })
        if(response.data.success){
          navigate('/login')
          toast.success(response.data.message)
        }else{
          toast.error("Something went wrong")
        }
      } catch (error) {
        console.log(error)
      }
    
  }
  
  return (
  <div className="min-h-screen pt-16 flex items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 px-4">
    
    <div className="flex w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden">

      {/* LEFT: SIGNUP FORM */}
      <div className="w-full md:w-1/2 p-8">

        {/* Heading */}
        <h1 className="text-3xl font-extrabold text-center text-gray-800">
          Create Account
        </h1>
        <p className="text-center text-gray-500 mt-2 mb-8">
          Join us and start learning today
        </p>

        {/* Full Name */}
        <div className="space-y-2 mb-4">
          <Label>Full Name</Label>
          <Input
  type="text"
  name="name"
  value={user.name}
  onChange={handleChanged}
  autoComplete="name"
  placeholder="Enter your full name"
/>

        </div>

        {/* Email */}
        <div className="space-y-2 mb-4">
          <Label>Email</Label>
          <Input
  type="email"
  name="email"
  value={user.email}
  onChange={handleChanged}
  autoComplete="email"
  placeholder="Enter your email"
/>

        </div>

        {/* Password */}
        <div className="space-y-2 mb-6">
          <Label>Password</Label>
          <Input
            type="password"
            placeholder="Enter your password"
            name="password"
            value={user.password}
            onChange={handleChanged}
            className="rounded-lg"
          />
        </div>

        {/* Role */}
        <div className="mb-6">
          <Label className="block mb-2">Select Role</Label>
          <RadioGroup  className="flex gap-6">
            <div className="flex items-center gap-2">
              <Input 
              type="radio"
              id="role1"
              name="role"
              value="student"
              checked={user.role === 'student'}
              onChange={handleChanged}

              />
              <Label htmlFor="role1">Student</Label>
            </div>
            <div className="flex items-center gap-2">
              <Input 
              type="radio"
              id="role2"
              name="role"
              value="instructor"
              checked={user.role === 'instructor'}
              onChange={handleChanged}

              />
              <Label htmlFor="role2">Instructor</Label>
            </div>
          </RadioGroup>
        </div>

        {/* Button */}
        <Button onClick={handleSubmit} className="w-full rounded-full bg-blue-600 hover:bg-blue-700 py-6 text-lg font-semibold transition">
          Sign Up
        </Button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium hover:underline">
            Login
          </Link>
        </p>

      </div>

      {/* RIGHT: IMAGE */}
      <div className="hidden md:block md:w-1/2">
        <img
          src={signup}
          alt="Signup"
          className="w-full h-full object-cover"
        />
      </div>

    </div>
  </div>
)
}
export default Signup
