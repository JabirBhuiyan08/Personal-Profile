import React from "react";
import { FaGraduationCap } from "react-icons/fa";

const Experience = () => {
  const ExperienceData = [
    {
      title: "Freelance Graphic Designer",
      year: "2022 — Present",
      description:
        "Designed logos, branding materials, and digital assets for multiple clients, ensuring consistent visual identity across platforms.",
    },
    {
      title: "Creative Director at PixelWorks",
      year: "2019 — 2022",
      description:
        "Led a team of designers and illustrators, managed project timelines, and oversaw the creative vision for digital campaigns.",
    },
    {
      title: "Junior Designer at Artify Studio",
      year: "2016 — 2019",
      description:
        "Assisted in creating visual content for print and web, collaborated on concept development, and contributed to client presentations.",
    },
    {
      title: "Intern at Modern Arts Agency",
      year: "2015 — 2016",
      description:
        "Supported senior designers with design research, mood boards, and basic illustrations while learning professional workflows.",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 text-white">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <FaGraduationCap className="text-yellow-500" />
        Experience
      </h2>
      
      <div className="relative border-l border-gray-700">
        {ExperienceData.map((Experience, idx) => (
          <div key={idx} className="mb-8 ml-6 relative">
            {/* Dot */}
            <span className="absolute -left-[30px] w-3 h-3 bg-yellow-500 rounded-full"></span>

            <h3 className="font-bold text-lg">{Experience.title}</h3>
            <span className="text-yellow-500 text-sm">{Experience.year}</span>
            <p className="text-gray-400 mt-1">{Experience.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
