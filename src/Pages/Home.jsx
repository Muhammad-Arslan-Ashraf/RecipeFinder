import React from "react";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Stats from "../components/Stats";
import RecipeList from "../components/RecipeList";

const Home = () => {
  return (
    <>
      <div className="hero-bg ">
        <Hero />
        <Categories />
        <Stats />
        <RecipeList />
      </div>
    </>
  );
};

export default Home;
