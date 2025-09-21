import React, { useState } from "react";
import { FiEye } from "react-icons/fi";

const Portfolio = () => {
  const portfolio = [
    {
      id: 1,
      name: "Creative Landing Page",
      category: "Web Design",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
    },
    {
      id: 2,
      name: "E-Commerce Mobile App",
      category: "Application",
      img: "https://images.unsplash.com/photo-1556741533-f6acd647b2c2?w=600&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Corporate Website",
      category: "Web Development",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
    },
    {
      id: 4,
      name: "Portfolio Showcase",
      category: "Web Design",
      img: "https://images.unsplash.com/photo-1504691342899-4d92b50853e1?w=600&h=400&fit=crop",
    },
    {
      id: 5,
      name: "Social Media App",
      category: "Application",
      img: "https://images.unsplash.com/photo-1611605698335-8b3e2b34c52d?w=600&h=400&fit=crop",
    },
    {
      id: 6,
      name: "Business Dashboard",
      category: "Web Development",
      img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop",
    },
  ];

  const categories = ["All", "Web Design", "Application", "Web Development"];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPortfolio =
    selectedCategory === "All"
      ? portfolio
      : portfolio.filter((item) => item.category === selectedCategory);

  return (
    <div className="">
      <h1 className="text-3xl font-bold">Portfolio</h1>
      <p className="border-4 w-20 border-[#ffc060] mt-3 mb-10"></p>

      {/* Category Buttons */}
      <div className="flex justify-start gap-4 mb-8 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-md transition 
              ${selectedCategory === cat ? "text-yellow-500" : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filteredPortfolio.map((item) => (
          <div
            key={item.id}
            className="text-center transform transition hover:scale-105"
          >
            <div className="relative overflow-hidden rounded-xl shadow-md group">
              <img
                src={item.img}
                alt={item.name}
                className="w-60 h-60 object-cover rounded-xl transition-transform duration-300 group-hover:scale-110"
              />

              {/* Eye Icon Overlay */}
              <div className="absolute inset-0 bg-black/80 bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <FiEye className="text-white text-3xl" />
              </div>
            </div>
            <div className="flex flex-col items-start">
              <h3 className="mt-3 text-lg font-medium">{item.name}</h3>
              <p className="text-gray-500 text-xl">{item.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
