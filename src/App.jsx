import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Stats from "./components/Stats";
import RecipeList from "./components/RecipeList";
import Pagination from "./components/Pagination";
import { RecipeProvider } from "./Context/RecipeContext";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./Pages/Home";
import Modal from "./UI/Modal";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        {
          path: "/recipe/:id",
          element: <Modal />,
        },
      ],
    },
  ]);

  return (
    <>
      <RecipeProvider>
        <RouterProvider router={router} />
      </RecipeProvider>
    </>
  );
};

export default App;
