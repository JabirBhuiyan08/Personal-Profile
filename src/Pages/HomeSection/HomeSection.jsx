import React from "react";
import Navber from "../Shared/Navber";
import { Outlet } from "react-router-dom";

const HomeSection = () => {
  return (
    <div className="bg-[#1e1e1f]/94 rounded-3xl">
      <Navber></Navber>
      <div className="w-[800px] p-10">
        <Outlet></Outlet>
      </div>
    </div>
  );
};

export default HomeSection;
