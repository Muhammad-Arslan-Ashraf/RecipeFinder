import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Stats from "./components/Stats";
import RecipeList from "./components/RecipeList";
import Pagination from "./components/Pagination";
import { RecipeProvider } from "./Context/RecipeContext";

const App = () => {
  return (
    <>
      <RecipeProvider>
        <div className="hero-bg ">
          <Navbar />
          <Hero />
          <Categories />
          <Stats />
          <RecipeList />
          <Pagination />
        </div>
      </RecipeProvider>
    </>
  );
};

export default App;
