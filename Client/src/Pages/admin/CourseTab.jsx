
import React, { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setCourse } from "@/redux/courseSlice";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

const CourseTab = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { course } = useSelector((store) => store.course);
  const selectedFromStore = course.find((c) => c._id === courseId);

  const [selectedCourse, setSelectedCourse] = useState(selectedFromStore);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const [input, setInput] = useState({
    courseTitle: "",
    subTitle: "",
    category: "",
    courseLevel: "",
    coursePrice: "",
    courseThumbnail: "",
  });

  const [previewThumbnail, setPreviewThumbnail] = useState("");

  /* ================= FETCH COURSE ================= */
  const getCourseById = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/v1/course/${courseId}`,
        { withCredentials: true }
      );

      if (res.data.success) {
        setSelectedCourse(res.data.course);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCourseById();
  }, [courseId]);

  /* ================= SYNC STATE ================= */
  useEffect(() => {
    if (selectedCourse) {
      setInput({
        courseTitle: selectedCourse.courseTitle || "",
        subTitle: selectedCourse.subTitle || "",
        category: selectedCourse.category || "",
        courseLevel: selectedCourse.courseLevel || "",
        coursePrice: selectedCourse.coursePrice || "",
        courseThumbnail: "",
      });

      setDescription(selectedCourse.description || "");
      setPreviewThumbnail(selectedCourse.courseThumbnail || "");
    }
  }, [selectedCourse]);

  /* ================= HANDLERS ================= */
  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const selectCategory = (value) => {
    setInput({ ...input, category: value });
  };

  const selectCourseLevel = (value) => {
    setInput({ ...input, courseLevel: value });
  };

  const selectThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setInput({ ...input, courseThumbnail: file });
      const reader = new FileReader();
      reader.onloadend = () => setPreviewThumbnail(reader.result);
      reader.readAsDataURL(file);
    }
  };

  /* ================= UPDATE COURSE ================= */
  const updateCourseHandler = async () => {
    const formData = new FormData();
    formData.append("courseTitle", input.courseTitle);
    formData.append("subTitle", input.subTitle);
    formData.append("description", description);
    formData.append("category", input.category);
    formData.append("courseLevel", input.courseLevel);
    formData.append("coursePrice", input.coursePrice);
    if (input.courseThumbnail) {
      formData.append("file", input.courseThumbnail);
    }

    try {
      setLoading(true);
      const res = await axios.put(
        `http://localhost:3000/api/v1/course/${courseId}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        toast.success(res.data.message);

        dispatch(
          setCourse(
            course.map((c) =>
              c._id === courseId ? res.data.course : c
            )
          )
        );

        navigate("lecture");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to update course");
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE COURSE ================= */
  const removeCourseHandler = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );
    if (!confirmDelete) return;

    try {
      setLoading(true);
      const res = await axios.delete(
        `http://localhost:3000/api/v1/course/${courseId}`,
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        dispatch(setCourse(course.filter((c) => c._id !== courseId)));
        navigate("/admin/course");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete course");
    } finally {
      setLoading(false);
    }
  };

  /* ================= PUBLISH / UNPUBLISH ================= */
  const togglePublishUnpublish = async () => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/api/v1/course/${courseId}?publish=${!selectedCourse.isPublished}`,
        {},
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message);
        getCourseById();
      }
    } catch (error) {
      console.log(error);
    }
  };

  /* ================= UI ================= */
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <CardTitle>Basic Course Information</CardTitle>
          <CardDescription>
            Make changes to your course and save.
          </CardDescription>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={togglePublishUnpublish}
            className="bg-gray-800 hover:bg-gray-800"
          >
            {selectedCourse?.isPublished ? "Unpublish" : "Publish"}
          </Button>

          <Button
            variant="destructive"
            disabled={loading}
            onClick={removeCourseHandler}
          >
            {loading ? "Removing..." : "Remove course"}
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-6">
          <div>
            <Label>Title</Label>
            <Input
              name="courseTitle"
              value={input.courseTitle}
              onChange={changeEventHandler}
            />
          </div>

          <div>
            <Label>Subtitle</Label>
            <Input
              name="subTitle"
              value={input.subTitle}
              onChange={changeEventHandler}
            />
          </div>

          <div>
            <Label>Description</Label>
            <ReactQuill
              theme="snow"
              value={description}
              onChange={setDescription}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Category</Label>
              <Select value={input.category} onValueChange={selectCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                <SelectItem value="Next js">Next js</SelectItem>
                <SelectItem value="Data Science">Data Science</SelectItem>
                <SelectItem value="Frontend Development">Frontend Development</SelectItem>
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

            <div>
              <Label>Level</Label>
              <Select
                value={input.courseLevel}
                onValueChange={selectCourseLevel}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Advance">Advance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Price</Label>
              <Input
                type="number"
                name="coursePrice"
                value={input.coursePrice}
                onChange={changeEventHandler}
              />
            </div>
          </div>

          <div>
            <Label>Thumbnail</Label>
            <Input type="file" accept="image/*" onChange={selectThumbnail} />
            {previewThumbnail && (
              <img
                src={previewThumbnail}
                alt="thumbnail"
                className="w-64 mt-2"
              />
            )}
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => navigate("/admin/course")}>
              Cancel
            </Button>

            <Button
              className="bg-gray-800 hover:bg-gray-800"
              disabled={loading}
              onClick={updateCourseHandler}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save"
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CourseTab;