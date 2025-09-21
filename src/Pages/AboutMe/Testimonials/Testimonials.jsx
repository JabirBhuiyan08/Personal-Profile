import React, { useState } from "react";
import Slider from "react-slick";

const Testimonials = () => {
  const testimonials = [
    {
      avatar: "https://i.pravatar.cc/150?img=11",
      name: "Sophia Johnson",
      text: "This service exceeded my expectations. The design was modern, sleek, and very professional. I highly recommend them for any project.",
    },
    {
      avatar: "https://i.pravatar.cc/150?img=22",
      name: "Michael Lee",
      text: "The development team delivered a high-quality website on time. Their attention to detail and clean code impressed me the most.",
    },
    {
      avatar: "https://i.pravatar.cc/150?img=33",
      name: "Ava Martinez",
      text: "I loved working with this team! They turned my ideas into a beautiful mobile app that works flawlessly on both iOS and Android.",
    },
    {
      avatar: "https://i.pravatar.cc/150?img=44",
      name: "James Carter",
      text: "The photography services were outstanding. Every shot captured the perfect moment, and the final edits were breathtaking.",
    },
  ];

  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 600,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="max-w-3xl mx-auto mt-10  [&_.slick-dots_li_button:before]:!text-white">
      <Slider {...settings}>
        {testimonials.map((testimonial, index) => (
          <button
            key={index}
            onClick={() => setSelectedTestimonial(testimonial)}
            className="flex flex-col  p-10 hover:scale-105 transition-transform duration-300"
          >
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="w-20 h-20 rounded-3xl -mb-12 ml-10"
            />
            <div className="flex flex-col items-start shadow-xl h-32 gap-2 rounded-3xl p-5  mb-4 bg-[#1e1e1f]  border-t border-[#ffc060]/10">
              <h1 className="text-xl font-bold ml-30">{testimonial.name}</h1>
              <p className="text-gray-300 text-start">{testimonial.text}</p>
            </div>
          </button>
        ))}
      </Slider>

      {/* Modal */}
      {selectedTestimonial && (
        <div className="fixed inset-0 z-50 bg-white/10 flex items-center justify-center bg-opacity-70 p-4">
          <div className="bg-[#1e1e1f] rounded-3xl shadow-2xl max-w-md w-full p-8 relative animate-fadeIn">
            {/* Close button */}
            <button
              onClick={() => setSelectedTestimonial(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold"
            >
              &times;
            </button>

            {/* Content */}
            <div className="flex flex-col items-center gap-4">
              <img
                src={selectedTestimonial.avatar}
                alt={selectedTestimonial.name}
                className="w-24 h-24 rounded-3xl border-2 border-[#ffc060]"
              />
              <h1 className="text-2xl font-bold text-white text-center">
                {selectedTestimonial.name}
              </h1>
              <p className="text-gray-300 text-center">
                {selectedTestimonial.text}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Testimonials;
