import Clients from "./Clients/Clients";
import Skills from "./Header Two/HeaderTwo";
import Testimonials from "./Testimonials/Testimonials";

const AboutMe = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold">About Me</h1>
      <p className="border-4 w-20 border-[#ffc060] mt-3 mb-3"></p>
      <div>
        <p className="text-justify">
          I'm Creative Director and UI/UX Designer from Sydney, Australia,
          working in web development and print media. I enjoy turning complex
          problems into simple, beautiful and intuitive designs. My job is to
          build your website so that it is functional and user-friendly but at
          the same time attractive. Moreover, I add personal touch to your
          product and make sure that is eye-catching and easy to use. My aim is
          to bring across your message and identity in the most creative way. I
          created web design for many famous brand companies.
        </p>
      </div>
      <Skills></Skills>
      <Testimonials></Testimonials>
      <Clients></Clients>
    </div>
  );
};

export default AboutMe;
