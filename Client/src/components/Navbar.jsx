import React from "react"
import { Button } from "./ui/button"
import { GraduationCap } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import axios from "axios"
import { setUser } from "@/redux/authSlice"
import { toast } from "sonner"

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {user} = useSelector(store=>store.auth)
  const logoutHandler = async (e) => {
    try {
      const res = await axios.get('http://localhost:3000/api/v1/user/logout',{withCredentials:true});
      if(res.data.success){
        navigate('/')

        dispatch(setUser(null))
        toast.success(res.data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message)
    }
  }

  return (
    <header className="fixed top-0 z-50 w-full backdrop-blur-md bg-gray-900/80 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <GraduationCap className="w-9 h-9 text-blue-400 group-hover:rotate-6 transition" />
          <h1 className="text-2xl font-extrabold tracking-wide text-white">
            Learn<span className="text-blue-400">ify</span>
          </h1>
        </Link>

        {/* Menu */}
        <nav>
          <ul className="flex items-center gap-8 text-lg font-medium text-gray-200">

            <Link to="/">
              <li className="hover:text-blue-400 transition cursor-pointer">
                Home
              </li>
            </Link>

            <Link to="/courses">
              <li className="hover:text-blue-400 transition cursor-pointer">
                Courses
              </li>
            </Link>

            {!user ? (
              <div className="flex items-center gap-3">
                <Link to="/login">
                  <Button
                    variant="ghost"
                    className="cursor-pointer text-white hover:text-blue-400 hover:bg-white/10"
                  >
                    Login
                  </Button>
                </Link>

                <Link to="/signup">
                  <Button className="cursor-pointer rounded-full bg-blue-500 hover:bg-blue-600 px-6">
                    Signup
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-5">
                {
                  user.role === "instructor" && <Link to="/admin/dashboard"><li className='hover:text-blue-400 transition cursor-pointer'>Admin</li></Link>
                }
                <Link to="/profile">
                <Avatar className="ring-2 ring-blue-400">
                  <AvatarImage src={user.photoUrl} />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                </Link>
                

                <Button onClick={logoutHandler} className="rounded-full bg-blue-500 hover:bg-blue-600 px-5">
                  Logout
                </Button>
              </div>
            )}

          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
