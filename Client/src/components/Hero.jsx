import React from "react";
import { Award, Search, User } from "lucide-react";
import css from "../assets/css.png";
import node from "../assets/node.png";
import react from "../assets/react.png";
import js from "../assets/js.png";
import Student1 from "../assets/Student1.png";
import CountUp from "react-countup";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="bg-slate-800 pt-14">
      <div className="lg:h-[700px] max-w-7xl mx-auto flex md:flex-row flex-col gap-10 items-center">

        {/* text section */}
        <div className="space-y-7 px-4 md:px-0">
          <h1
  className="text-4xl mt-10 md:mt-0 md:text-6xl font-extrabold leading-tight tracking-wide"
  style={{
    fontFamily:
      "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif",
  }}
>
  <span className="text-gray-200">Explore Our</span>{" "}
  <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-500 bg-clip-text text-transparent">
    14000+
  </span>
  <br />
  <span className="bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">
    Online Courses
  </span>{" "}
  <span className="text-gray-300">For All</span>
</h1>

          <p className="text-gray-300 text-lg italic font-semibold">
            Creative beautiful, responsive web application with our powerful
            tools and components.
          </p>

          <div className="mt-6">
  <Link
    to="/courses"
    className="inline-flex items-center justify-center
               bg-blue-500 hover:bg-blue-600
               text-white font-semibold
               px-8 py-4 rounded-full shadow-lg
               text-lg transition"
  >
    Get Started
  </Link>
</div>
</div>

        {/* image section */}
<div className="relative flex md:h-[700px] items-end px-4 md:px-0">

  {/* CSS */}
  <div className="absolute top-24 left-0 animate-float">
    <img src={css} alt="CSS" className="w-20 h-20" />
  </div>

  {/* Node */}
  <div className="absolute top-10 right-12 animate-bounceSlow">
    <img src={node} alt="Node" className="w-20 h-20" />
  </div>

  {/* React */}
  <div className="absolute bottom-32 left-0 animate-spinSlow">
    <img src={react} alt="React" className="w-20 h-20" />
  </div>

  {/* JavaScript */}
  <div className="absolute bottom-20 right-0 animate-float">
    <img src={js} alt="JavaScript" className="w-20 h-20" />
  </div>

          {/* Student Image */}
          <img
            src={Student1}
            alt="Student"
            className="w-[420px] md:w-[520px] lg:w-[600px] h-auto object-contain z-10"
          />

<div className='bg-slate-200 hidden md:flex gap-3 items-center rounded-md absolute top-[28%] left-0 px-4 py-2'>
  <div className='rounded-full bg-green-500 p-2 text-white'>
    <Award />
  </div>
  <div>
    <h2 className='font-bold text-2xl'>
      <CountUp end={685} />+
    </h2>
    <p className='italic text-sm text-gray-600 leading-none'>
      Certified Students
    </p>
  </div>
</div>
          <div className='bg-slate-200 hidden md:flex gap-3 items-center rounded-md absolute top-[38%] right-0
         px-4 py-2'>
            <div className='rounded-full bg-blue-400 p-2 text-white'>
               <User />
            </div>
            <div>
                <h2 className='font-bold text-2xl'><CountUp end={4500} />+</h2>
                <p className='italic text-sm text-gray-600 leading-none'>Active Students</p>


            </div>
         </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
