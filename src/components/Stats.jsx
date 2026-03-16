import React from "react";

const Stats = () => {
  return (
    <>
      <div className="flex justify-center gap-px px-8 pb-10">
        <div className="text-center px-10 py-4 bg-white/3 border border-white/5 rounded-l-xl">
          <div className="font-display text-3xl text-orange">263</div>
          <div className="text-xs text-white/35 mt-1">Recipes</div>
        </div>
        <div className="text-center px-10 py-4 bg-white/3 border border-white/5">
          <div className="font-display text-3xl text-orange">14</div>
          <div className="text-xs text-white/35 mt-1">Categories</div>
        </div>
        <div className="text-center px-10 py-4 bg-white/3 border border-white/5 rounded-r-xl">
          <div className="font-display text-3xl text-orange">28</div>
          <div className="text-xs text-white/35 mt-1">Countries</div>
        </div>
      </div>
      {/* divider line */}
      <div className="h-px bg-white/5 mx-8 mb-10"></div>
    </>
  );
};

export default Stats;
