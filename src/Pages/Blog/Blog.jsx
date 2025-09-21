import React from "react";

const Blog = () => {
  const blog = [
    {
      role: "Author",
      date: "2025-09-01",
      heading: "Getting Started with React",
      paragraph:
        "React is a powerful library for building user interfaces. It allows developers to create reusable components and manage state effectively.",
      img: "https://codewithsadee.github.io/vcard-personal-portfolio/assets/images/blog-5.jpg",
    },
    {
      role: "Editor",
      date: "2025-09-05",
      heading: "Understanding JSX",
      paragraph:
        "JSX is a syntax extension for JavaScript that makes it easier to write React components. It looks similar to HTML but has the full power of JavaScript.",
      img: "https://codewithsadee.github.io/vcard-personal-portfolio/assets/images/blog-4.jpg",
    },
    {
      role: "Contributor",
      date: "2025-09-10",
      heading: "State vs Props in React",
      paragraph:
        "State is managed within a component and can change over time, while props are passed down from parent to child components and are read-only.",
      img: "https://codewithsadee.github.io/vcard-personal-portfolio/assets/images/blog-3.jpg",
    },
    {
      role: "Reviewer",
      date: "2025-09-14",
      heading: "React Hooks Explained",
      paragraph:
        "Hooks like useState and useEffect let you use state and lifecycle features in functional components without writing class components.",
      img: "https://codewithsadee.github.io/vcard-personal-portfolio/assets/images/blog-2.jpg",
    },
    {
      role: "Guest Author",
      date: "2025-09-18",
      heading: "Optimizing React Performance",
      paragraph:
        "Performance can be improved in React apps using techniques like memoization, lazy loading, and avoiding unnecessary re-renders.",
      img: "https://codewithsadee.github.io/vcard-personal-portfolio/assets/images/blog-1.jpg",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Blogs</h1>
      <p className="border-4 w-20 border-[#ffc060] mt-3 mb-10"></p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 text-white items-start">
        {blog.map((blog) => (
          <div className="card bg-[#1e1e1f] w-96 shadow-lg">
            <figure>
              <img
                src={blog.img}
                alt="Shoes"
                className="h-48 w-90 object-cover rounded-3xl"
              />
            </figure>
            <div className="card-body">
              <p className="text-sm text-gray-400">
                {blog.role} . {blog.date}
              </p>
              <h2 className="card-title text-2xl mb-3">{blog.heading}</h2>
              <p className="text-gray-400 text-xl">{blog.paragraph}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
