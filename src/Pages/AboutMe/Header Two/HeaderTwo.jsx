import React from "react";
import { FaPaintBrush, FaCode, FaMobileAlt, FaCamera } from "react-icons/fa";

const HeaderTwo = () => {
  const HeaderTwo = [
    {
      icon: <FaPaintBrush className="text-2xl text-yellow-300/70" />,
      title: "Web Design",
      description:
        "The most modern and high-quality design made at a professional level.",
    },
    {
      icon: <FaCode className="text-2xl text-yellow-300/70" />,
      title: "Web Development",
      description:
        "High-quality development of sites at the professional level.",
    },
    {
      icon: <FaMobileAlt className="text-2xl text-yellow-300/70" />,
      title: "Mobile Apps",
      description:
        "Professional development of applications for iOS and Android.",
    },
    {
      icon: <FaCamera className="text-2xl text-yellow-300/70" />,
      title: "Photography",
      description:
        "I make high-quality photos of any category at a professional level.",
    },
  ];

  return (
    <div className="p-10 max-w-6xl mx-auto mt-5">
      <h2 className="text-2xl font-bold text-white mb-10">What I'm Doing</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-1 gap-8 text-white">
        {HeaderTwo.map((Two, index) => (
          <div
            key={index}
            className="relative flex items-center gap-4 p-6 bg-[#1e1e1f] rounded-xl shadow-2xl hover:scale-105 transition duration-300"
          >
            {/* Top Highlight Line */}
            <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-t-xl"></span>

            {/* Icon */}
            <div className="flex-shrink-0">{Two.icon}</div>

            {/* Text */}
            <div>
              <h3 className="text-lg font-semibold">{Two.title}</h3>
              <p className="text-gray-400 text-sm mt-1">{Two.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeaderTwo;
