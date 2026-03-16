import React from "react";
import { useSearch } from "../Hooks/useSearch";
import { useRecipeContext } from "../Context/RecipeContext";

const Hero = () => {
  const { searchQuery, setSearchQuery, handleChange, handleSearchClick } =
    useRecipeContext();

  return (
    <>
      <div className="text-center px-8 pt-14 pb-8 font-fraunces">
        <div className="inline-flex items-center gap-2 text-xs text-orange border border-orange/20 bg-orange/10 px-4 py-1.5 rounded-full mb-5 font-cabinet!">
          <div className="w-1.5 h-1.5 rounded-full bg-orange "></div>
          World Kitchen
        </div>
        <h1 className="font-display text-5xl font-medium leading-tight mb-4 text-white">
          Find your next
          <br />
          <em className="text-orange not-italic">favorite</em> meal
        </h1>
        <p className="text-white/40 text-sm mb-8 font-cabinet!">
          Explore hundreds of recipes from around the world
        </p>
      </div>
      {/* search bar */}
      <div className="max-w-lg mx-auto relative mb-10">
        <input
          value={searchQuery}
          type="text"
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Search your favorite meal..."
          className="w-full py-4 pl-6 pr-28 bg-white/5 border border-white/10 rounded-full text-white placeholder-white/30 text-sm outline-none focus:border-orange/40 "
        />
        <button
          onClick={handleSearchClick}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-orange text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-orange/90 cursor-pointer"
        >
          Search
        </button>
      </div>
    </>
  );
};

export default Hero;
