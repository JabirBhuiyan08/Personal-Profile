import img from "../../assets/Jabir img.jpg";
import {
  FaCalendar,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaPhoneAlt,
} from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const Profile = () => {
  return (
    <div className=" flex flex-col break-all gap-20 items-center justify-center text-white w-76 h-200 bg-[#1e1e1f] p-5 rounded-3xl border border-[#ffc060]/10">
      <div className="flex flex-col items-center">
      <div className="bg-[#2a2a2b] rounded-3xl w-20 p-2">
        <img src={img} alt="" className="w-28 rounded-full" />
      </div>
      <h1 className="text-3xl mt-5">Jabir Bhuiyan</h1>
      <p className="text-xs bg-white/10 py-2 px-3 mt-5 rounded-xl ">
        Web Developer
      </p>

      <div className="grid grid-cols-1 gap-5">
        <div className="flex items-center gap-4 mt-5">
          <p className="text-xl text-[#ffc060] bg-[#252525] shadow-lg p-4 rounded-md">
            <MdEmail />
          </p>
          <div>
            <p className="text-sm text-gray-400">Email</p>
            <p>jabirbhuiyan08@gmail.com</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-5">
          <p className="text-xl text-[#ffc060] bg-[#252525] shadow-lg p-4 rounded-md">
            <FaPhoneAlt />
          </p>
          <div>
            <p className="text-sm text-gray-400">Phone</p>
            <p>+8801749424565</p>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-5">
          <p className="text-xl text-[#ffc060] bg-[#252525] shadow-lg p-4 rounded-md">
            <FaCalendar />
          </p>
          <div>
            <p className="text-sm text-gray-400">Birthday</p>
            <p>January 16, 2001</p>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-5">
          <p className="text-xl text-[#ffc060] bg-[#252525] shadow-lg p-4 rounded-md">
            <FaLocationArrow />
          </p>
          <div>
            <p className="text-sm text-gray-400">Location</p>
            <p>Dhaka, Bangladesh</p>
          </div>
        </div>
      </div>
      </div>

      <div className="flex gap-2 justify-center mt-5 text-slate-300">
        <span>
          <FaFacebook />
        </span>
        <span>
          <FaX />
        </span>
        <span>
          <FaInstagram />
        </span>
        <span>
          <FaLinkedin />
        </span>
      </div>
    </div>
  );
};

export default Profile;
