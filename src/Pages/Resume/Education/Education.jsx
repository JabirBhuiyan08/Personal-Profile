import React from "react";
import { FaGraduationCap } from "react-icons/fa";

const Education = () => {
  const educationData = [
    {
      title: "University School Of The Arts",
      year: "2007 — 2008",
      description:
        "Nemo enims ipsam voluptatem, blanditiis praesentium voluptum delenit atque corrupti, quos dolores et quas molestias exceptur.",
    },
    {
      title: "New York Academy Of Art",
      year: "2006 — 2007",
      description:
        "Ratione voluptatem sequi nesciunt, facere quisquams facere menda ossimus, omnis voluptas assumenda est omnis.",
    },
    {
      title: "High School Of Art And Design",
      year: "2002 — 2004",
      description:
        "Duis aute irure dolor in reprehenderit in voluptate, quila voluptas mag odit aut fugit, sed consequuntur magni dolores eos.",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 text-white">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <FaGraduationCap className="text-yellow-500" />
        Education
      </h2>
      <div className="border-l border-gray-700"></div>
      <div className="relative border-l border-gray-700">
        {educationData.map((edu, idx) => (
          <div key={idx} className="mb-8 ml-6 relative">
            {/* Dot */}
            <span className="absolute -left-[30px] w-3 h-3 bg-yellow-500 rounded-full"></span>

            <h3 className="font-bold text-lg">{edu.title}</h3>
            <span className="text-yellow-500 text-sm">{edu.year}</span>
            <p className="text-gray-400 mt-1">{edu.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
