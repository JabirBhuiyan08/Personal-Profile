import React from "react";
import Slider from "react-slick";
import logo1 from "../../../assets/logo-1-color.png";
import logo2 from "../../../assets/logo-2-color.png";
import logo3 from "../../../assets/logo-3-color.png";
import logo4 from "../../../assets/logo-4-color.png";
import logo5 from "../../../assets/logo-5-color.png";
import logo6 from "../../../assets/logo-6-color.png";

const Clients = () => {
  const logos = [
    { id: 1, img: logo1 },
    { id: 2, img: logo2 },
    { id: 3, img: logo3 },
    { id: 4, img: logo4 },
    { id: 5, img: logo5 },
    { id: 6, img: logo6 },
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 600,
    autoplaySpeed: 3000,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h2 className="text-white text-2xl mb-6">Clients</h2>
      <Slider {...settings}>
        {logos.map((logo) => (
          <div key={logo.id} className="flex justify-center">
            <img src={logo.img} alt={`Logo ${logo.id}`} className="w-40 opacity-50 hover:opacity-100" />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Clients;
