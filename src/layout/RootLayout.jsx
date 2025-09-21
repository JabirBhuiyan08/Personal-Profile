import React from "react";
import Profile from "../Pages/Shared/Profile";
import HomeSection from "../Pages/HomeSection/HomeSection";

const RootLayout = () => {
  return (
    <div className="min-h-screen flex justify-center text-white pt-20">
      <div className="flex gap-10 w-full max-w-5xl">
        
        {/* Profile Sidebar */}
        <div className="hidden lg:block">
          <div className="sticky top-20">
            <Profile />
          </div>
        </div>

        {/* HomeSection Content */}
        <div className="flex-1 min-h-screen">
          <HomeSection />
        </div>
      </div>
    </div>
  );
};

export default RootLayout;
