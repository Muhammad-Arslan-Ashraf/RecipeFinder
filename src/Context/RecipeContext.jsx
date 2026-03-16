import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getAllRecipes } from "../api/RecipeApi";
import { useSearch } from "../Hooks/useSearch";
import { useQuery } from "@tanstack/react-query";

const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [recipesData, setRecipesData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const {
    searchQuery,
    setSearchQuery,
    searchData,
    handleChange,
    handleSearchClick,
  } = useSearch();
  // TODO:  category change handler
  const handleCategory = (category) => {
    setSelectedCategory(category);
  };

  // TODO:   all recipes data
  const allRecipeData = useCallback(async (category) => {
    try {
      const res = await getAllRecipes(category === "All" ? "" : category);
      setRecipesData(res.data.meals || []);
    } catch (error) {
      console.log("recipes not loaded:", error);
    }
  }, []);

  // TODO:   filter recipes by category
  const filteredRecipes = useMemo(() => {
    if (searchQuery) {
      return searchData;
    }
    return selectedCategory === "All"
      ? recipesData
      : recipesData.filter((recipe) => recipe.strCategory === selectedCategory);
  }, [recipesData, selectedCategory, searchData]);

  // TODO:   DELETE recipe by id
  const deleteRecipe = useCallback((id) => {
    setRecipesData((prev) => prev.filter((recipe) => recipe.idMeal !== id));
  }, []);

  // TODO:   fetching all recipes data on component mount
  useEffect(() => {
    allRecipeData(selectedCategory);
  }, [selectedCategory, allRecipeData]);

  //   TODO:   context value
  const contextValue = useMemo(
    () => ({
      recipesData,
      allRecipeData,
      deleteRecipe,
      selectedCategory,
      handleCategory,
      filteredRecipes,
      searchQuery,
      setSearchQuery,
      handleChange,
      handleSearchClick,
    }),
    [
      recipesData,
      allRecipeData,
      deleteRecipe,
      selectedCategory,
      handleCategory,
      filteredRecipes,
      searchQuery,
      setSearchQuery,
      handleChange,
      handleSearchClick,
    ],
  );

  return (
    <RecipeContext.Provider value={contextValue}>
      {children}
    </RecipeContext.Provider>
  );
};
export const useRecipeContext = () => {
  return useContext(RecipeContext);
};
