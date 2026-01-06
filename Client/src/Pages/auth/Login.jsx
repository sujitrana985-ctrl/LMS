
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import login from "../../assets/login.jpg" 
import axios from "axios"
import { toast } from "sonner"
import { useDispatch } from "react-redux"
import { setUser } from "@/redux/authSlice"

const Login = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const[input,setInput] = useState(
    {
    email:"",
    password:""
  })
  const handleChanged=(e)=>{
    const {name,value}= e.target;
    setInput((prev)=> ({
...prev,
[name]:value,
    }))
    

  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log(input)
try {
        const response = await axios.post('http://localhost:3000/api/v1/user/login',input,{
          headers:{
            "Content-Type": "application/json"
          },
          withCredentials:true
        })
        if(response.data.success){
          navigate("/")
          dispatch(setUser (response.data.user))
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

        {/* LEFT: LOGIN FORM */}
        <div className="w-full md:w-1/2 p-8">

          {/* Heading */}
          <h1 className="text-3xl font-extrabold text-center text-gray-800">
            Welcome Back
          </h1>
          <p className="text-center text-gray-500 mt-2 mb-8">
            Login in to your account
          </p>

          {/* Email */}
          <div className="space-y-2 mb-4">
            <Label>Email</Label>
            <Input
            name="email"
              type="email"
              value={input.email} 
              onChange={handleChanged}
              placeholder="Enter your email"
              className="rounded-lg"
            />
          </div>

          {/* Password */}
          <div className="space-y-2 mb-6">
            <Label>Password</Label>
            <Input
            name="password"
              type="password"
              value={input.password}
              onChange={handleChanged}
              placeholder="Enter your password"
              className="rounded-lg"
            />
          </div>

          {/* Button */}
          <Button onClick={handleSubmit} className="w-full rounded-full bg-blue-600 hover:bg-blue-700 py-6 text-lg font-semibold transition">
            Login
          </Button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <hr className="flex-grow border-t border-gray-300" />
            <span className="mx-4 text-gray-500">OR</span>
            <hr className="flex-grow border-t border-gray-300" />
          </div>

          {/* Footer */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-600 font-medium hover:underline">
              Sign Up
            </Link>
          </p>

        </div>

        {/* RIGHT: IMAGE */}
        <div className="hidden md:block md:w-1/2">
          <img
            src={login}
            alt="Login"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </div>
  )
}

export default Login
