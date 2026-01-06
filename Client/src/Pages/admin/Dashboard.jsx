import React from "react";
import { useSelector } from "react-redux";

const Dashboard = () => {
  const { user } = useSelector((store) => store.auth);
  const courses = useSelector((store) => store.course.course) || [];

  // 🔢 Calculations
  const totalCourses = courses.length;
  const activeCourses = courses.filter(
    (course) => course.isPublished === true
  ).length;

  return (
    <div className="flex bg-gray-100 min-h-full">
      <div className="flex-1 p-6 space-y-6">

        {/* Welcome */}
        <section className="bg-blue-500 text-white rounded-lg p-6">
          <h1 className="text-2xl font-bold">
            Welcome back, {user?.name} 👋
          </h1>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Total Courses */}
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h2 className="text-3xl font-bold text-blue-600">
              {totalCourses}
            </h2>
            <p className="text-gray-600 mt-2">
              Total Created Courses
            </p>
          </div>

          {/* Active Courses */}
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h2 className="text-3xl font-bold text-green-600">
              {activeCourses}
            </h2>
            <p className="text-gray-600 mt-2">
              Active Courses
            </p>
          </div>

        </section>
      </div>
    </div>
  );
};

export default Dashboard;