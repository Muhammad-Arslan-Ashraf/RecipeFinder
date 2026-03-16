import React from "react";

const Navbar = () => {
  return (
    <>
      <nav className="flex justify-between items-center px-8 py-5 border-b border-white/5 font-fraunces">
        <div className=" text-2xl flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange"></div>
          RecipeFinder
        </div>
        <div className="text-xs text-orange border border-orange/25 bg-orange/10 px-4 py-1.5 rounded-full">
          263 recipes
        </div>
      </nav>
    </>
  );
};

export default Navbar;
