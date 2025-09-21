import React from "react";
import Education from "./Education/Education";
import Experience from "./Experience/Experience";
import MySkills from "./MySkills/MySkills";

const Resume = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold">Resume</h1>
      <p className="border-4 w-20 border-[#ffc060] mt-3 mb-3"></p>

      <Education></Education>
      <Experience></Experience>
      <MySkills></MySkills>
    </div>
  );
};

export default Resume;
