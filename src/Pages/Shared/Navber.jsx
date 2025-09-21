import React from "react";
import { Link } from "react-router-dom";

const Navber = () => {
    const Navbars = <>
        <li><Link to={"/"}>About Me</Link></li>
        <li><Link to={"resume"}>Resume</Link></li>
        <li><Link to={"portfolios"}>Portfolios</Link></li>
        <li><Link to={"blogs"}>Blogs</Link></li>
        <li><Link to={"contact"}>Contact</Link></li>
    </>
  return (
    <div className="navbar bg-base-800 shadow-sm flex justify-end">
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal text-[16px] border border-[#ffc060]/10 p-5 rounded-2xl ">
            {Navbars}
        </ul>
      </div>
    </div>
  );
};

export default Navber;
