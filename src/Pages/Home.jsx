import React from "react";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Stats from "../components/Stats";
import RecipeList from "../components/RecipeList";
import Pagination from "../components/Pagination";

const Home = () => {
  return (
    <>
      <div className="hero-bg ">
        <Hero />
        <Categories />
        <Stats />
        <RecipeList />
        <Pagination />
      </div>
    </>
  );
};

export default Home;
