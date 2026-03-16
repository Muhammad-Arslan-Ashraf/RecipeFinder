import { useCallback, useState } from "react";
import { getAllRecipes } from "../api/RecipeApi";

export const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchData, setSearchData] = useState([]);
  const handleChange = useCallback((query) => {
    setSearchQuery(query);
    if (!query) {
      [];
    }
    // CLEAR TIMEOUT IF USER IS STILL TYPING
    // clearTimeout(window.searchTimeout);

    // new timeout to fetch data after user stops typing for 500ms
    // window.searchTimeout = setTimeout(async () => {
    //   try {
    //     const res = await getAllRecipes(query);
    //     setSearchData(res.data.meals || []);
    //   } catch (error) {
    //     console.log("Search failed!", error);
    //   }
    // }, 500);
  }, []);
  //   TODO:   handle search button click
  const handleSearchClick = useCallback(async () => {
    try {
      const res = await getAllRecipes(searchQuery);
      setSearchData(res.data.meals || []);
    } catch (error) {
      console.log("Search failed!", error);
    }
  }, [searchQuery]);
  return {
    searchQuery,
    setSearchQuery,
    searchData,
    handleChange,
    handleSearchClick,
  };
};
