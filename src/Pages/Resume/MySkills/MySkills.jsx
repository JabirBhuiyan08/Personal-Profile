import React from "react";

const MySkills = () => {
  const data = [
    {
      id: 1,
      name: "Web Design",
      level: "80",
    },
    {
      id: 2,
      name: "Graphic Design",
      level: "70",
    },
    {
      id: 3,
      name: "Website Development",
      level: "90",
    },
    {
      id: 4,
      name: "Digital Marketing",
      level: "80",
    },
  ];
  return (
    <div className="bg-[#1e1e1f] shadow-2xl p-10 rounded-3xl border-t border-[#ffc060]/10">
      {data.map((d) => (
        <div key={d.id} className="mb-5">
          <h1>
            {d.name} <span className="text-gray-500">{d.level}%</span>
          </h1>
          <p>
            <progress
              className="progress text-[#FFCC00]/50 w-180"
              value={d.level}
              max="100"
            ></progress>
          </p>
        </div>
      ))}
    </div>
  );
};

export default MySkills;
