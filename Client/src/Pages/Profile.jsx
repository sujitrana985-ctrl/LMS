import React, { useState } from 'react'
import userlogo from '../assets/userlogo.jpg'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from '@radix-ui/react-label'
import { Input } from '@/components/ui/input'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

const Profile = () => {
  const dispatch = useDispatch()
  const { user } = useSelector(store => store.auth)

  const [input, setInput] = useState({
    name: user?.name,
    description: user?.description,
    file: user?.photoUrl
  })

  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

  const changeEventHandler = (e) => {
    const { name, value } = e.target
    setInput(prev => ({ ...prev, [name]: value }))
  }

  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] })
  }

  const submitHandler = async (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append("name", input.name)
    formData.append("description", input.description)
    if (input?.file) formData.append("file", input.file)

    try {
      setLoading(true)
      const res = await axios.put(
        'http://localhost:3000/api/v1/user/profile/update',
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      )

      if (res.data.success) {
        setOpen(false)
        toast.success(res.data.message)
        dispatch(setUser(res.data.user))
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-14">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl p-10">

        <div className="flex flex-col md:flex-row items-center md:items-start gap-10">

          {/* Profile Image */}
          <div className="relative">
            <div className="w-44 h-44 rounded-full overflow-hidden ring-4 ring-blue-500 shadow-xl">
              <img
                src={user?.photoUrl || userlogo}
                alt="profile"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="absolute bottom-2 right-2 bg-blue-500 text-white text-xs px-3 py-1 rounded-full shadow">
              {user?.role}
            </span>
          </div>

          {/* User Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl font-extrabold text-gray-800">
              Welcome, {user?.name?.split(" ")[0] || "User"}
            </h1>

            <p className="text-gray-500 mt-2">
              <span className="font-semibold">Email:</span>{" "}
              {user?.email || "Email Not Available"}
            </p>

            <p className="text-gray-500 mt-1 capitalize">
              <span className="font-semibold">Role:</span> {user?.role}
            </p>

            <div className="mt-4 bg-gray-50 border rounded-xl p-4">
              <p className="text-gray-700">
                <span className="font-semibold">Bio:</span>{" "}
                {user?.description || "Add your bio"}
              </p>
            </div>

            <Button
              onClick={() => setOpen(true)}
              className="mt-6 bg-gradient-to-r from-blue-500 to-indigo-500 hover:scale-105 transition-transform shadow-lg"
            >
              Edit Profile
            </Button>
          </div>
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[460px] rounded-2xl shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-center text-xl">
              Edit Profile
            </DialogTitle>
            <DialogDescription className="text-center">
              Update your personal information
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-5 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right font-medium">Name</Label>
              <Input
                name="name"
                value={input.name}
                onChange={changeEventHandler}
                className="col-span-3 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right font-medium">Description</Label>
              <Input
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                className="col-span-3 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right font-medium">Picture</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={changeFileHandler}
                className="col-span-3"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              onClick={submitHandler}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-500"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Please wait
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Profile
